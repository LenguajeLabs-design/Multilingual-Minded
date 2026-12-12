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
  {
    id: "language",
    label: "Language & vocabulary",
    short: "Language & vocabulary",
  },
  {
    id: "communication",
    label: "Social communication",
    short: "Social communication",
  },
  { id: "literacy", label: "Reading & writing", short: "Reading & writing" },
  {
    id: "regulation",
    label: "Regulation & sensory",
    short: "Regulation & sensory",
  },
];
export const MOMENTS: Moment[] = [
  "Getting started",
  "During learning",
  "Discussion",
  "Reading and writing tasks",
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
    url: "https://www.bell-foundation.org.uk/app/uploads/2024/02/The-Bell-Foundation_EAL-SEND.pdf",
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
SOURCES.push(
  {
    id: "asha",
    org: "ASHA",
    title: "Communication access",
    url: "https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/",
    description: "Professional guidance on AAC and communication access.",
  },
  {
    id: "wwc",
    org: "WWC",
    title: "Academic content and literacy",
    url: "https://ies.ed.gov/ncee/wwc/PracticeGuide/19",
    description:
      "2014 practice guide for elementary and middle-school English learners; indirect evidence for this intersection.",
  },
  {
    id: "kuster",
    org: "Kuster et al. (2018)",
    title: "Font choices and reading",
    url: "https://doi.org/10.1007/s11881-017-0154-6",
    description: "Study of Dyslexie font, not a multilingual intervention.",
  },
  {
    id: "kim",
    org: "Kim et al. (2026)",
    title: "Transition interventions",
    url: "https://doi.org/10.1177/01454455261421144",
    description:
      "Targeted review of transition interventions in disability populations; indirect evidence.",
  },
);
export const QUESTIONS = [
  {
    id: "strengths",
    group: "Start with strengths",
    text: "Where is the learner already successful?",
    detail:
      "Which part of the task became easier, and which goal are we still teaching?",
  },
  {
    id: "interests",
    group: "Check access",
    text: "Can the learner access the information?",
    detail:
      "Follow up on hearing and vision with the right team, but don’t record health details. Check that the signal is noticeable and understood. Change one access condition where you can.",
  },
  {
    id: "opportunity",
    group: "Understand the task",
    text: "What language and learning opportunities sit behind the task?",
    detail:
      "Make the lesson’s actual demand and the teaching given visible. If you compare with peers, choose similar exposure, literacy instruction and schooling. Differences still need interpretation.",
  },
  {
    id: "languages",
    group: "Understand the task",
    text: "What do we know about the skill across languages?",
    detail:
      "Consider the skill where the learner has had the opportunity to learn or use it. A strength in one language does not rule out a learning or communication need. Formal assessment needs qualified interpretation.",
  },
  {
    id: "settings",
    group: "Review access together",
    text: "What changes across tasks and settings?",
    detail:
      "Success with peers does not rule out unmet need in group instruction. Observe language, sensory load and planning demands, not behaviour in isolation.",
  },
  {
    id: "supports",
    group: "Review access together",
    text: "What happens when support is taught and used consistently?",
    detail:
      "Check that the support was within reach and understood, and what changed beyond starting the task. Agree a review date. Never wait a set number of weeks before discussing a concern.",
  },
  {
    id: "team",
    group: "Keep the goal visible",
    text: "Does the response format hide what the learner knows?",
    detail:
      "Picking a card does not show reasoning on its own, so offer an accessible follow-up. If reading, speech or writing is the skill being taught, assess it separately.",
  },
  {
    id: "family",
    group: "Listen to the learner and family",
    text: "What do the learner and family notice over time?",
    detail:
      "Ask the learner directly, in their preferred mode, and don’t substitute the family’s view for theirs. Either may decline sensitive questions. Ask where a support feels tiring or stigmatising.",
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
