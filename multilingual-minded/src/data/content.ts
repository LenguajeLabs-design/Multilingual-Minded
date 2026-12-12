import type { Need, Moment, SourceId, Status } from "./types";
export const BRAND = {
  name: "Multilingual Minded",
  subtitle:
    "Practical support where multilingual learning and neurodiversity meet.",
};
export const NEEDS: { id: Need; label: string; short: string }[] = [
  {
    id: "attention",
    label: "Attention & planning",
    short: "Attention & planning",
  },
  { id: "language", label: "Language & vocabulary", short: "Language" },
  {
    id: "communication",
    label: "Social communication",
    short: "Communication",
  },
  { id: "literacy", label: "Reading & writing", short: "Literacy" },
  { id: "regulation", label: "Regulation & sensory", short: "Regulation" },
];
export const MOMENTS: Moment[] = [
  "Getting started",
  "During learning",
  "Discussion",
  "Reading & writing",
  "Transitions",
];
export const STATUSES: { id: Status; label: string }[] = [
  { id: "want", label: "Want to try" },
  { id: "trying", label: "Trying" },
  { id: "worked", label: "Helped in this context" },
  { id: "rethink", label: "Needs rethinking" },
];
export const SOURCES: {
  id: SourceId;
  title: string;
  org: string;
  url: string;
  description: string;
}[] = [
  {
    id: "wida",
    org: "WIDA",
    title: "Language and learning, planned together",
    url: "https://wida.wisc.edu/teach/disabilities",
    description:
      "Resources for strength-based teaching, accessibility, family partnership, and collaboration for multilingual learners with disabilities.",
  },
  {
    id: "bell",
    org: "The Bell Foundation",
    title: "A fuller picture of the learner",
    url: "https://www.bell-foundation.org.uk/resources/guidance/schools-and-leaders/learners-with-special-educational-needs-or-disabilities/",
    description:
      "Guidance on integrated EAL and SEND provision, including observation, family knowledge, and collaboration between specialists.",
  },
  {
    id: "cast",
    org: "CAST",
    title: "Design for learner variability",
    url: "https://udlguidelines.cast.org/",
    description:
      "The Universal Design for Learning Guidelines offer considerations for engagement, representation, and action and expression.",
  },
];
export const QUESTIONS = [
  {
    id: "strengths",
    group: "Start with strengths",
    text: "Have we asked the learner what helps them participate and show what they know?",
  },
  {
    id: "interests",
    group: "Start with strengths",
    text: "Do we have examples of strengths, interests, and successful learning situations?",
  },
  {
    id: "languages",
    group: "Understand the language context",
    text: "Do we know which languages the learner uses, with whom, and for which activities?",
  },
  {
    id: "opportunity",
    group: "Understand the language context",
    text: "Have we considered prior schooling, access to teaching, and familiarity with this task?",
  },
  {
    id: "supports",
    group: "Explore access together",
    text: "Have we tried explicit language support alongside an accessible way to take part?",
  },
  {
    id: "settings",
    group: "Explore access together",
    text: "Have we gathered observations across tasks, settings, and languages where possible?",
  },
  {
    id: "family",
    group: "Bring perspectives together",
    text: "Have we invited family knowledge, using an interpreter if needed?",
  },
  {
    id: "team",
    group: "Bring perspectives together",
    text: "Have EAL, learning support, and classroom colleagues agreed a shared next step?",
  },
];
export const FAMILY = [
  {
    title: "Begin with what the learner brings",
    say: "We have noticed that your child enjoys __ and is successful when __. What strengths and interests do you see at home?",
    avoid: "Starting the conversation with a list of difficulties.",
  },
  {
    title: "Ask about language in context",
    say: "Which languages does your child use with different people? What do they enjoy talking about, reading, or doing in those languages?",
    avoid: "Treating English proficiency as a measure of overall ability.",
  },
  {
    title: "Describe a moment, invite a perspective",
    say: "During __, we noticed __. We tried __, and this is what changed. Does this sound familiar, or is it different at home?",
    avoid: "Turning one classroom observation into a label or a conclusion.",
  },
  {
    title: "Agree one small next step",
    say: "We would like to try __ and review it together on __. What would be useful for us to know? What questions would you like us to discuss?",
    avoid: "Asking the family to stop using their home language.",
  },
];
export const PROMPTS = [
  {
    title: "Make instructions easier to access",
    text: "Help me rewrite these classroom instructions in short, explicit steps. Keep the learning goal and intellectual challenge. Suggest a simple visual cue for each step and a way for learners to show understanding without repeating the English. Do not infer a diagnosis. Instructions: [paste task text without student information].",
  },
  {
    title: "Plan through both lenses",
    text: "For this lesson, suggest ways to support language development alongside attention, planning, and access. Separate the language goal from the content goal. Offer choices rather than assume the same support suits everyone. Include what a teacher could observe and discuss with the learner. Lesson: [describe lesson without student details].",
  },
  {
    title: "Build a flexible language scaffold",
    text: "For the task below, propose a small word bank, two optional sentence starters, and a model response. Offer a way to plan in any language and to respond using speech, writing, drawing, or supported communication. Keep the ideas age-appropriate and avoid limiting responses to a fixed frame. Task: [describe task].",
  },
  {
    title: "Prepare a shared planning conversation",
    text: "Create five open questions for EAL, learning support, and classroom teachers planning this task together. Include strengths, language demands, sensory or organizational demands, access choices, and how we will review one support. Do not classify a learner or recommend a diagnosis. Task: [describe task without personal information].",
  },
  {
    title: "Review a resource for barriers",
    text: "Review this teaching resource for unnecessary language, visual, memory, and response demands. Distinguish the intended learning from barriers that can be reduced. Suggest a small revision for each barrier and explain what should stay challenging. Resource: [paste non-identifying text].",
  },
  {
    title: "Prepare a family conversation",
    text: "Draft a short, respectful family conversation invitation. Begin with strengths, describe a specific classroom observation without interpretation, ask for the family’s perspective across languages and contexts, and propose a shared review. Use plain language and ask about interpretation preferences. Use placeholders only; do not invent details or labels.",
  },
];
