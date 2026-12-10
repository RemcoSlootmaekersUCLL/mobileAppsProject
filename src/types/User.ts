export type AppRole = "admin" | "psychologist";

export interface User {
  id: string;
  email: string;
  name: string;
  token: string;
  role: AppRole | null;
}
