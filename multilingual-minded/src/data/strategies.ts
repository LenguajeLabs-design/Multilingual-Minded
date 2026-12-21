import type { Strategy } from "./types";
type BaseStrategy = Omit<
  Strategy,
  | "twoMinute"
  | "example"
  | "sayThis"
  | "time"
  | "grades"
  | "evidence"
  | "printable"
  | "reviewStatus"
>;
const BASE: BaseStrategy[] = [
  {
    id: "first-step",
    title: "Make the first step visible",
    description: "Turn a large task into a clear place to begin.",
    needs: ["attention", "language"],
    moment: "Getting started",
    steps: [
      "Keep the full learning goal visible. Show just the first action with a short phrase and a picture or example.",
      "Model that action, then invite the learner to show you where they will begin.",
      "Check in after the first step. Reveal the next step when it is useful.",
    ],
    frame: "First, choose one idea. You can point, sketch, or tell me.",
    eal: "A concrete example makes the meaning of task instructions easier to access.",
    support:
      "An explicit starting point can reduce the demand of organizing several actions at once.",
    observe:
      "Does the learner begin with less adult prompting? Ask which cue helped.",
    sources: ["cast", "wida"],
  },
  {
    id: "show-and-say",
    title: "Show it as you say it",
    description: "Pair a short spoken instruction with a visible action.",
    needs: ["language", "attention"],
    moment: "During learning",
    steps: [
      "Choose one instruction. Say it while demonstrating the action with the actual materials.",
      "Leave a simple visual reminder where the learner can refer to it.",
      "Ask the learner to show the next action. Clarify without turning it into a memory test.",
    ],
    frame: "Watch this example. Now show me what you will do first.",
    eal: "The action gives unfamiliar words an immediate reference.",
    support:
      "A persistent cue offers another route to the instruction when spoken information is hard to retain.",
    observe:
      "Compare participation with spoken instructions alone and with the demonstration.",
    sources: ["cast", "wida"],
  },
  {
    id: "preview-words",
    title: "Preview a few useful words",
    description: "Teach the language that unlocks the task, before the task.",
    needs: ["language", "literacy"],
    moment: "Getting started",
    steps: [
      "Select three to five essential words from the upcoming activity.",
      "Explore each with an object, image, example, and familiar-language connection where possible.",
      "Use the words together in the real task and leave the small word bank available.",
    ],
    frame: "This word helps us explain __. Where have you seen an example?",
    eal: "Explicit vocabulary teaching supports access to the topic and its language.",
    support:
      "A small, relevant set avoids presenting an overwhelming list of new terms.",
    observe:
      "Can the learner use or recognize the words in a new example, with support as needed?",
    sources: ["cast", "wida"],
  },
  {
    id: "rehearse",
    title: "Rehearse before sharing",
    description: "Give an idea a low-pressure practice space.",
    needs: ["language", "communication"],
    moment: "Discussion",
    steps: [
      "Give a clear question and quiet thinking time.",
      "Offer a choice: think in any language, sketch, use a communication tool, or rehearse with a trusted partner.",
      "Invite sharing with the agreed support. Allow passing or returning later.",
    ],
    frame: "Take a moment. You can practise with a partner before we share.",
    eal: "Rehearsal gives time to shape an idea and choose language for an audience.",
    support:
      "Predictable preparation and response choices can make participation more accessible.",
    observe:
      "Which preparation option does the learner choose? Does it help them communicate their idea?",
    sources: ["cast", "wida"],
  },
  {
    id: "think-any-language",
    title: "Plan in any language",
    description: "Make room for the learner’s full language repertoire.",
    needs: ["language", "literacy"],
    moment: "Reading and writing tasks",
    steps: [
      "Invite notes, discussion, or a voice recording in any language the learner finds useful.",
      "Use sketches, bilingual resources, or a partner to connect the ideas to the task.",
      "Co-create the words needed for the final audience without discarding the original thinking.",
    ],
    frame:
      "Use the language that helps you think. We can build the next version together.",
    eal: "Existing language knowledge becomes a resource for learning and meaning making.",
    support:
      "Separating idea development from the final response reduces simultaneous demands.",
    observe:
      "Does the plan reveal ideas that were hidden by the demands of producing English?",
    sources: ["cast", "wida"],
  },
  {
    id: "worked-example",
    title: "Keep a worked example nearby",
    description: "Make the process visible without prescribing every answer.",
    needs: ["attention", "literacy"],
    moment: "Getting started",
    steps: [
      "Show a brief example of the same type of task using different content.",
      "Think aloud about one decision and annotate the steps.",
      "Leave the example available. Ask what the learner will borrow or change.",
    ],
    frame:
      "Here is one way to do it. Which part could help you start your own?",
    eal: "A model makes the relationship between language and the task visible.",
    support:
      "An external reference supports planning without requiring every step to be held in memory.",
    observe: "Can the learner use the model flexibly rather than only copy it?",
    sources: ["cast", "wida"],
  },
  {
    id: "response-choice",
    title: "Offer more than one way to respond",
    description: "Keep the goal steady and make the response flexible.",
    needs: ["communication", "literacy"],
    moment: "During learning",
    steps: [
      "Name what you are assessing: the idea, the language, or a particular skill.",
      "Where the goal allows, offer speaking, typing, drawing with explanation, or an established communication system.",
      "If writing or speaking is the goal, provide support and teach that skill explicitly too.",
    ],
    frame: "Show me your understanding in a way that works for you.",
    eal: "A flexible response can reveal knowledge before the learner has all the English to express it.",
    support:
      "Response choices can reduce barriers created by a single motor, literacy, or communication demand.",
    observe:
      "What becomes visible through the chosen response? What still needs explicit teaching?",
    sources: ["cast", "wida"],
  },
  {
    id: "quiet-choice",
    title: "Offer a quieter working option",
    description: "Explore the environment with the learner.",
    needs: ["regulation", "attention"],
    moment: "During learning",
    steps: [
      "Ask which parts of the space help or make the task harder.",
      "Offer an ordinary, non-punitive choice such as a quieter seat or lower visual clutter.",
      "Agree how the learner can access the choice and return to shared activity. Review it together.",
    ],
    frame: "Would this space or the quieter space help you work today?",
    eal: "Less competing noise may make spoken language easier to follow.",
    support:
      "A choice of environment can support access when sensory demands are uncomfortable.",
    observe:
      "Ask how the change feels and notice participation, rather than judging stillness.",
    sources: ["cast"],
  },
  {
    id: "now-next",
    title: "Use a now-and-next cue",
    description: "Make the immediate sequence predictable.",
    needs: ["attention", "regulation"],
    moment: "Transitions",
    steps: [
      "Show the current activity and the next one with words, objects, or pictures the learner understands.",
      "Give a calm preview before the change. Avoid treating the preferred activity as a reward to withhold.",
      "Update the cue together and explain unexpected changes explicitly.",
    ],
    frame: "Now we are __. Next we will __. Here is what will stay the same.",
    eal: "A visible sequence provides context for transition language.",
    support:
      "Predictability can support planning and reduce uncertainty during changes.",
    observe:
      "Does the learner use the cue? Ask whether it gives enough warning.",
    sources: ["cast"],
  },
  {
    id: "wait-time",
    title: "Make thinking time part of the routine",
    description: "Give processing space without making it conspicuous.",
    needs: ["language", "communication"],
    moment: "Discussion",
    steps: [
      "Pose one clear question and pause for the whole class.",
      "Offer a quick sketch or note before inviting responses. Avoid filling the pause with more questions.",
      "Let learners signal readiness, use a partner, or contribute later.",
    ],
    frame: "I will give everyone thinking time. There is no need to rush.",
    eal: "Time supports making sense of the question and preparing language.",
    support:
      "A predictable pause reduces the demand for an immediate verbal response.",
    observe:
      "Does the extra space change the quality or comfort of participation?",
    sources: ["cast", "wida"],
  },
  {
    id: "task-checklist",
    title: "Build a small task checklist",
    description: "Move the sequence out of memory and onto the page.",
    needs: ["attention", "literacy"],
    moment: "During learning",
    steps: [
      "Co-create three or four meaningful steps with concise words and optional icons.",
      "Model checking one step, then invite the learner to track their own progress.",
      "Review whether the checklist helps. Simplify or fade it when the learner wants less support.",
    ],
    frame: "What have you finished? What is your next useful step?",
    eal: "Clear repeated task language supports understanding and independence.",
    support:
      "An external sequence can support tracking and returning to a task.",
    observe:
      "Can the learner find the next step independently, and is the checklist itself manageable?",
    sources: ["cast"],
  },
  {
    id: "chunk-text",
    title: "Read a small section for a purpose",
    description: "Give each part of a text a clear reading job.",
    needs: ["literacy", "language"],
    moment: "Reading and writing tasks",
    steps: [
      "Keep access to the full text, then mark one manageable section.",
      "Set a focused purpose and explain essential language before reading. Offer audio or supported reading when appropriate.",
      "Pause to discuss, point, sketch, or summarize before connecting to the next section.",
    ],
    frame: "Read this part to find __. You can mark or sketch your thinking.",
    eal: "A clear purpose and language preparation support meaning making.",
    support:
      "Manageable sections and accessible formats reduce competing reading demands.",
    observe:
      "Can the learner connect the section to the overall meaning using their preferred supports?",
    sources: ["cast", "wida"],
  },
  {
    id: "flexible-frame",
    title: "Offer a frame, with room to move",
    description: "Support expression without shrinking the idea.",
    needs: ["language", "literacy"],
    moment: "Reading and writing tasks",
    steps: [
      "Model a language pattern that serves the task, such as explaining a cause.",
      "Offer a starter, a word bank, and an unframed option. Let the learner adapt them.",
      "Discuss the meaning of the language and fade the frame when it no longer helps.",
    ],
    frame: "One reason might be __ because __. You can change this starter.",
    eal: "A purposeful pattern makes useful academic language available.",
    support:
      "A starting structure can reduce the planning demand of a blank page.",
    observe:
      "Does the support expand expression, or is it limiting what the learner wants to say?",
    sources: ["wida", "cast"],
  },
  {
    id: "partner-roles",
    title: "Make partner roles explicit",
    description: "Show what collaboration can look and sound like.",
    needs: ["communication", "language"],
    moment: "Discussion",
    steps: [
      "Explain two flexible roles, such as idea builder and question asker, with a brief demonstration.",
      "Provide optional language for joining, disagreeing, and asking for clarification.",
      "Agree how to swap roles and allow alternatives to spoken participation.",
    ],
    frame: "Can you tell me more? I would like to add __.",
    eal: "Interaction language becomes something that is taught, rather than assumed.",
    support:
      "Clear expectations can reduce uncertainty about how to enter a shared task.",
    observe:
      "Are both learners able to contribute meaningfully? Ask which roles feel useful.",
    sources: ["cast", "wida"],
  },
  {
    id: "check-meaning",
    title: "Check meaning through action",
    description: "Replace “Do you understand?” with a useful demonstration.",
    needs: ["language", "attention"],
    moment: "During learning",
    steps: [
      "Ask the learner to show a first step, choose an example, or explain with any available language or tool.",
      "Treat the response as feedback on your instruction, not as a compliance check.",
      "Remodel the unclear part and invite another attempt privately if preferred.",
    ],
    frame:
      "Show me where you will start, so I can check I explained it clearly.",
    eal: "A demonstration avoids confusing fluent repetition with understanding.",
    support:
      "A low-pressure check can reveal where the instruction needs to be more accessible.",
    observe:
      "Which part is clear, and which part needs a different explanation or support?",
    sources: ["cast", "wida"],
  },
  {
    id: "word-revisit",
    title: "Revisit words in a new context",
    description: "Return to useful language through meaning and use.",
    needs: ["language", "literacy"],
    moment: "During learning",
    steps: [
      "Bring back a few previously taught words using images or examples.",
      "Ask learners to sort, connect, act, or explain them in a new context.",
      "Provide cues and feedback. Revisit over later lessons without making recall a public test.",
    ],
    frame:
      "We met this word before. Which example helps you remember its meaning?",
    eal: "Repeated meaningful use supports growing familiarity with language.",
    support:
      "Predictable revisiting with cues offers more routes to access prior learning.",
    observe:
      "What level of cue is helpful? Can the learner connect the word to a fresh example?",
    sources: ["cast", "wida"],
  },
  {
    id: "movement-choice",
    title: "Plan an accessible movement pause",
    description: "Make breaks available without requiring a struggle first.",
    needs: ["regulation", "attention"],
    moment: "During learning",
    steps: [
      "Invite learners to identify whether movement, stillness, or a quiet pause helps them.",
      "Offer accessible options and a clear, flexible way to return to the task.",
      "Review the routine with the learner. Never make necessary regulation support conditional on completing work.",
    ],
    frame:
      "You can choose a pause. Let us agree how you will return when you are ready.",
    eal: "A demonstrated routine reduces reliance on repeated verbal explanations.",
    support:
      "An agreed pause gives learners a way to respond to their own regulation needs.",
    observe:
      "Does the learner find the option useful? Is returning to the task supported?",
    sources: ["cast"],
  },
  {
    id: "preview-change",
    title: "Preview a change before it happens",
    description: "Explain the change, the reason, and what comes next.",
    needs: ["regulation", "language"],
    moment: "Transitions",
    steps: [
      "Give the clearest available information about an upcoming change, using a visual or concrete reference.",
      "Explain what will be different and what will remain familiar. Invite questions in an accessible form.",
      "Identify a person, place, or cue the learner can use for support. Update them when plans change.",
    ],
    frame: "Today __ is different. You can still __. If you need help, __.",
    eal: "Explicit context makes unfamiliar transition language easier to interpret.",
    support: "Advance information and a support route can reduce uncertainty.",
    observe:
      "What information does the learner ask for? Use that to improve the next preview.",
    sources: ["cast"],
  },
  {
    id: "organize-ideas",
    title: "Sort ideas before writing",
    description: "Separate generating ideas from organizing the response.",
    needs: ["literacy", "attention"],
    moment: "Reading and writing tasks",
    steps: [
      "Collect ideas through talk, sketches, objects, or notes in any language.",
      "Use movable notes or a simple organizer to group and sequence the ideas.",
      "Model turning one idea into a sentence, then support the learner to choose the next.",
    ],
    frame: "Let us collect your ideas first. Which ones belong together?",
    eal: "Oral and multilingual planning creates a bridge toward written language.",
    support:
      "Separating stages can reduce the number of simultaneous demands in writing.",
    observe:
      "Which stage needs support: ideas, organization, transcription, or language choices?",
    sources: ["wida", "cast"],
  },
  {
    id: "repair-phrase",
    title: "Teach a way to ask for clarification",
    description: "Make communication repair an ordinary classroom skill.",
    needs: ["communication", "language"],
    moment: "Discussion",
    steps: [
      "Model asking for clarification using speech, a card, a gesture, or an established communication system.",
      "Practise in a low-pressure situation with a genuine information gap.",
      "Respond positively when the learner uses the cue. Adapt it to their preferred way of communicating.",
    ],
    frame:
      "Please show me. Which part do you mean? Can you say it another way?",
    eal: "Clarification language supports agency during unfamiliar language encounters.",
    support:
      "An agreed cue offers a predictable route to help without requiring a lengthy explanation.",
    observe:
      "Can the learner access the cue when needed, and do adults respond consistently?",
    sources: ["cast", "wida"],
  },
  {
    id: "visual-anchor",
    title: "Build one useful visual anchor",
    description: "Keep key meaning visible and the display uncluttered.",
    needs: ["language", "attention"],
    moment: "During learning",
    steps: [
      "Identify one concept or process worth keeping in view.",
      "Co-create a clear diagram with brief labels; check that the symbols mean something to the learner.",
      "Refer to it during the task and remove competing decoration around it. Offer a personal copy if useful.",
    ],
    frame: "This part of the diagram shows __. Where are we in the process?",
    eal: "A shared reference connects topic language to a visible meaning.",
    support:
      "A concise anchor can support orientation without overloading the visual field.",
    observe:
      "Does the learner refer to it independently? Is a different format more accessible?",
    sources: ["cast"],
  },
  {
    id: "learner-checkin",
    title: "Ask the learner what helped",
    description: "Make the review a conversation about access.",
    needs: ["regulation", "communication"],
    moment: "During learning",
    steps: [
      "Offer a private, accessible check-in using speech, visuals, typing, or another preferred method.",
      "Ask about a specific support and give room for “it did not help” or “something else.”",
      "Agree one change together and follow through in the next lesson.",
    ],
    frame:
      "What made this easier to take part in? What should we change next time?",
    eal: "Flexible language and response choices give the learner more ways to express preferences.",
    support:
      "Learner feedback helps avoid assuming that a support suits someone based on a label.",
    observe: "What does the learner want to keep, change, or stop?",
    sources: ["cast", "wida"],
  },
  {
    id: "shared-observation",
    title: "Compare observations with a colleague",
    description: "Build a fuller picture across lessons and settings.",
    needs: ["attention", "communication"],
    moment: "During learning",
    steps: [
      "Agree a specific participation question with EAL, learning support, or classroom colleagues.",
      "Describe the task, language demands, support offered, and the learner’s response without labels.",
      "Compare contexts, invite family and learner perspectives, and agree one next step using school processes.",
    ],
    frame:
      "In this context, with this support, we noticed __. What are you seeing?",
    eal: "The team can consider language experience and opportunities to learn.",
    support:
      "Shared observations help distinguish the demands of a particular task from broader access needs.",
    observe:
      "What differs across contexts, and what further information would help the team plan?",
    sources: ["bell", "wida"],
  },
  {
    id: "supported-reread",
    title: "Read, listen, and revisit",
    description: "Offer more than one route into the same text.",
    needs: ["literacy", "language"],
    moment: "Reading and writing tasks",
    steps: [
      "Preview the purpose and key ideas in an accessible format.",
      "Offer a supported read, audio, or teacher read-aloud alongside the text, where the goal allows.",
      "Return to a short passage to explore meaning and language. Teach decoding explicitly when that is the learning goal.",
    ],
    frame:
      "Listen or read for the main idea first. Then we will look closely at this part.",
    eal: "Listening and discussion provide context for unfamiliar written language.",
    support:
      "Accessible formats can preserve access to ideas while specific reading skills are being taught.",
    observe:
      "Which format supports comprehension, and which reading skills need separate instruction?",
    sources: ["cast", "wida"],
  },

  {
    id: "exact-instructions",
    title: "Say exactly what the task requires",
    description: "Keep the academic term and model the thinking.",
    needs: ["language", "attention"],
    moment: "During learning",
    steps: [
      "Name the action and explain an important academic word using an example.",
      "Think aloud through the reasoning the response needs, not only the first action.",
      "Invite an accessible explanation of what the task asks.",
    ],
    frame:
      "Justify means give a reason and evidence. Which detail supports your idea, and how?",
    eal: "Explicit task language connects an academic term to the thinking it expresses.",
    support:
      "A visible model gives a reference for organizing the expected response.",
    observe:
      "Can the learner explain the task and show the reasoning with an accessible response?",
    sources: ["wida", "cast"],
  },
  {
    id: "text-navigation",
    title: "Make the text easier to navigate",
    description: "Offer layout choices while keeping the reading goal clear.",
    needs: ["literacy", "attention"],
    moment: "Reading and writing tasks",
    steps: [
      "Offer adjustable spacing, line length and a familiar font.",
      "Ask which layout helps the learner find the next section; retain access to the full text.",
      "Review navigation and comprehension separately. Teach and assess decoding separately when that is the goal.",
    ],
    frame:
      "Which layout helps you find your place? Show me the part that supports your idea.",
    eal: "Clear navigation can make headings and the structure of a text easier to discuss.",
    support:
      "Layout is an access choice, rather than a reading intervention or a substitute for teaching.",
    observe:
      "What changed in navigation, comprehension and decoding? Keep those observations separate.",
    sources: ["cast"],
  },
  {
    id: "language-move",
    title: "Teach one useful language move through several tasks",
    description: "Model, rehearse and transfer a purposeful language pattern.",
    needs: ["language", "literacy"],
    moment: "During learning",
    steps: [
      "Model a move such as comparing, using a few key words and a concrete example.",
      "Revisit the words in several tasks and rehearse with a partner or communication tool.",
      "Apply the move to a new example and check the meaning, with cues as needed.",
    ],
    frame:
      "Both __ and __ have __. One difference is __. Which example shows that?",
    eal: "Repeated teaching connects a language pattern to content and meaningful use.",
    support:
      "A stable pattern and accessible rehearsal provide a reference while the content changes.",
    observe:
      "Can the learner use the move with a fresh example and explain its meaning?",
    sources: ["wida"],
  },
  {
    id: "goal-check",
    title: "Separate the goal from the response format",
    description: "Decide what this task is meant to show.",
    needs: ["literacy", "communication"],
    moment: "Getting started",
    steps: [
      "Write the shared learning goal in one sentence.",
      "Name which demands are part of the goal and which can change.",
      "Offer an accessible response and a follow-up that reveals reasoning.",
    ],
    frame:
      "Today we are checking your explanation of __. You can show it with __, then tell or show why.",
    eal: "A clear goal helps distinguish content understanding from the English used to express it.",
    support:
      "Flexible response design can preserve challenge while removing unrelated access demands.",
    observe:
      "Is the learning goal visible in the response? Which skill needs its own assessment?",
    sources: ["cast", "wida"],
  },
  {
    id: "teach-script",
    title: "Teach reading skills for the language and script",
    description: "Match explicit instruction to what is being read.",
    needs: ["literacy", "language"],
    moment: "Reading and writing tasks",
    steps: [
      "Identify the reading skill being taught in this language and script.",
      "Model a small part explicitly with appropriate materials and qualified teaching support.",
      "Keep access to content through other formats while checking the taught skill separately.",
    ],
    frame:
      "Watch how this part works in this script. Let us practise one example together.",
    eal: "Literacy experiences across languages inform planning without assuming scripts work alike.",
    support:
      "Specific instruction and accessible content serve different learning purposes and can be planned together.",
    observe:
      "What can the learner do with the taught skill, and what instruction do they need next?",
    sources: ["wida", "cast"],
  },
  {
    id: "family-knowledge",
    title: "Bring family knowledge into the next lesson",
    description: "Ask one useful question and agree what to try.",
    needs: ["communication", "language"],
    moment: "Getting started",
    steps: [
      "Ask which language and interpretation support the family prefers.",
      "Share one descriptive observation and invite an example from their context, without requesting sensitive details.",
      "Ask the learner directly too, then agree one support and a review date.",
    ],
    frame:
      "We noticed __ during __. What do you notice, and what would you like us to try?",
    eal: "Family knowledge provides context about language use and opportunities to learn.",
    support:
      "Different perspectives help the team plan access without treating one account as a diagnosis.",
    observe:
      "What changed after acting on the learner and family's suggestions?",
    sources: ["bell", "wida"],
  },
];

