import type { LibraryCollection } from "./types";

export const COLLECTIONS: LibraryCollection[] = [
  {
    id: "difference-or-difficulty",
    title: "Language Difference or Learning Difficulty?",
    introduction:
      "Look beyond a single English score. Build a fuller picture of language, opportunity to learn and access before interpreting a difficulty.",
    audiences: ["teachers", "eal", "learning-support"],
    goals: [
      "Identify questions to ask across languages and settings.",
      "Bring family knowledge and classroom observations to a shared discussion.",
      "Recognize when specialist assessment is needed without imposing a waiting period.",
    ],
    resourceIds: [
      "cc-language-vs-disability",
      "cc-evaluate-home-language",
      "cc-referral-factors",
      "wida-identification",
    ],
  },
  {
    id: "multilingual-neurodivergent-child",
    title: "Raising a Multilingual Neurodivergent Child",
    introduction:
      "Start with the child’s communication, relationships and identity. Make room for family languages and autistic perspectives.",
    audiences: ["families", "eal", "learning-support"],
    goals: [
      "Consider support from an autistic-led perspective.",
      "Keep family languages part of conversations about support.",
      "Prepare a question to bring to a school or specialist meeting.",
    ],
    resourceIds: [
      "asan-start-here",
      "marcus-bilingualism",
      "cc-family-role",
      "asha-multilingual",
      "wida-assets",
    ],
  },
  {
    id: "adhd-multilingual-classroom",
    title: "ADHD in the Multilingual Classroom",
    introduction:
      "Understand executive function, then consider how language demands and task design may change participation. Transferable resources need thoughtful adaptation.",
    audiences: ["teachers", "eal", "learning-support"],
    goals: [
      "Distinguish background information about ADHD from evidence about multilingual learners.",
      "Identify a language demand and an access barrier in one task.",
      "Choose a small adjustment to review with the learner.",
    ],
    resourceIds: [
      "understood-adhd-executive",
      "wida-planning-1",
      "wida-planning-team",
    ],
  },
  {
    id: "dyslexia-across-languages",
    title: "Dyslexia Across Languages",
    introduction:
      "Explore literacy support while keeping language history, scripts and prior teaching in view. English reading alone cannot tell the whole story.",
    audiences: ["teachers", "eal", "learning-support", "families"],
    goals: [
      "Ask what literacy opportunities the learner has had in each language.",
      "Separate a useful teaching adaptation from an identification decision.",
      "Bring language and literacy expertise together.",
    ],
    resourceIds: [
      "british-council-dyslexia",
      "wida-identification",
      "cc-evaluate-home-language",
    ],
  },
  {
    id: "working-together",
    title: "EAL and Learning Support: Working Together",
    introduction:
      "Use different professional perspectives to agree a shared goal. Plan for language development and accessibility together.",
    audiences: ["teachers", "eal", "learning-support"],
    goals: [
      "Identify what each colleague and the family can contribute.",
      "Discuss a lesson using both language and access questions.",
      "Agree responsibilities and a review point.",
    ],
    resourceIds: [
      "wida-collaboration",
      "cc-collaboration",
      "wida-webinar",
      "mlrc-beijing",
    ],
  },
  {
    id: "accessible-classrooms",
    title: "Making Every Classroom More Accessible",
    introduction:
      "Design for learner variability from the beginning. Keep the learning goal clear while offering different ways to participate.",
    audiences: ["teachers", "eal", "learning-support"],
    goals: [
      "Find a barrier in the design of a familiar task.",
      "Consider flexible ways to understand information and communicate learning.",
      "Reflect with learners before deciding whether a change helped.",
    ],
    resourceIds: [
      "wida-assets",
      "wida-planning-1",
      "wida-planning-2",
      "iris-udl",
      "cast-guidelines",
      "asha-aac",
    ],
  },
];
