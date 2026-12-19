export interface ChatMessage {
  id: string;
  sender_type: "system" | "visitor" | "psychologist";
  sender_user_id: string | null;
  body: string;
  created_at: string;
}