const CONCRETE: Record<string, [string, string, string, string]> = {
  "first-step": [
    "Show one first action beside the full learning goal, then check in.",
    "4",
    "Science",
    "Before explaining evaporation, the teacher models choosing one observation; the learner sketches an observation before composing the explanation.",
  ],
  "show-and-say": [
    "Demonstrate one action while saying it, and leave the cue visible.",
    "3",
    "Mathematics",
    "The teacher demonstrates sorting one shape and leaves the example beside the remaining shapes.",
  ],
  "preview-words": [
    "Teach one essential word with an image and use it in the actual task.",
    "5",
    "Geography",
    "The class connects erosion to a photograph and a familiar-language explanation before describing a river bank.",
  ],
  rehearse: [
    "Give a question, thinking time and a choice of rehearsal mode.",
    "7",
    "History",
    "Learners prepare a claim with a trusted partner or typed notes before choosing how to contribute.",
  ],
  "think-any-language": [
    "Invite a sketch or note in any useful language, then build a response together.",
    "6",
    "Science",
    "A learner plans a food-chain explanation with bilingual labels before choosing English words for the audience.",
  ],
  "worked-example": [
    "Model one reasoning decision and leave the example in reach.",
    "8",
    "Mathematics",
    "The teacher annotates why an equation step is valid; learners apply that decision to a different equation.",
  ],
  "response-choice": [
    "Name the goal and offer two accessible response options with a reasoning follow-up.",
    "4",
    "Science",
    "A learner selects an image and uses an established communication system to explain which detail shows a material is waterproof.",
  ],
  "quiet-choice": [
    "Offer a voluntary quieter option that keeps the lesson and peers accessible.",
    "6",
    "English",
    "The learner chooses a quieter seat with the same text and a partner check-in; the instruction remains available.",
  ],
  "now-next": [
    "Show now and next with a cue the learner understands.",
    "3",
    "Art",
    "The teacher shows the current sketch and the next material; the learner chooses when to ask a question.",
  ],
  "wait-time": [
    "Ask one question, pause, and offer a sketch or later contribution.",
    "5",
    "Mathematics",
    "Everyone has thinking time to compare fractions before choosing a private or partner response.",
  ],
  "task-checklist": [
    "Co-write three steps and model checking the first.",
    "7",
    "Science",
    "A learner uses a short practical checklist to return to the experiment after collecting equipment.",
  ],
  "chunk-text": [
    "Mark a short section and give it one reading purpose.",
    "6",
    "History",
    "The teacher marks a paragraph to find evidence of trade, then connects it back to the full source.",
  ],
  "flexible-frame": [
    "Offer one purposeful sentence starter alongside an unframed option.",
    "5",
    "Science",
    "Learners can use a cause-and-effect starter or their own wording to explain a changed shadow.",
  ],
  "partner-roles": [
    "Demonstrate two flexible roles and an accessible way to join.",
    "4",
    "Geography",
    "Partners can build an idea or ask a question about a map using speech, notes or their communication tools.",
  ],
  "check-meaning": [
    "Invite a first action or example to check your explanation.",
    "3",
    "Mathematics",
    "The learner shows where to begin measuring; the teacher clarifies the starting point privately.",
  ],
  "word-revisit": [
    "Use one familiar word in a fresh example with a helpful cue.",
    "7",
    "Science",
    "Learners connect the word absorb to soil after using it with a sponge in an earlier lesson.",
  ],
  "movement-choice": [
    "Offer a pause and agree an accessible route back into the task.",
    "5",
    "English",
    "The learner chooses a movement pause and returns to an available model and partner summary.",
  ],
  "preview-change": [
    "Explain one upcoming change and check which information is still missing.",
    "4",
    "Science",
    "Within a lesson, the teacher previews moving from observation to discussion; before a library visit, they show where to ask for support.",
  ],
  "organize-ideas": [
    "Collect three ideas in any mode, then group two that belong together.",
    "8",
    "History",
    "A learner moves notes into a claim-and-evidence sequence before composing a paragraph.",
  ],
  "repair-phrase": [
    "Practise one established cue for asking someone to show or explain again.",
    "6",
    "Mathematics",
    "A learner uses an agreed gesture to ask which part of the diagram a partner means.",
  ],
  "visual-anchor": [
    "Keep one labelled diagram in view and refer to it once.",
    "4",
    "Science",
    "The teacher and learner mark the current stage on a simple water-cycle diagram.",
  ],
  "learner-checkin": [
    "Ask privately which support to keep, change or stop.",
    "7",
    "English",
    "The learner types that a public prompt feels conspicuous, and the team agrees a private cue.",
  ],
  "shared-observation": [
    "Compare one task demand and one support with a colleague.",
    "6",
    "Geography",
    "EAL and learning support colleagues compare the language, noise and planning demands of two map tasks.",
  ],
  "supported-reread": [
    "Read or listen to one short passage, then revisit it for meaning.",
    "5",
    "History",
    "The learner hears a source read aloud and points to evidence; decoding is checked in a separate taught task.",
  ],
  "exact-instructions": [
    "Explain one academic term and model the reasoning it asks for.",
    "7",
    "Science",
    "The teacher keeps justify in the task, shows a claim with evidence, and asks learners to explain how the evidence fits.",
  ],
  "text-navigation": [
    "Offer two familiar layouts and ask which helps navigation.",
    "8",
    "English",
    "The learner chooses wider spacing for a source; comprehension and decoding are reviewed separately.",
  ],
  "language-move": [
    "Model one comparison, rehearse it and apply it to a new pair.",
    "4",
    "Science",
    "After comparing two leaves, partners reuse the taught comparison words with two rocks.",
  ],
  "goal-check": [
    "Name the goal and identify one response demand that can change.",
    "6",
    "Geography",
    "The goal is explaining a settlement pattern; a learner annotates a map and explains using their communication tool.",
  ],
  "teach-script": [
    "Model one taught reading skill in the appropriate language and script.",
    "3",
    "Literacy",
    "The teacher models a script-appropriate reading feature, while another format keeps the class story accessible.",
  ],
  "family-knowledge": [
    "Ask one family question and agree one classroom action to review.",
    "5",
    "English",
    "A family describes a preferred way of sharing stories; the learner chooses whether to try it in planning a class story.",
  ],
};

