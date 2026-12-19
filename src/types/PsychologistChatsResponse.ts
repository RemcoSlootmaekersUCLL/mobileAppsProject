import { PsychologistChat } from "./PsychologistChat";

export interface PsychologistChatsResponse {
  available: PsychologistChat[];
  assigned: PsychologistChat[];
}
