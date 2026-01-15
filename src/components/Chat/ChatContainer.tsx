"use client";

import { useState, useEffect, useCallback } from "react";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import type { Message } from "@/types";

export function ChatContainer() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [streamingContent, setStreamingContent] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 会話履歴を取得
  const fetchMessages = useCallback(async () => {
    try {
      const response = await fetch("/api/messages");
      if (!response.ok) throw new Error("Failed to fetch messages");
      const data = await response.json();
      setMessages(data);
    } catch (err) {
      console.error("Failed to fetch messages:", err);
    }
  }, []);

  // 初回読み込み
  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  // メッセージ送信
  const handleSend = async (content: string) => {
    setIsLoading(true);
    setError(null);
    setStreamingContent("");

    // ユーザーメッセージを即座に表示
    const userMessage: Message = {
      id: `temp-${Date.now()}`,
      role: "user",
      content,
      createdAt: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: content }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      // ストリーミングレスポンスを処理
      const reader = response.body?.getReader();
      if (!reader) throw new Error("No response body");

      const decoder = new TextDecoder();
      let accumulatedContent = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulatedContent += chunk;
        setStreamingContent(accumulatedContent);
      }

      // ストリーミング完了後、メッセージを再取得
      setStreamingContent("");
      await fetchMessages();
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
      // エラー時はユーザーメッセージを削除
      setMessages((prev) => prev.filter((m) => m.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }
  };

  // 会話履歴を削除
  const handleClear = async () => {
    try {
      const response = await fetch("/api/messages", { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to clear messages");
      setMessages([]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "削除に失敗しました");
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-4xl mx-auto bg-white">
      {/* ヘッダー */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <h1 className="text-xl font-semibold text-gray-800">AI Chat</h1>
        <button
          onClick={handleClear}
          disabled={isLoading || messages.length === 0}
          className="px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 rounded-lg disabled:text-gray-400 disabled:hover:bg-transparent transition-colors"
        >
          履歴を削除
        </button>
      </header>

      {/* エラー表示 */}
      {error && (
        <div className="mx-4 mt-2 p-3 bg-red-50 text-red-600 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* メッセージリスト */}
      <MessageList messages={messages} streamingContent={streamingContent} />

      {/* 入力フォーム */}
      <ChatInput onSend={handleSend} disabled={isLoading} />
    </div>
  );
}