const CONCRETE_STRATEGIES: Strategy[] = BASE.map((s) => {
  const [twoMinute, grade, subject, text] = CONCRETE[s.id];
  return {
    ...s,
    twoMinute,
    example: { grade: `Grade ${grade}`, subject, text },
    sayThis: s.frame,
    time: [
      "preview-words",
      "language-move",
      "worked-example",
      "teach-script",
    ].includes(s.id)
      ? "5 min"
      : "2 min",
    grades: "Grades 3–8; adapt with the learner",
    evidence: ["Guidance"],
    printable:
      s.id === "task-checklist"
        ? "checklist"
        : s.id === "now-next"
          ? "visual-sequence"
          : "frame-card",
    reviewStatus: "draft",
  };
});

const revised: Record<string, Partial<Strategy>> = {
  "exact-instructions": {
    evidence: ["Indirect", "Guidance"],
    sources: ["wida", "wwc"],
    steps: [
      "Say the action plainly. Keep a useful academic term such as justify, and teach important unfamiliar or figurative language when it matters.",
      "Model the expected thinking with a claim, evidence and reasoning, not only the first action.",
      "Invite the learner to show what the task asks in an accessible mode. Remodel the unclear part.",
    ],
  },
  "text-navigation": {
    evidence: ["Indirect"],
    sources: ["kuster"],
    steps: [
      "Offer adjustable layout, spacing and familiar fonts as choices. Ask the learner what helps navigation.",
      "Do not present a special dyslexia font as a reading intervention. Keep access to the full text and meaningful content.",
      "Judge navigation and comprehension separately. Audio access does not measure decoding; teach and assess decoding separately when it is the goal.",
    ],
  },
  "preview-change": {
    title: "Preview what comes next",
    description:
      "Offer a useful preview of a lesson change or unfamiliar routine.",
    evidence: ["Indirect"],
    sources: ["kim"],
    steps: [
      "Explain what is happening now, what comes next and what remains familiar using a cue the learner understands.",
      "For a within-lesson change, show the next materials. For an unfamiliar routine such as a library visit, preview the place and a route to support.",
      "Offer a timer only if the learner wants one. Offer a non-timed cue too, such as showing the next activity. Ask what information is missing and update the preview together.",
    ],
    frame:
      "Now we are __. Next we will __. Would a picture, an explanation or a timer help?",
    sayThis:
      "Now we are __. Next we will __. Would a picture, an explanation or a timer help?",
    eal: "An explicit preview connects transition language to a familiar context and a visible next activity.",
    support:
      "A preview is an option to test with the learner; warnings and timers are not guaranteed to reduce distress.",
    observe:
      "How does the learner rejoin? Ask about comfort and participation, rather than speed or compliance.",
    twoMinute:
      "Show what is next using the learner’s preferred timed or non-timed cue, then check what is missing.",
  },
  "quiet-choice": {
    title: "Offer a quieter space and a way to signal needs",
    description:
      "Keep a voluntary quieter option connected to instruction and peers.",
    evidence: ["Guidance", "Indirect"],
    steps: [
      "Ask which part of the environment helps or makes the task harder. Offer a quieter option voluntarily; it is never earned.",
      "Use the learner’s existing ways of asking before adding symbols. Support must not depend on naming an emotion.",
      "Keep instruction, the established communication system and access to peers available in the quieter space. Agree how to rejoin and review participation and comfort separately.",
    ],
    observe:
      "Does the choice improve access without losing instruction or peers? Ask what feels useful, tiring or stigmatising.",
  },
  "response-choice": {
    title: "Let learners answer without speaking aloud",
    description:
      "Keep the thinking demanding and communication available all lesson.",
    evidence: ["Indirect", "Guidance"],
    sources: ["cast", "asha"],
    steps: [
      "Name the learning goal, allow wait time and offer a private response option. Never require speech as a condition of inclusion.",
      "Keep the learner’s AAC or established communication system available all lesson, including for asking, refusing and pausing.",
      "Keep the thinking demanding: ask which detail supports an idea and how. Selecting a card alone does not show reasoning. Teach and assess reading, speech or writing separately when that is the goal.",
    ],
    frame:
      "Which detail supports your idea, and how? You can use your usual way of communicating.",
    sayThis:
      "Which detail supports your idea, and how? You can use your usual way of communicating.",
  },
  "language-move": {
    evidence: ["Indirect"],
    sources: ["wwc"],
    steps: [
      "Model one useful language move and teach a few key words repeatedly through meaningful tasks.",
      "Rehearse with a partner, with the learner’s established communication options available.",
      "Apply the move to a new example and check the meaning. For decoding, teach the skills that fit the language and script.",
    ],
  },
  "preview-words": {
    evidence: ["Indirect", "Guidance"],
    sources: ["wwc", "wida"],
  },
  "word-revisit": {
    evidence: ["Indirect", "Guidance"],
    sources: ["wwc", "cast"],
  },
};
export const STRATEGIES: Strategy[] = CONCRETE_STRATEGIES.filter(
  (s) => s.id !== "now-next",
).map((s) => ({ ...s, ...revised[s.id] }));
STRATEGIES.push({
  id: "review-conditions",
  title: "Review who a support helped and when",
  description:
    "Keep participation, comfort and attainment as separate observations.",
  needs: ["attention", "communication"],
  moment: "During learning",
  steps: [
    "Agree a shared goal, one support and a review date with the learner and team.",
    "Record whether the support was available and understood. Describe participation, comfort and attainment separately.",
    "Ask who it helped, under what conditions and what the learner said. Keep the learning goal visible and use school processes for concerns.",
  ],
  frame: "Which part became easier? What should we keep, change or teach next?",
  sayThis:
    "Which part became easier? What should we keep, change or teach next?",
  eal: "Reviewing the language taught alongside the task helps colleagues plan the next language support.",
  support:
    "Separate access and attainment notes avoid treating task starting or compliance as evidence of learning.",
  observe:
    "Who did it help? Under what conditions? What did the learner say? Was the learning goal still visible?",
  sources: ["bell", "wida"],
  twoMinute:
    "Ask what changed, check the goal and agree one support to keep or adjust.",
  example: {
    grade: "Grade 6",
    subject: "Science",
    text: "A team reviews a diagram cue: the learner joined the task more easily but still needs explicit teaching of the explanation language.",
  },
  time: "2 min",
  grades: "Grades 3–8; adapt with the learner",
  evidence: ["Guidance"],
  reviewStatus: "draft",
});
// Round 2 (draft): strategies drawn from the December 2026 research round.
const ROUND_TWO: Strategy[] = [
  {
    id: "act-early",
    title: "Act early, don’t wait for English",
    description:
      "Teach early reading skills now, alongside English, instead of waiting.",
    needs: ["literacy", "language"],
    moment: "Reading and writing tasks",
    steps: [
      "If a learner isn’t picking up early reading skills, start a short daily small group on sounds and letters now, alongside English learning.",
      "Check the same skill in the home language where you can, with the family or a colleague who speaks it.",
      "Keep notes on what you taught and how the learner responded. Raise concerns through school processes; never wait a set time.",
    ],
    frame: "Let’s practise these sounds together. Which ones feel easy today?",
    sayThis: "Let’s practise these sounds together. Which ones feel easy today?",
    eal: "Early reading skills can develop alongside English, so learners don’t need fluent English first.",
    support:
      "Early, explicit teaching helps either way, and a record of how the learner responds gives the team better information.",
    observe:
      "Is the gap closing with teaching? How does the skill look in the home language?",
    sources: ["lesaux-siegel", "richards-tutor", "samson-lesaux"],
    twoMinute:
      "Note one early reading skill that isn’t moving and add a short daily practice group now.",
    example: {
      grade: "Grade 1",
      subject: "Literacy",
      text: "A newcomer still isn’t matching letters to sounds after weeks of class teaching. The teacher adds a daily 10-minute sound group and asks the family how reading is going in Arabic.",
    },
    time: "10 min",
    grades: "K–2; adapt for older beginners",
    evidence: ["Direct"],
    reviewStatus: "draft",
  },
  {
    id: "daily-word-routine",
    title: "A short daily word routine",
    description:
      "Return to a few academic words every day so learners keep them.",
    needs: ["language", "literacy"],
    moment: "During learning",
    steps: [
      "Choose a few useful academic words from the unit for the week.",
      "Each day, spend 10 to 15 minutes: say the word, show its meaning with a picture and an example, then have learners use it in partner talk and one sentence.",
      "Come back to the words over the following weeks so learners keep them, not just recognise them.",
    ],
    frame: "The word __ means __. I can use it when I say __.",
    sayThis: "The word __ means __. I can use it when I say __.",
    eal: "Repeated, interactive use helps learners own academic words.",
    support:
      "A predictable routine with plenty of practice suits learners who need more repetition to remember words.",
    observe:
      "Can the learner use the word correctly in a new sentence a few weeks later?",
    sources: ["oconnor", "restrepo"],
    twoMinute:
      "Pick tomorrow’s three words and plan one picture and one sentence starter for each.",
    example: {
      grade: "Grade 5",
      subject: "Science",
      text: "Each morning the class spends 10 minutes on evaporate, condense and cycle: a picture, partner talk, one sentence. On Friday learners use the words to explain a diagram.",
    },
    time: "10 min",
    grades: "Grades 3–8",
    evidence: ["Direct", "Indirect"],
    reviewStatus: "draft",
  },
  {
    id: "plan-trudl",
    title: "Plan with all languages and all ways in",
    description:
      "Build language and access options into the lesson from the start.",
    needs: ["language", "communication"],
    moment: "Getting started",
    steps: [
      "When planning, list the ways learners can take in the information: pictures, demonstration, text and home-language resources.",
      "Plan at least two ways to show learning, and let learners use any of their languages while thinking and drafting.",
      "Say clearly which part must be in English, if any, so home languages and the English goal both have a place.",
    ],
    frame: "You can plan in any language. Then we’ll share in English together.",
    sayThis: "You can plan in any language. Then we’ll share in English together.",
    eal: "Using all their languages lets learners show their thinking while English develops.",
    support:
      "Options for taking in and showing learning remove barriers before they appear, instead of adding fixes later.",
    observe:
      "Did the options let the learner show more of what they know? Which ones did they choose?",
    sources: ["cioe-pena", "padia", "cast"],
    twoMinute:
      "Look at tomorrow’s task and add one more way in and one more way to show learning.",
    example: {
      grade: "Grade 4",
      subject: "Social studies",
      text: "For a community project, learners research in English or Chinese, plan with a partner who shares their language, and choose a poster, a recording or a short talk to present.",
    },
    time: "10 min",
    grades: "K–8",
    evidence: ["Guidance"],
    reviewStatus: "draft",
  },
  {
    id: "language-load-first",
    title: "Check the language load first",
    description:
      "Before reading behaviour as attention, check what the task asks in English.",
    needs: ["attention", "language"],
    moment: "During learning",
    steps: [
      "When a learner seems off task, look at what the task asks them to understand in English: instructions, text and talk.",
      "Lower the language load for a few minutes (show it, chunk it, give a model or home-language support) without changing the learning goal.",
      "Watch whether attention changes, and note what you saw. Still raise attention concerns through school processes.",
    ],
    frame: "Let me show you. Point to where you are now.",
    sayThis: "Let me show you. Point to where you are now.",
    eal: "Language that is hard to follow can look like inattention.",
    support:
      "If attention stays difficult when the language is accessible, that is useful information for the team.",
    observe:
      "Does focus change when the language demand is lower? In which tasks?",
    sources: ["sharma", "koder"],
    twoMinute:
      "Before you redirect, check the instructions: can the learner tell or show you what to do?",
    example: {
      grade: "Grade 4",
      subject: "Maths",
      text: "A learner keeps drifting during word problems. The teacher reads the problem aloud with a drawing and the learner starts working. The team notes that attention also drifts in hands-on tasks and keeps watching.",
    },
    time: "2 min",
    grades: "K–8",
    evidence: ["Indirect"],
    reviewStatus: "draft",
  },
  {
    id: "keep-home-language",
    title: "Never advise dropping the home language",
    description:
      "Give families a clear, consistent message about keeping their languages.",
    needs: ["communication", "language"],
    moment: "Discussion",
    steps: [
      "If a family asks whether to use only English at home, explain that research has not shown that dropping the home language helps.",
      "Encourage the language the family is most comfortable in for talking, stories and play.",
      "If the family is unsure, involve the specialist team and decide together, case by case.",
    ],
    frame:
      "Keep using the language you know best with your child. Research hasn’t shown that switching to English only helps.",
    sayThis:
      "Keep using the language you know best with your child. Research hasn’t shown that switching to English only helps.",
    eal: "The home language keeps family connection and gives a base for learning English.",
    support:
      "Families of autistic children often get mixed advice. A consistent school message reduces confusion.",
    observe:
      "Which languages does the family use now? Does the learner talk with relatives?",
    sources: ["howard-parents", "gilhuber", "howard", "bell"],
    twoMinute:
      "Before your next family meeting, agree with colleagues on one clear sentence about home languages.",
    example: {
      grade: "Grade 3",
      subject: "Family meeting",
      text: "A parent says they were advised to speak only English at home. The EAL teacher explains what the research says, and the family decides to keep Korean for stories and play.",
    },
    time: "5 min",
    grades: "All grades",
    evidence: ["Direct", "Guidance"],
    reviewStatus: "draft",
  },
];
STRATEGIES.push(...ROUND_TWO);
STRATEGIES.push({
  id: "take-pressure-off",
  title: "Take the pressure off speaking",
  description: "Make it possible to join the lesson without speaking aloud.",
  needs: ["communication", "language"],
  moment: "Discussion",
  steps: [
    "Tell the learner privately that they don’t have to talk to take part.",
    "Make pointing, writing or the learner’s usual communication tools part of everyday participation.",
    "Respond to the learner’s idea. Avoid praise that draws attention to talking.",
    "Offer a seat near a trusted peer or adult if the learner would like that.",
  ],
  frame: "You can join in without talking. You can point, write or show me.",
  sayThis: "You can join in without talking. You can point, write or show me.",
  eal: "Offer ways to show understanding using pictures, gestures or writing in any language.",
  support:
    "Keep response choices available all lesson. A trusted person nearby can help the learner feel at ease.",
  observe:
    "Which ways of taking part felt comfortable to the learner? In which group or activity?",
  sources: ["smira", "toppelberg-2005"],
  twoMinute:
    "Privately offer a way to answer without speaking, then accept it as part of the task.",
  example: {
    grade: "Grade 4",
    subject: "Science",
    text: "During a water cycle discussion, a learner sits beside a trusted partner and uses arrows to show where water goes. The teacher responds to the explanation on the diagram.",
  },
  time: "2 min",
  grades: "Grades 3–8; adapt with the learner",
  evidence: ["Indirect", "Guidance"],
  reviewStatus: "draft",
});
// Where each strategy comes from: an editorial mapping of the sources that inform it.
// It does not claim that these studies tested the strategy itself. Draft: needs review.
export const SOURCE_MAP: Record<
  string,
  Pick<Strategy, "sources" | "evidence"> & { sourceNote?: string }
