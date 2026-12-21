export type Need =
  "attention" | "language" | "communication" | "literacy" | "regulation";
export type Moment =
  | "Getting started"
  | "During learning"
  | "Discussion"
  | "Reading and writing tasks"
  | "Transitions";
export type Status = "want" | "trying" | "worked" | "rethink";
export type SourceId =
  | "wida"
  | "bell"
  | "cast"
  | "asha"
  | "asha-multi"
  | "wwc"
  | "kuster"
  | "kim"
  | "gilhuber"
  | "pena"
  | "barragan"
  | "hunt"
  | "yeung"
  | "denton"
  | "vaughn"
  | "howard"
  | "pope"
  | "dyer"
  | "yegencik"
  | "vembye"
  | "nair"
  | "koder"
  | "mlrc"
  | "autism-toolbox"
  | "samson-lesaux"
  | "morgan"
  | "umansky"
  | "lesaux-siegel"
  | "kormos"
  | "richards-tutor"
  | "oconnor"
  | "restrepo"
  | "cioe-pena"
  | "padia"
  | "howard-parents"
  | "smira"
  | "toppelberg-2005"
  | "johnson-wintgens-2016"
  | "sharma";
export type Evidence = "Direct" | "Indirect" | "Guidance" | "Illustrative";
export type ReviewStatus = "draft" | "reviewed";
export interface Strategy {
  twoMinute: string;
  example: { grade: string; subject: string; text: string };
  sayThis: string;
  time: "2 min" | "5 min" | "10 min";
  grades: string;
  evidence: Evidence[];
  printable?: "frame-card" | "checklist" | "visual-sequence";
  reviewStatus: ReviewStatus;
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
  /** Optional strategy-specific sentence on what the evidence does and doesn't tell us. */
  sourceNote?: string;
}
export interface Situation {
  id: string;
  title: string;
  language: string;
  learning: string;
  strategies: string[];
  watch: string;
  family: string;
  primerIds?: string[];
  reviewStatus?: ReviewStatus;
}
export interface Profile {
  id: string;
  initials: string;
  answers: Record<string, "yes" | "no" | "unsure">;
  notes: string;
  /** Optional short note per look-for, keyed by question id. */
  lookNotes?: Record<string, string>;
}
export interface SavedState {
  fav: string[];
  stat: Record<string, Status>;
  profs: Profile[];
  cur: string;
}
