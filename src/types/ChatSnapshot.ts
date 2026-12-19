import { ChatMessage } from "./ChatMessage";

export interface ChatSnapshot {
  messages: ChatMessage[];
  isConnected: boolean;
  participantName: string | null;
}