> = {
  "first-step": { sources: ["cast", "wwc"], evidence: ["Indirect", "Guidance"] },
  "show-and-say": { sources: ["wwc", "cast"], evidence: ["Indirect", "Guidance"] },
  "preview-words": {
    sources: ["wwc", "nair", "wida"],
    evidence: ["Indirect", "Guidance"],
    sourceNote:
      "Vocabulary teaching has the clearest research support for bilingual learners with DLD, and indirect support from K–8 English-learner research. This short routine has not been tested on its own.",
  },
  rehearse: { sources: ["wwc", "bell"], evidence: ["Indirect", "Guidance"] },
  "think-any-language": {
    sources: ["gilhuber", "howard", "bell", "wida"],
    evidence: ["Direct", "Guidance"],
    sourceNote:
      "Research with autistic children found no harm from using more than one language, though most studies left out children with intellectual disability or complex communication needs. The classroom routine itself has not been tested.",
  },
  "worked-example": { sources: ["wwc", "cast"], evidence: ["Indirect"] },
  "response-choice": {
    sources: ["cast", "pope", "asha"],
    evidence: ["Indirect", "Guidance"],
    sourceNote:
      "AAC research supports aided communication for autistic children with minimal speech. It studied specific interventions, not every response format suggested here.",
  },
  "take-pressure-off": {
    sources: ["smira", "toppelberg-2005"],
    evidence: ["Indirect", "Guidance"],
    sourceNote:
      "Classroom adjustments only. Structured programmes such as sliding-in are planned with a specialist.",
  },
  "quiet-choice": { sources: ["dyer", "cast"], evidence: ["Indirect", "Guidance"] },
  "wait-time": { sources: ["cast", "bell"], evidence: ["Guidance"] },
  "task-checklist": {
    sources: ["cast", "yegencik"],
    evidence: ["Indirect", "Guidance"],
  },
  "chunk-text": { sources: ["wwc", "denton", "vaughn"], evidence: ["Indirect"] },
  "flexible-frame": { sources: ["wwc", "bell"], evidence: ["Indirect", "Guidance"] },
  "partner-roles": { sources: ["wwc", "bell"], evidence: ["Indirect", "Guidance"] },
  "check-meaning": { sources: ["cast", "bell"], evidence: ["Guidance"] },
  "word-revisit": {
    sources: ["wwc", "nair", "cast"],
    evidence: ["Indirect", "Guidance"],
    sourceNote:
      "Repeated, meaningful vocabulary teaching has the clearest support for bilingual learners with DLD and indirect support from K–8 English-learner research. This routine has not been tested on its own.",
  },
  "movement-choice": {
    sources: ["yegencik", "cast"],
    evidence: ["Indirect", "Guidance"],
  },
  "preview-change": {
    sources: ["kim", "dyer", "cast"],
    evidence: ["Indirect"],
    sourceNote:
      "A 2026 meta-analysis found no significant overall effect of transition interventions. Treat previews and timers as options to test with the learner.",
  },
  "organize-ideas": { sources: ["wwc", "cast"], evidence: ["Indirect"] },
  "repair-phrase": { sources: ["asha", "bell"], evidence: ["Guidance"] },
  "visual-anchor": { sources: ["cast", "autism-toolbox"], evidence: ["Guidance"] },
  "learner-checkin": {
    sources: ["howard", "dyer", "bell"],
    evidence: ["Direct", "Guidance"],
    sourceNote:
      "Interviews with bilingual autistic pupils show why their own account matters. Asking the learner what helped is professional guidance, not a tested intervention.",
  },
  "shared-observation": {
    sources: ["pena", "barragan", "bell", "wida", "mlrc"],
    evidence: ["Direct", "Guidance", "Illustrative"],
    sourceNote:
      "Assessment research shows why one test or one setting can mislead. Comparing observations is professional guidance; the Beijing example shows a team trying it, with no results reported.",
  },
  "supported-reread": {
    sources: ["wwc", "kuster", "cast"],
    evidence: ["Indirect"],
  },
  "exact-instructions": {
    sources: ["wwc", "wida", "cast"],
    evidence: ["Indirect", "Guidance"],
  },
  "text-navigation": {
    sources: ["kuster", "cast"],
    evidence: ["Indirect"],
    sourceNote:
      "A special dyslexia font did not improve reading for children with or without dyslexia. Layout choices are offered as options, not as a reading intervention.",
  },
  "language-move": { sources: ["wwc", "yeung"], evidence: ["Indirect"] },
  "goal-check": {
    sources: ["cast", "pope", "asha"],
    evidence: ["Indirect", "Guidance"],
  },
  "teach-script": {
    sources: ["yeung", "denton", "vaughn"],
    evidence: ["Indirect"],
    sourceNote:
      "Most decoding research comes from young Spanish–English learners. A small Hong Kong study shows that Chinese and English reading draw on different knowledge, so teach the skills that fit the language and script.",
  },
  "family-knowledge": { sources: ["bell", "wida", "howard"], evidence: ["Guidance"] },
  "review-conditions": {
    sources: ["bell", "wida", "vembye"],
    evidence: ["Guidance", "Indirect"],
  },
};
Object.assign(SOURCE_MAP, {
  "act-early": {
    sources: ["lesaux-siegel", "richards-tutor", "samson-lesaux"],
    evidence: ["Direct"],
    sourceNote:
      "Studies with English learners in kindergarten to grade 2, mostly in North America. Studies of who gets identified disagree on the pattern, but none support waiting for English before teaching early reading.",
  },
  "daily-word-routine": {
    sources: ["oconnor", "restrepo"],
    evidence: ["Direct", "Indirect"],
    sourceNote:
      "Tested with grade 6 students with learning disabilities, more than half of them English learners; results were similar for both groups. The bilingual study was with preschoolers.",
  },
  "plan-trudl": {
    sources: ["cioe-pena", "padia", "cast"],
    evidence: ["Guidance"],
    sourceNote:
      "TrUDL is a teaching approach set out in academic papers. It brings together two established frameworks but has not been tested in trials.",
  },
  "language-load-first": {
    sources: ["sharma", "koder"],
    evidence: ["Indirect"],
    sourceNote:
      "From a parent-report study of 394 UK primary children and a large Norwegian cohort. Neither tested this routine, and lowering the language load cannot rule attention needs in or out.",
  },
  "keep-home-language": {
    sources: ["howard-parents", "gilhuber", "howard", "bell"],
    evidence: ["Direct", "Guidance"],
    sourceNote:
      "Interviews with families in England and Wales, and a review finding no harm from multilingual exposure for autistic children. Most studies left out children with intellectual disability or complex communication needs.",
  },
} satisfies typeof SOURCE_MAP);
for (const s of STRATEGIES) Object.assign(s, SOURCE_MAP[s.id]);
export const DEFAULT_SOURCE_NOTE =
  "Based on research with related groups and on professional guidance. It has not been tested as a stand-alone strategy with multilingual neurodivergent learners. Try it, and review it with the learner.";
// Keep historical bookmarks and statuses readable without changing the saved schema or silently rewriting them.
export const LEGACY_STRATEGIES: Strategy[] = [
  { ...STRATEGIES.find((s) => s.id === "preview-change")!, id: "now-next" },
];
export const ALL_STRATEGIES = [...STRATEGIES, ...LEGACY_STRATEGIES];
