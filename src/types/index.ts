// チャットメッセージの型定義

export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: Date;
}

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  id: string;
  role: MessageRole;
  content: string;
}
