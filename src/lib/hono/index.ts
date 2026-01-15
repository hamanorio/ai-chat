import { Hono } from "hono";
import { streamText } from "hono/streaming";
import type { CoreMessage } from "ai";
import { prisma } from "@/lib/prisma";
import { chatAgent } from "@/lib/mastra";

const app = new Hono().basePath("/api");

// POST /api/chat - メッセージ送信（ストリーミングレスポンス）
app.post("/chat", async (c) => {
  const { message } = await c.req.json<{ message: string }>();

  if (!message || typeof message !== "string") {
    return c.json({ error: "Message is required" }, 400);
  }

  // ユーザーメッセージをDBに保存
  await prisma.message.create({
    data: {
      role: "user",
      content: message,
    },
  });

  // 過去の会話履歴を取得
  const history = await prisma.message.findMany({
    orderBy: { createdAt: "asc" },
  });

  // Mastraエージェントでストリーミングレスポンスを生成
  const messages: CoreMessage[] = history.map((m) => ({
    role: m.role as "user" | "assistant",
    content: m.content,
  }));
  const stream = await chatAgent.stream(messages);

  // ストリーミングレスポンスを返す
  return streamText(c, async (textStream) => {
    let fullResponse = "";

    for await (const chunk of stream.textStream) {
      fullResponse += chunk;
      await textStream.write(chunk);
    }

    // アシスタントの応答をDBに保存
    await prisma.message.create({
      data: {
        role: "assistant",
        content: fullResponse,
      },
    });
  });
});

// GET /api/messages - 会話履歴取得
app.get("/messages", async (c) => {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "asc" },
  });

  return c.json(messages);
});

// DELETE /api/messages - 会話履歴削除
app.delete("/messages", async (c) => {
  await prisma.message.deleteMany();

  return c.json({ success: true });
});

export default app;
