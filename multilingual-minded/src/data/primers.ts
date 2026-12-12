import type { Evidence } from "./types";
export interface Primer {
  id: string;
  track: "eal" | "learning";
  title: string;
  sections: { title: string; text: string }[];
  tryThis: string;
  ask: string;
  source: { label: string; url: string };
  evidence: Evidence[];
  reviewStatus: "draft";
}
const wida = {
  label: "WIDA: supporting multilingual learners with disabilities",
  url: "https://wida.wisc.edu/teach/disabilities",
};
const bell = {
  label: "Bell Foundation: EAL and SEND framework",
  url: "https://www.bell-foundation.org.uk/app/uploads/2024/02/The-Bell-Foundation_EAL-SEND.pdf",
};
const cast = {
  label: "CAST UDL Guidelines 3.0",
  url: "https://udlguidelines.cast.org/",
};
export const PRIMERS: Primer[] = [
  {
    id: "wida-levels",
    track: "eal",
    title: "What WIDA levels 2–3 mean in a lesson",
    sections: [
      {
        title: "Read a description of language, not ability",
        text: "A proficiency level helps you plan language support. It does not describe intelligence, subject knowledge or an overall learning profile. Look at the relevant language domain and grade band with the EAL teacher, rather than turning one overall level into a ceiling.",
      },
      {
        title: "Start with what the learner can do",
        text: "Use the WIDA Can Do Descriptors to discuss a real lesson. At levels 2–3, possibilities vary by domain and age. Examples below are planning adaptations, not a checklist of what every learner at a level must do. Choose the descriptors that fit the learner and task.",
      },
      {
        title: "Use a specific grade-band example",
        text: "In WIDA’s Grades 4–5 Recount writing examples, Level 2 includes listing procedural steps; Level 3 includes using key words for main ideas and concrete details. These are end-of-level illustrations, not an overall learner profile. In a fictional science task, a teacher might model listing investigation steps, then help expand an observation with a useful detail.",
      },
      {
        title: "Make an idea visible before judging its English",
        text: "Fictional Grade 4 science example: a learner labels a diagram with familiar words and images, then builds a short explanation using a model. Ask what this reveals about the idea, which English choices need teaching and which response demands can change.",
      },
      {
        title: "Plan the next language step together",
        text: "An EAL colleague can help select a useful language move, such as explaining a cause. Keep the conceptual goal visible, model the needed words and provide accessible rehearsal. Review the actual response with the learner; avoid assuming that a level prescribes one support.",
      },
    ],
    tryThis:
      "Bring one task and the appropriate grade-band Can Do Descriptors to a colleague. Choose one language support and one way to check meaning.",
    ask: "What can this learner already do in this domain, and what language would help them show the next idea?",
    source: {
      label: "WIDA Can Do, Grades 4–5: Recount writing",
      url: "https://wida.wisc.edu/sites/default/files/resource/CanDo-KeyUses-Gr-4-5.pdf#page=5",
    },
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "task-language",
    track: "eal",
    title: "Find language demands inside a task",
    sections: [
      {
        title: "Read the instruction as a learner",
        text: "A task carries language before any response begins. Notice verbs such as compare or justify, references such as this one, and assumptions about topic knowledge. Say the action plainly while keeping an important academic term and teaching what it means.",
      },
      {
        title: "Look at the language of the answer",
        text: "Knowing a topic and composing the expected response make different demands. Decide whether learners need to describe, explain a relationship or support a claim. Model how the language expresses the thinking, rather than handing out a starter without discussing its meaning.",
      },
      {
        title: "Try one change in a real lesson",
        text: "Fictional Grade 7 geography example: the teacher models a comparison of two settlements, naming the shared feature and one difference. Learners plan with a map, any useful language and an optional word bank before constructing their own comparison.",
      },
      {
        title: "Check the goal and the support separately",
        text: "Ask whether the learner can show the comparison and whether the language support was understood. A clear first action is useful information, but beginning a task does not establish that the whole demand is accessible. Keep looking at the reasoning the lesson is teaching.",
      },
    ],
    tryThis:
      "Underline instruction verbs and response language in one task. Model one decision and leave a short reference available.",
    ask: "Which words and sentence patterns are part of the learning goal, and which are hidden barriers?",
    source: wida,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "scores-profile",
    track: "eal",
    title: "A low English score is not a learning profile",
    sections: [
      {
        title: "Separate the questions",
        text: "An English result addresses particular language demands under particular conditions. It cannot describe everything a learner knows or explain why a task is hard. Plan language teaching and access together while the team gathers a fuller picture.",
      },
      {
        title: "Compare opportunities with care",
        text: "Consider the actual teaching, familiarity with the task, schooling and literacy experience. If the team compares peers, similar exposure and opportunities matter. Differences still need interpretation; one comparison should not decide the explanation.",
      },
      {
        title: "Gather descriptive examples",
        text: "Fictional Grade 6 mathematics example: a learner explains a pattern through objects but needs help interpreting the written question. The team records the task, cue and response, then plans both mathematical challenge and explicit task-language teaching.",
      },
      {
        title: "Use qualified interpretation",
        text: "Bring concerns through school processes and involve appropriately qualified colleagues. Classroom response to support informs the next lesson; it cannot diagnose or rule out disability. A strength in one language also does not rule out a learning or communication need.",
      },
    ],
    tryThis:
      "Describe one successful response and one barrier, including the support and opportunity to learn. Bring both to a shared conversation.",
    ask: "What does this result tell us, what does it leave unanswered, and whose interpretation do we need?",
    source: bell,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "home-languages",
    track: "eal",
    title: "Use home languages as a resource",
    sections: [
      {
        title: "Invite, rather than prescribe",
        text: "Ask which languages and modes help the learner think, connect and communicate. The useful choice may change with the topic and audience. Avoid assuming language use from a label or asking the family to replace a home language with English.",
      },
      {
        title: "Separate planning from the final audience",
        text: "Notes, discussion, sketches and familiar-language resources can help make ideas available for a task. Then explicitly teach language for the intended audience. Keep the original thinking in view while building the next version.",
      },
      {
        title: "Try an accessible planning route",
        text: "Fictional Grade 5 history example: a learner plans a sequence with bilingual notes and pictures, then works with a model to explain a cause for the class audience. The teacher checks the historical reasoning alongside the language being taught.",
      },
      {
        title: "Ask whose resources are available",
        text: "A learner should not have to act as an interpreter for a sensitive family meeting. Ask about interpretation support and use school processes. Invite family knowledge without assuming the family can provide teaching or translation at home.",
      },
    ],
    tryThis:
      "Offer planning in any useful language or mode in one task, then ask the learner which part helped.",
    ask: "How can we connect this learner’s existing language resources to the new language of the lesson?",
    source: wida,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "time-opportunity",
    track: "eal",
    title: "Consider exposure and opportunity to learn",
    sections: [
      {
        title: "Ask what has been taught",
        text: "Before interpreting a difficulty, make the lesson demand and the teaching visible. Familiarity with a task, access to instruction and literacy experience shape what a response can show. Avoid treating time in an English-medium school as a complete account of opportunity.",
      },
      {
        title: "Ask about schooling without requiring a personal history",
        text: "Invite relevant information about experiences and resources in a respectful conversation. Learners and families may decline sensitive questions. Record the classroom implications and supports rather than detailed personal or health information.",
      },
      {
        title: "Look across accessible contexts",
        text: "Fictional Grade 8 science example: a learner explains a familiar process in discussion but finds an unfamiliar written report difficult. Colleagues compare the topic, language, prior modelling and response demands before agreeing the next support.",
      },
      {
        title: "Support now and review together",
        text: "Agree one language support, one access change and a review date. Check that each support was understood and actually available. Never wait a fixed number of weeks before discussing a concern through school processes.",
      },
    ],
    tryThis:
      "For one task, record the demand, teaching offered and response mode. Ask what opportunity to learn is still missing.",
    ask: "What has the learner had a fair opportunity to learn or use, and what needs explicit teaching now?",
    source: bell,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "executive-function",
    track: "learning",
    title: "Notice planning demands in a lesson",
    sections: [
      {
        title: "Look at the sequence in the task",
        text: "Starting, choosing materials, keeping steps in mind and returning after an interruption are distinct classroom demands. Describe the demand you can observe instead of assigning a cause from one difficult lesson.",
      },
      {
        title: "Keep the goal while making the route visible",
        text: "Offer a short sequence, a worked example or a first-action cue. Check that it means something to the learner. An extra checklist can itself add demand, so ask whether it is useful and change or fade it together.",
      },
      {
        title: "Try a visible reference",
        text: "Fictional Grade 7 science example: the teacher keeps the full investigation goal visible and models locating the first material. A three-step reference remains in reach while the learner decides which cue to use.",
      },
      {
        title: "Review more than task starting",
        text: "Notice the reasoning, participation and use of support after the first action. Ask which part became easier and which learning goal still needs teaching. Treat the result as information for planning, not an assessment of a diagnosis.",
      },
    ],
    tryThis:
      "Choose one task demand and offer one visible cue. Ask the learner whether to keep, change or remove it.",
    ask: "Which demand is blocking access here, and how can we make the next action visible without reducing the goal?",
    source: cast,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "sensory-load",
    track: "learning",
    title: "Review sensory load and the environment",
    sections: [
      {
        title: "Ask about this space",
        text: "Noise, light, crowded displays and movement can be relevant to access. Do not assume what someone needs from a label. Ask the learner in their preferred mode which part of the environment helps or makes participation harder.",
      },
      {
        title: "Offer an ordinary choice",
        text: "A quieter seat or a less cluttered reference can be offered voluntarily. Support should not be earned through compliance or depend on naming an emotion. Keep instruction, communication and peer participation accessible in the alternative space.",
      },
      {
        title: "Change one condition together",
        text: "Fictional Grade 6 English example: a learner chooses a quieter seat with the same text and an agreed partner check-in. The teacher makes the explanation available there too rather than moving the learner away from the lesson.",
      },
      {
        title: "Review comfort and learning separately",
        text: "Ask whether the change feels helpful and whether it creates another barrier. A comfortable option may still need better access to the content; finishing work does not establish comfort. Review both with the learner.",
      },
    ],
    tryThis:
      "Invite one voluntary environmental choice, then ask what to keep or adjust.",
    ask: "How can we change this condition while keeping instruction and relationships within reach?",
    source: cast,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "aac",
    track: "learning",
    title: "Keep communication available beyond speech",
    sections: [
      {
        title: "Recognize the learner’s established system",
        text: "AAC can include gestures, signs, boards and speech-generating devices. Learn how the learner already communicates with qualified colleagues and the learner themselves. Do not replace an established system with a new symbol because it looks simpler to an adult.",
      },
      {
        title: "Keep it available for the whole lesson",
        text: "Communication is needed for asking, refusing, pausing and joining as well as answering the teacher. Keep the learner’s AAC or established communication system available throughout the lesson. Speech should never be a condition of inclusion.",
      },
      {
        title: "Offer a demanding idea in an accessible mode",
        text: "Fictional Grade 4 science example: the learner selects a detail and uses their established communication system to explain why it supports an idea. Selecting a card alone does not reveal the reasoning, so offer an accessible follow-up.",
      },
      {
        title: "Plan access with the right people",
        text: "Ask how to make the task’s vocabulary and turn-taking accessible without changing the learner’s system on your own. Follow the learner’s communication preferences and specialist guidance. Review participation and the learning goal separately.",
      },
    ],
    tryThis:
      "Check that communication remains in reach in every part of a lesson, including a break or transition.",
    ask: "How does this learner ask, refuse and pause, and what must remain available for them to do that?",
    source: {
      label: "ASHA AAC Practice Portal",
      url: "https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/",
    },
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "udl",
    track: "learning",
    title: "Use Universal Design for Learning",
    sections: [
      {
        title: "Start with meaningful participation",
        text: "CAST UDL 3.0 invites teachers to plan options for engagement, representation, and action and expression. Use the framework to examine the lesson and environment, rather than expecting one design to suit every learner.",
      },
      {
        title: "Name the goal before changing the route",
        text: "Choose what the task should reveal. When the goal allows, vary how information is presented or how a response is made. If reading, speech or writing is the skill being taught, teach and assess it separately instead of assuming another format measures that skill.",
      },
      {
        title: "Offer a small, usable choice",
        text: "Fictional Grade 6 geography example: learners can examine a map alongside an accessible explanation, then show a settlement pattern through annotation and an explanation in their preferred mode. The reasoning remains central.",
      },
      {
        title: "Review the design with the learner",
        text: "Ask what felt useful, tiring or conspicuous. Keep the useful option available and revise the barrier. A framework is guidance for design; it does not guarantee that a particular classroom adaptation will help every learner.",
      },
    ],
    tryThis:
      "Keep one goal steady and offer one additional route into the information or response. Review it together.",
    ask: "Which part of this design is essential to the learning, and which part can we change?",
    source: cast,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "labels",
    track: "learning",
    title: "Ask what helps rather than prescribing from a label",
    sections: [
      {
        title: "Describe the context first",
        text: "A label does not choose a classroom strategy. Begin with a specific task and the learner’s account. Look at language, sensory load, instruction and planning demands before deciding what to change.",
      },
      {
        title: "Use language with care",
        text: "Use the learner’s preferred identity-first or person-first wording when known. EAL, SEND and US special education are service categories, not synonyms for neurodivergence or a diagnosis. Avoid treating those categories as interchangeable.",
      },
      {
        title: "Plan a reviewable adaptation",
        text: "Fictional Grade 7 history example: the learner says a public prompt feels tiring. The team offers a private cue while keeping the same evidence-and-reasoning goal, and agrees when to ask the learner about the change.",
      },
      {
        title: "Keep the learner’s account distinct",
        text: "Ask the learner directly, in their preferred mode, and invite family knowledge too. Neither account substitutes for the other. Either may decline sensitive questions. A classroom review informs planning and does not rule a need in or out.",
      },
    ],
    tryThis:
      "Ask the learner which existing support to keep, change or stop. Agree one change and follow through.",
    ask: "What does this learner say is useful in this task, and what are we assuming from a category?",
    source: bell,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
];
