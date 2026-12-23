export type AgentProfileId =
  | "cf-turbo-hono-next"
  | "cf-turbo-hono-react"
  | "cf-nextjs"
  | "react-native"
  | "flutter"
  | "rust-gpui"
  | "rust-tauri";

export interface AgentProfileMetadata {
  id: AgentProfileId;
  name: string;
  fileName: string;
  description: string;
  recommendedSkills: string[];
  dependencies: string[];
}
