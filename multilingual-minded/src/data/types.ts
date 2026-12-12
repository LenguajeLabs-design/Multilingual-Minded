export type Need =
  "attention" | "language" | "communication" | "literacy" | "regulation";
export type Moment =
  | "Getting started"
  | "During learning"
  | "Discussion"
  | "Reading & writing"
  | "Transitions";
export type Status = "want" | "trying" | "worked" | "rethink";
export type SourceId = "wida" | "bell" | "cast";
export interface Strategy {
  id: string;
  title: string;
  description: string;
  needs: Need[];
  moment: Moment;
  steps: string[];
  frame: string;
  eal: string;
  support: string;
  observe: string;
  sources: SourceId[];
}
export interface Situation {
  id: string;
  title: string;
  language: string;
  learning: string;
  strategies: string[];
  watch: string;
  family: string;
}
export interface Profile {
  id: string;
  initials: string;
  answers: Record<string, "yes" | "no" | "unsure">;
  notes: string;
}
export interface SavedState {
  fav: string[];
  stat: Record<string, Status>;
  profs: Profile[];
  cur: string;
}
