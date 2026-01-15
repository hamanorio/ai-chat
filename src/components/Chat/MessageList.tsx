"use client";

import { useEffect, useRef } from "react";
import { MessageItem } from "./MessageItem";
import type { Message } from "@/types";

interface MessageListProps {
  messages: Message[];
  streamingContent?: string;
}

export function MessageList({ messages, streamingContent }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // 新しいメッセージが追加されたら自動スクロール
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingContent]);

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {messages.length === 0 && !streamingContent && (
        <div className="flex items-center justify-center h-full text-gray-400">
          <p>メッセージを入力して会話を始めましょう</p>
        </div>
      )}

      {messages.map((message) => (
        <MessageItem key={message.id} message={message} />
      ))}

      {/* ストリーミング中のメッセージ */}
      {streamingContent && (
        <MessageItem
          message={{
            id: "streaming",
            role: "assistant",
            content: streamingContent,
            createdAt: new Date(),
          }}
        />
      )}

      <div ref={bottomRef} />
    </div>
  );
}
