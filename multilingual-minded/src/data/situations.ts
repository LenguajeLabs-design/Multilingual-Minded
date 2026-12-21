import type { Situation } from "./types";
export const SITUATIONS: Situation[] = [
  {
    id: "starting",
    title: "Getting started is hard",
    language:
      "The task words, expected response, or purpose may not yet be clear in the language of instruction.",
    learning:
      "Planning a sequence, choosing an idea, or managing a busy workspace may also create barriers.",
    strategies: ["first-step", "worked-example", "task-checklist"],
    watch:
      "Compare starting with a model, a shorter instruction, and a clear first action. Notice which change helps.",
    family: "What helps your child begin something new or unfamiliar at home?",
  },
  {
    id: "instructions",
    title: "Instructions get lost",
    language:
      "Unfamiliar vocabulary, long sentences, or a fast pace may make the message hard to follow.",
    learning:
      "Remembering several actions or filtering competing information may add demands.",
    strategies: ["show-and-say", "check-meaning", "visual-anchor"],
    watch:
      "Try the same instruction with a demonstration and a visible cue. Check understanding through action.",
    family:
      "How do you usually explain a new routine? What kind of reminder is helpful?",
  },
  {
    id: "quiet",
    title: "Ideas stay unspoken",
    language:
      "The learner may be developing language for the idea, preparing a response, or choosing when to speak.",
    learning:
      "Time pressure, unpredictable turn-taking, or a single response mode may limit participation.",
    strategies: ["rehearse", "wait-time", "response-choice"],
    watch:
      "Compare whole-class response with a trusted partner and another communication option. Quietness alone does not explain the cause.",
    family: "When and with whom does your child most enjoy sharing ideas?",
    primerIds: ["silent-period-or-sm", "autism-across-languages"],
  },
  {
    id: "silent-at-school",
    title: "Talks at home, not at school",
    language:
      "The learner may be in a normal quiet period while English develops.",
    learning:
      "Silence in every language at school, lasting beyond the first month, may point to anxiety about speaking.",
    strategies: ["take-pressure-off", "response-choice", "wait-time"],
    watch:
      "Notice with whom and in which languages the learner talks. Compare home, the playground and class. Don’t push for speech.",
    family:
      "Where, with whom and in which languages does your child talk most easily?",
    primerIds: ["silent-period-or-sm"],
    reviewStatus: "draft",
  },
  {
    id: "words",
    title: "New words do not stick yet",
    language:
      "The word may need more meaningful encounters and links to familiar concepts and languages.",
    learning:
      "A large vocabulary load or recall without cues may create additional barriers.",
    strategies: ["preview-words", "word-revisit", "visual-anchor"],
    watch:
      "Check understanding with examples and cues over time, rather than relying on one recall attempt.",
    family:
      "What words or interests does your child enjoy exploring in the languages used at home?",
  },
  {
    id: "writing",
    title: "A blank page feels too much",
    language:
      "The learner may have ideas while still developing the language and text patterns needed to write them.",
    learning:
      "Generating, sequencing, spelling, and recording ideas at once may overload the task.",
    strategies: ["organize-ideas", "flexible-frame", "think-any-language"],
    watch:
      "Separate planning, language choices, and recording. Notice where support makes a difference.",
    family:
      "How does your child like to tell stories or explain something they know?",
  },
  {
    id: "reading",
    title: "Reading hides understanding",
    language:
      "The text may contain unfamiliar vocabulary, background knowledge, or sentence structures.",
    learning:
      "Decoding, tracking text, or using one reading format may also create barriers.",
    strategies: ["chunk-text", "supported-reread", "preview-words"],
    watch:
      "Explore comprehension through supported reading, listening, and discussion alongside direct teaching of reading skills.",
    family:
      "Which texts, stories, or audio does your child enjoy, in any language?",
  },
  {
    id: "group",
    title: "Group work is difficult",
    language:
      "Joining, disagreeing, and negotiating may require language that has not been taught explicitly.",
    learning:
      "Unclear roles, rapid turn-taking, or sensory demands may make the group hard to access.",
    strategies: ["partner-roles", "repair-phrase", "rehearse"],
    watch:
      "Try a predictable pair task with explicit roles and response choices before changing the group size.",
    family:
      "What kinds of shared activities does your child enjoy, and what makes them comfortable?",
  },
  {
    id: "attention",
    title: "Attention shifts away",
    language:
      "Following unfamiliar language for a long time can make it harder to stay connected to the task.",
    learning:
      "The task length, environment, or available regulation options may not fit the learner’s needs.",
    strategies: ["first-step", "quiet-choice", "movement-choice"],
    watch:
      "Notice engagement with meaningful tasks, shorter steps, and accessible environments. Movement is not the same as disengagement.",
    family:
      "What helps your child stay involved in an activity they care about?",
  },
  {
    id: "change",
    title: "Changes feel unsettling",
    language:
      "The explanation of what is changing may not be fully accessible.",
    learning:
      "Uncertainty, a disrupted routine, or unfamiliar sensory demands may add difficulty.",
    strategies: ["preview-change", "quiet-choice", "learner-checkin"],
    watch:
      "Ask what information is missing. Compare transitions with advance explanation and a familiar support route.",
    family:
      "How do you prepare for a change of plan? What reassurance or information helps?",
  },
  {
    id: "busy",
    title: "The room feels too busy",
    language:
      "Background talk may compete with access to the language of instruction.",
    learning:
      "Noise, lighting, movement, or crowded displays may make the environment uncomfortable.",
    strategies: ["quiet-choice", "visual-anchor", "learner-checkin"],
    watch:
      "Ask the learner about the space and try one agreed adjustment. Review comfort and participation together.",
    family:
      "Are there places or situations your child finds particularly comfortable or uncomfortable?",
  },
  {
    id: "help",
    title: "Asking for help is hard",
    language:
      "The learner may not yet have an accessible way to name what is unclear.",
    learning:
      "Knowing when and how to interrupt, or anticipating the response, may create uncertainty.",
    strategies: ["repair-phrase", "check-meaning", "learner-checkin"],
    watch:
      "Teach and honour an agreed help cue. Notice whether it is available in the moments it is needed.",
    family: "How does your child let someone know they need help or a pause?",
  },
  {
    id: "different",
    title: "Different settings, different picture",
    language:
      "Language familiarity, topic knowledge, and communication partners can change access.",
    learning:
      "Different routines, sensory environments, and support choices can also change participation.",
    strategies: ["shared-observation", "learner-checkin", "response-choice"],
    watch:
      "Compare the demands and supports in each setting before drawing conclusions about the learner.",
    family:
      "Where do you see your child feeling confident, capable, and most like themselves?",
  },
];
