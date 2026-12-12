import type { Strategy } from "./types";
export const STRATEGIES: Strategy[] = [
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
    moment: "Reading & writing",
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
    moment: "Reading & writing",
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
    moment: "Reading & writing",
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
    moment: "Reading & writing",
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
    moment: "Reading & writing",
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
];
