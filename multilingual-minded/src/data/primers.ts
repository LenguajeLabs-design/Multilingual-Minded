import type { Evidence, SourceId } from "./types";
export interface Primer {
  id: string;
  track: "eal" | "learning";
  title: string;
  sections: { title: string; text: string }[];
  tryThis: string;
  ask: string;
  source: { label: string; url: string };
  relatedSourceId?: SourceId;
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
        text: "A WIDA level describes a learner’s English, not their ability. It says nothing about intelligence, subject knowledge or how they learn. Check the level for the skill you need, such as reading or speaking, with the EAL teacher. Don’t treat one overall level as a ceiling.",
      },
      {
        title: "Start with what the learner can do",
        text: "WIDA’s Can Do Descriptors list what learners can do with English at each level. At levels 2–3, this varies by skill and by age. Use them to talk about a real lesson, not as a checklist every learner must match.",
      },
      {
        title: "Use an example for the learner’s grade",
        text: "Recount writing tells what happened. WIDA’s Grades 4–5 examples: at Level 2, learners can list the steps of a procedure. At Level 3, they can use key words for main ideas and add concrete details. These describe the end of each level, not one learner. In a fictional science task, you might model listing the investigation steps, then help add one useful detail.",
      },
      {
        title: "Make an idea visible before judging its English",
        text: "Fictional Grade 4 science example: a learner labels a diagram with familiar words and pictures. They then use a model to build a short explanation. Ask three questions. What does this show about the idea? Which English needs teaching? Which part of the response could change?",
      },
      {
        title: "Plan the next language step together",
        text: "An EAL colleague can help you choose one useful language move, such as explaining a cause. Keep the science goal visible. Model the words and give the learner a low-pressure chance to rehearse. Then look at what the learner actually produced. A level does not prescribe one support.",
      },
    ],
    tryThis:
      "Bring one task and the Can Do Descriptors for the learner’s grade to a colleague. Choose one language support and one way to check meaning.",
    ask: "What can this learner already do with this skill? What words or sentence patterns would help them show their next idea?",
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
        text: "Every task asks for language before the learner even starts. Look for verbs such as compare or justify. Notice words like “this one” that point somewhere. Check what topic knowledge you assume. Say the action plainly. Keep the important academic word and teach what it means.",
      },
      {
        title: "Look at the language of the answer",
        text: "Knowing the topic is different from writing the expected answer. Decide what the answer must do: describe, explain a link, or support a claim. Model how the language shows that thinking. Don’t hand out a sentence starter without talking about what it means.",
      },
      {
        title: "Try one change in a real lesson",
        text: "Fictional Grade 7 geography example: the teacher models comparing two settlements, naming one thing they share and one difference. Learners plan with a map, any language that helps and an optional word bank. Then they write their own comparison.",
      },
      {
        title: "Check the goal and the support separately",
        text: "Check two things separately: can the learner show the comparison, and did they understand the support? A quick start is worth noticing, but it doesn’t prove the whole task is accessible. Keep watching the thinking the lesson is teaching.",
      },
    ],
    tryThis:
      "In one task, underline the instruction verbs and the language the answer needs. Model one choice and leave a short reminder in view.",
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
        text: "An English score shows how a learner handled certain language, on certain tasks, on one occasion. It can’t show everything they know or explain why a task is hard. Keep planning language teaching and access while the team gathers more information.",
      },
      {
        title: "Compare opportunities with care",
        text: "Look at what was taught, how familiar the task was, and the learner’s schooling and reading experience. If you compare with other learners, choose ones with similar exposure and opportunities. Even then, differences need interpreting. One comparison should not settle the explanation.",
      },
      {
        title: "Gather descriptive examples",
        text: "Fictional Grade 6 maths example: a learner explains a pattern using objects but struggles with the written question. The team writes down the task, the support and the response. Then they plan both the maths challenge and explicit teaching of the question language.",
      },
      {
        title: "Use qualified interpretation",
        text: "Raise concerns through your school’s process and involve qualified colleagues. How a learner responds to classroom support helps you plan the next lesson. It cannot diagnose a disability or rule one out. Doing well in one language doesn’t rule out a learning or communication need either.",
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
        text: "Ask which languages and ways of communicating help the learner think and connect. The best choice may change with the topic and the audience. Don’t assume from a label. Never ask a family to replace their home language with English.",
      },
      {
        title: "Separate planning from the final audience",
        text: "Notes, talk, sketches and home-language resources help learners get their ideas down. Then teach the English needed for the final audience. Keep the original thinking in view while building the English version.",
      },
      {
        title: "Try an accessible planning route",
        text: "Fictional Grade 5 history example: a learner plans a sequence of events with notes in two languages and pictures. Then, using a model, they explain one cause to the class. The teacher checks both the history thinking and the English being taught.",
      },
      {
        title: "Ask whose resources are available",
        text: "A learner should never interpret at a sensitive family meeting. Ask about interpreter support and use your school’s process. Welcome what families know, but don’t assume they can teach or translate at home.",
      },
    ],
    tryThis:
      "For one task, offer planning in any useful language or way of communicating. Then ask the learner which part helped.",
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
        text: "Before reading meaning into a difficulty, look at what the lesson asked for and what was actually taught. Task familiarity, access to teaching and reading experience all shape what a learner can show. Time in an English-medium school is only part of the picture.",
      },
      {
        title: "Ask about schooling without requiring a personal history",
        text: "Ask about past schooling in a respectful conversation, and only ask what is relevant. Learners and families can decline sensitive questions. Write down what it means for the classroom and the support, not personal or health details.",
      },
      {
        title: "Look across accessible contexts",
        text: "Fictional Grade 8 science example: a learner explains a familiar process well in discussion. They struggle with an unfamiliar written report. Colleagues compare the topic, the language, the modelling given and what the response asked for. Then they agree the next support.",
      },
      {
        title: "Support now and review together",
        text: "Agree one language support, one access change and a review date. Check that each support was understood and actually available to use. Never wait a set number of weeks before raising a concern through your school’s process.",
      },
    ],
    tryThis:
      "For one task, note what it asked for, what teaching was given and how the learner responded. Ask what they haven’t yet had a fair chance to learn.",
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
        text: "Executive function means the skills of planning, starting, keeping steps in mind and switching between tasks. In class, these are separate demands: getting started, choosing materials, remembering steps and coming back after an interruption. Describe the demand you see. Don’t decide on a cause from one hard lesson.",
      },
      {
        title: "Keep the goal while making the route visible",
        text: "Offer a short list of steps, a worked example or a cue for the first action. Check that it makes sense to the learner. A checklist can add work too, so ask whether it helps. Change it or fade it together.",
      },
      {
        title: "Try a visible reference",
        text: "Fictional Grade 7 science example: the teacher keeps the whole investigation goal visible and models finding the first material. A three-step reminder stays within reach, and the learner decides which cue to use.",
      },
      {
        title: "Review more than task starting",
        text: "Look beyond whether the learner got started. Notice their thinking, participation and use of the support after the first step. Ask which part got easier and what still needs teaching. Use what you see to plan, not to judge a diagnosis.",
      },
    ],
    tryThis:
      "Choose one task demand and offer one visible cue. Ask the learner whether to keep, change or remove it.",
    ask: "Which demand is getting in the way, and how can we show the next step without lowering the goal?",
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
        text: "Sensory load means the sounds, light and other sensations a learner has to manage. Noise, light, busy displays and movement can all affect participation. Don’t assume what someone needs from a label. Ask the learner, in the way they communicate best, what in the room helps or gets in the way.",
      },
      {
        title: "Offer an ordinary choice",
        text: "Offer a quieter seat or a less cluttered reference as a normal choice. Learners should never have to earn support, or name an emotion to get it. In the quieter space, keep teaching, communication and contact with peers available.",
      },
      {
        title: "Change one condition together",
        text: "Fictional Grade 6 English example: a learner chooses a quieter seat. They keep the same text and an agreed partner check-in. The teacher brings the explanation to them instead of moving them away from the lesson.",
      },
      {
        title: "Review comfort and learning separately",
        text: "Ask whether the change feels better, and whether it creates a new barrier. A comfortable seat may still need better access to the content. Finishing the work doesn’t prove the learner felt comfortable. Review both with the learner.",
      },
    ],
    tryThis:
      "Offer a choice about the room or workspace. Let the learner decline, then ask what to keep or adjust.",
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
        text: "AAC means augmentative and alternative communication. It includes ways to communicate alongside speech or instead of it. Examples include gestures, signs, picture boards and speech-generating devices. Learn how the learner already communicates, from them and from qualified colleagues. Don’t swap their system for a new symbol because it looks simpler to you.",
      },
      {
        title: "Keep it available for the whole lesson",
        text: "Learners need to communicate to ask, refuse, pause and join in, not just to answer. Keep their AAC or usual way of communicating available for the whole lesson. Speech must never be a condition for taking part.",
      },
      {
        title: "Offer a demanding idea in an accessible mode",
        text: "Fictional Grade 4 science example: the learner picks a detail. Using their communication system, they explain why it supports an idea. Picking a card alone doesn’t show their reasoning, so give them an accessible way to follow up.",
      },
      {
        title: "Plan access with the right people",
        text: "Ask how to make the task’s vocabulary and turn-taking accessible, but don’t change the learner’s system on your own. Follow the learner’s preferences and specialist advice. Review participation and the learning goal separately.",
      },
    ],
    tryThis:
      "Check that communication remains in reach in every part of a lesson, including a break or change of activity.",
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
        text: "Universal Design for Learning (UDL) helps teachers plan lessons for a wide range of learners. CAST’s UDL 3.0 offers choices. These cover staying involved, how information is shown and how learners respond. Use it to look at the lesson and the room. No single design suits everyone.",
      },
      {
        title: "Name the goal before changing the route",
        text: "Decide what the task should show. When the goal allows, vary how information is presented or how learners respond. If reading, speaking or writing is the skill you’re teaching, teach and assess it directly. Another format doesn’t measure that skill.",
      },
      {
        title: "Offer a small, usable choice",
        text: "Fictional Grade 6 geography example: learners study a map alongside an accessible explanation. They add notes to show a settlement pattern on the map. They explain it in their preferred way. The thinking stays at the centre.",
      },
      {
        title: "Review the design with the learner",
        text: "Ask the learner what felt useful, tiring or too noticeable. Keep the useful option and fix the barrier. UDL is design guidance. It doesn’t guarantee that any one change will help every learner.",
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
        text: "A label doesn’t tell you which classroom strategy to use. Start with a specific task and what the learner tells you. Look at language, sensory load, teaching and planning demands before deciding what to change.",
      },
      {
        title: "Use language with care",
        text: "Use the learner’s preferred wording when you know it, such as “autistic learner” or “learner with autism”. EAL, SEND and US special education are service categories. They don’t mean the same as neurodivergent or a diagnosis, and they aren’t interchangeable.",
      },
      {
        title: "Plan a reviewable adaptation",
        text: "Fictional Grade 7 history example: a learner says being prompted in front of the class is tiring. The team offers a private cue and keeps the same evidence-and-reasoning goal. They agree when to ask the learner how it’s going.",
      },
      {
        title: "Keep the learner’s account distinct",
        text: "Ask the learner directly, in their preferred way, and ask the family too. One view doesn’t replace the other, and either can decline sensitive questions. A classroom review helps you plan. It doesn’t confirm or rule out a need.",
      },
    ],
    tryThis:
      "Ask the learner which existing support to keep, change or stop. Agree one change and follow through.",
    ask: "What does this learner say is useful in this task, and what are we assuming from a category?",
    source: bell,
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "silent-period-or-sm",
    track: "learning",
    title: "Silent period or selective mutism?",
    sections: [
      {
        title: "Know the silent period",
        text: "Many learners stay quiet while a new language builds. They often listen closely. They may still talk in their home language with family and friends. This quiet period is usually temporary.",
      },
      {
        title: "Notice when silence goes beyond language",
        text: "Selective mutism is an anxiety condition. The child talks freely in some places but not in others. Look for silence in every language at school, even with home-language peers. Notice if the silence lasts at least a month. Pay attention to whether it continues beyond the first month of school.",
      },
      {
        title: "Take the pressure off",
        text: "Don’t ask the learner to speak, and don’t bargain for words. Tell them they can join in without talking. Keep nonverbal ways to answer open all lesson.",
      },
      {
        title: "Plan next steps with the right people",
        text: "If you see these signs, talk with the family and the learning support team. Plan structured steps such as sliding-in with a specialist. A classroom review doesn’t confirm or rule out a need.",
      },
    ],
    tryThis:
      "Ask the family where, with whom and in which languages the child talks. Compare this with school.",
    ask: "Is this learner quiet in English only, or quiet in every language at school?",
    source: {
      label: "SMIRA: the selectively mute child in school",
      url: "https://www.selectivemutism.org.uk/info-the-sm-child-in-school/",
    },
    relatedSourceId: "toppelberg-2005",
    evidence: ["Indirect", "Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "autism-across-languages",
    track: "learning",
    title: "Autism across languages and cultures",
    sections: [
      {
        title: "Keep family languages",
        text: "Research finds no sign that using more than one language harms autistic children’s language. Few studies included children with intellectual disability or complex communication needs. Families are sometimes told to use only one language. Schools should encourage families to keep using their languages.",
      },
      {
        title: "Separate culture from communication differences",
        text: "Norms for eye contact, turn-taking and talking to adults differ between cultures. Check what is usual in the learner’s home and community. Don’t read a cultural norm as a sign of autism.",
      },
      {
        title: "Use strong interests as a way in",
        text: "Many autistic learners have deep interests. A topic they care about can help them try new words and share more. Keep the learning goal the same.",
      },
      {
        title: "Notice repeated phrases",
        text: "Some learners repeat phrases they have heard, in one or more languages. Repeated phrases can communicate something. Ask the family and any speech therapist what the phrases might mean.",
      },
    ],
    tryThis:
      "Ask the learner or family about one interest. Use it in one task this week and notice what changes.",
    ask: "What here comes from culture or language, and what might the learner need beyond that?",
    source: {
      label: "Gilhuber, Raulston & Galley (2023)",
      url: "https://doi.org/10.1177/13623613221147780",
    },
    relatedSourceId: "gilhuber",
    evidence: ["Direct", "Guidance"],
    reviewStatus: "draft",
  },
];
