import type { Relevance, ResourceType } from "./types";

export const TOPICS = [
  { id: "autism", label: "Autism and multilingualism" },
  { id: "adhd", label: "ADHD and executive function" },
  { id: "dyslexia", label: "Dyslexia and multilingual literacy" },
  {
    id: "difference-disability",
    label: "Language difference versus learning disability",
  },
  { id: "assessment", label: "Assessment and identification" },
  { id: "communication", label: "Speech, language and communication" },
  { id: "classroom", label: "Inclusive classroom strategies" },
  { id: "collaboration", label: "EAL and learning support collaboration" },
  { id: "families", label: "Families and home languages" },
  { id: "lived-experience", label: "Neurodivergent lived experiences" },
  { id: "udl", label: "Universal Design for Learning" },
  { id: "research-practice", label: "Research into practice" },
];
export const AUDIENCES = [
  { id: "teachers", label: "Classroom teachers" },
  { id: "eal", label: "EAL specialists" },
  { id: "learning-support", label: "Learning support specialists" },
  { id: "families", label: "Families and caregivers" },
];
export const RESOURCE_TYPES: Record<ResourceType, string> = {
  video: "Video",
  webinar: "Webinar",
  guide: "Guide",
  module: "Learning module",
  article: "Article",
};
export const RELEVANCE: Record<
  Relevance,
  { label: string; explanation: string }
> = {
  "direct-intersection": {
    label: "Direct intersection",
    explanation:
      "Addresses multilingualism and disability or neurodivergence together. This describes the topic, not the strength of evidence.",
  },
  "transferable-practice": {
    label: "Transferable practice",
    explanation:
      "Offers an approach to adapt for multilingual learners. It may not have been developed or studied with this group.",
  },
  "foundational-knowledge": {
    label: "Foundational knowledge",
    explanation:
      "Builds background understanding. It is not specific guidance for multilingual neurodivergent learners.",
  },
};
