import type { Need, Moment, ReviewStatus, SourceId, Status } from "./types";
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
export type SourceKind = "Research" | "Guidance";
export const SOURCES: {
  id: SourceId;
  title: string;
  org: string;
  url?: string;
  description: string;
  kind: SourceKind;
  reviewStatus?: ReviewStatus;
}[] = [
  {
    id: "wida",
    org: "WIDA",
    title: "Supporting multilingual learners with disabilities",
    url: "https://wida.wisc.edu/teach/disabilities",
    description:
      "Guidance on strength-based teaching, accessibility, family partnership and collaboration for multilingual learners with disabilities.",
    kind: "Guidance",
  },
  {
    id: "bell",
    org: "The Bell Foundation (2024)",
    title: "EAL and SEND: a framework for integrated provision",
    url: "https://www.bell-foundation.org.uk/app/uploads/2024/02/The-Bell-Foundation_EAL-SEND.pdf",
    description:
      "Guidance on joining up EAL and SEND support: observation, family knowledge and collaboration between specialists.",
    kind: "Guidance",
  },
  {
    id: "cast",
    org: "CAST (2024)",
    title: "Universal Design for Learning Guidelines 3.0",
    url: "https://udlguidelines.cast.org/",
    description:
      "A design framework for planning lessons that work for a wide range of learners.",
    kind: "Guidance",
  },
  {
    id: "asha",
    org: "ASHA",
    title: "Augmentative and alternative communication",
    url: "https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/",
    description: "Professional guidance on AAC and communication access.",
    kind: "Guidance",
  },
  {
    id: "asha-multi",
    org: "ASHA",
    title: "Multilingual service delivery",
    url: "https://www.asha.org/practice-portal/professional-issues/multilingual-service-delivery/",
    description:
      "Professional guidance on assessment and support across languages, including interpreters.",
    kind: "Guidance",
  },
  {
    id: "autism-toolbox",
    org: "Autism Toolbox",
    title: "Visual supports",
    url: "https://www.autismtoolbox.co.uk/supporting-learners-and-families/effective-partnerships-and-communication/visual-supports/",
    description: "Practical guidance on using visual supports in school.",
    kind: "Guidance",
  },
  {
    id: "wwc",
    org: "Baker et al. (2014), What Works Clearinghouse",
    title: "Teaching academic content and literacy to English learners",
    url: "https://ies.ed.gov/ncee/wwc/PracticeGuide/19",
    description:
      "A practice guide for K–8 English learners: teach vocabulary intensively and build language through content. Indirect for this site.",
    kind: "Research",
  },
  {
    id: "gilhuber",
    org: "Gilhuber, Raulston & Galley (2023)",
    title: "Language and communication in multilingual autistic children",
    url: "https://doi.org/10.1177/13623613221147780",
    description:
      "A review of 22 studies: no sign that multilingual exposure harms autistic children's language. Most studies excluded children with intellectual disability or complex communication needs.",
    kind: "Research",
  },
  {
    id: "howard",
    org: "Howard, Katsos & Gibson (2019)",
    title: "School experiences of bilingual autistic children",
    url: "https://doi.org/10.1016/j.ridd.2019.01.008",
    description:
      "Interviews showing what access means to learners themselves: joining in, feeling included and talking with family.",
    kind: "Research",
  },
  {
    id: "pena",
    org: "Peña et al. (2020)",
    title: "Identifying language disorder in school-age bilinguals",
    url: "https://doi.org/10.1080/15434303.2020.1827258",
    description:
      "Assessment research: look across languages and skills before drawing conclusions.",
    kind: "Research",
  },
  {
    id: "barragan",
    org: "Barragan et al. (2018)",
    title: "Home-language test scores of dual language learners",
    url: "https://doi.org/10.1044/2017_LSHSS-17-0013",
    description:
      "Even a home-language test can mislead if the comparison group is wrong.",
    kind: "Research",
  },
  {
    id: "hunt",
    org: "Hunt et al. (2022)",
    title: "Dynamic assessment and language disorder in multilingual children",
    url: "https://doi.org/10.1044/2021_LSHSS-21-00094",
    description:
      "A review of specialist test-teach-retest assessment. Classroom response to support helps planning but cannot diagnose.",
    kind: "Research",
  },
  {
    id: "nair",
    org: "Nair et al. (2023)",
    title: "Language intervention for bilingual children with DLD",
    url: "https://doi.org/10.1111/1460-6984.12803",
    description:
      "A review: vocabulary teaching has the clearest support; home-language or bilingual teaching also showed effects in English.",
    kind: "Research",
  },
  {
    id: "yeung",
    org: "Yeung et al. (2023)",
    title: "Word reading across Chinese and English",
    url: "https://doi.org/10.1016/j.ridd.2023.104501",
    description:
      "A small Hong Kong study of bilingual children with reading difficulties: Chinese and English reading draw on different script knowledge.",
    kind: "Research",
  },
  {
    id: "denton",
    org: "Denton et al. (2008)",
    title: "Reading intervention for linguistically diverse middle schoolers",
    url: "https://doi.org/10.1111/j.1540-5826.2008.00266.x",
    description:
      "A small Grade 6–8 trial: a new reading program did not outperform the school's existing support.",
    kind: "Research",
  },
  {
    id: "vaughn",
    org: "Vaughn et al. (2006)",
    title: "Spanish and English reading interventions for English learners",
    url: "https://doi.org/10.3102/00028312043003449",
    description:
      "Early reading intervention research with first-grade English learners at risk for reading problems.",
    kind: "Research",
  },
  {
    id: "kuster",
    org: "Kuster et al. (2018)",
    title: "Dyslexie font does not benefit reading",
    url: "https://doi.org/10.1007/s11881-017-0154-6",
    description:
      "Children with and without dyslexia read no faster or more accurately in a special dyslexia font.",
    kind: "Research",
  },
  {
    id: "pope",
    org: "Pope, Light & Laubscher (2025)",
    title: "Aided AAC and language in autistic children with minimal speech",
    url: "https://doi.org/10.1007/s10803-024-06382-7",
    description:
      "A review suggesting aided AAC adds to naturalistic approaches. It studied specific interventions, not every response format.",
    kind: "Research",
  },
  {
    id: "kim",
    org: "Kim et al. (2026)",
    title: "Interventions for transition-related challenging behaviour",
    url: "https://doi.org/10.1177/01454455261421144",
    description:
      "A meta-analysis that found no significant overall effect of transition interventions; warnings alone are not proven.",
    kind: "Research",
  },
  {
    id: "dyer",
    org: "Dyer et al. (2026)",
    title: "Autistic pupils' experiences of sensory spaces in school",
    url: "https://doi.org/10.1177/27546330261448357",
    description:
      "Pupils' own accounts of sensory rooms in mainstream schools; describes experiences, not learning outcomes.",
    kind: "Research",
  },
  {
    id: "yegencik",
    org: "Yegencik, Bell & Deniz (2025)",
    title: "School-based trials for ADHD",
    url: "https://doi.org/10.3389/fpsyg.2025.1611145",
    description:
      "A review of school-based ADHD trials; not specific to multilingual learners.",
    kind: "Research",
  },
  {
    id: "koder",
    org: "Köder et al. (2026)",
    title: "Multilingualism, attention difficulties and ADHD diagnosis",
    url: "https://doi.org/10.1177/10870547261478017",
    description:
      "A Norwegian cohort: multilingual children were rated as having more attention difficulties but were no more likely to be diagnosed.",
    kind: "Research",
  },
  {
    id: "vembye",
    org: "Vembye, Weiss & Bhat (2024)",
    title: "Co-teaching and student achievement",
    url: "https://doi.org/10.3102/00346543231186588",
    description:
      "A meta-analysis: small average gains from co-teaching in general school populations.",
    kind: "Research",
  },
  {
    id: "samson-lesaux",
    org: "Samson & Lesaux (2009)",
    title: "When language-minority learners are identified for special education",
    url: "https://doi.org/10.1177/0022219408326221",
    description:
      "A large US study: language-minority children were under-identified in kindergarten and grade 1, then over-identified by grade 3.",
    kind: "Research",
  },
  {
    id: "morgan",
    org: "Morgan et al. (2015)",
    title: "Minority and language-minority children in special education",
    url: "https://doi.org/10.3102/0013189X15591157",
    description:
      "Followed US children over time: those from homes speaking another language were less likely to be identified with learning or speech and language needs.",
    kind: "Research",
  },
  {
    id: "umansky",
    org: "Umansky, Thompson & Díaz (2017)",
    title: "Looking at everyone who started school as an English learner",
    url: "https://doi.org/10.1177/0014402917707470",
    description:
      "Current English learners were over-represented in secondary special education, but students who entered school as English learners were under-represented overall.",
    kind: "Research",
  },
  {
    id: "lesaux-siegel",
    org: "Lesaux & Siegel (2003)",
    title: "Early reading for children learning English",
    url: "https://doi.org/10.1037/0012-1649.39.6.1005",
    description:
      "Nearly 1,000 children in Canada: with early screening and support, ESL children matched or passed English-speaking peers on early reading by grade 2.",
    kind: "Research",
  },
  {
    id: "kormos",
    org: "Kormos (2017)",
    title: "Specific learning difficulties and learning another language",
    url: "https://doi.org/10.1017/S026719051700006X",
    description:
      "An open-access review of how learning difficulties affect learning additional languages, and how to identify them in multilingual settings.",
    kind: "Research",
  },
  {
    id: "richards-tutor",
    org: "Richards-Tutor et al. (2016)",
    title: "Reading interventions for English learners at risk",
    url: "https://exceptionalchildren.org/journal/effectiveness-reading-interventions-english-learners",
    description:
      "A review of 12 trials with English learners at risk of or with learning disabilities: explicit teaching of early reading skills worked well in K–1.",
    kind: "Research",
  },
  {
    id: "oconnor",
    org: "O’Connor et al. (2019)",
    title: "A daily academic vocabulary routine",
    url: "https://escholarship.org/uc/item/1dk0q4j3",
    description:
      "About 15 minutes a day of interactive vocabulary teaching for grade 6 students with learning disabilities, more than half of them English learners. Effects were similar for both groups.",
    kind: "Research",
  },
  {
    id: "restrepo",
    org: "Restrepo, Morgan & Thompson (2013)",
    title: "Bilingual vocabulary teaching for children with language impairment",
    url: "https://doi.org/10.1044/1092-4388(2012/11-0173)",
    description:
      "A trial with 202 preschool dual-language learners: bilingual teaching grew both languages; English-only teaching grew English only.",
    kind: "Research",
  },
  {
    id: "cioe-pena",
    org: "Cioè-Peña (2021)",
    title: "TrUDL: translanguaging and Universal Design for Learning together",
    url: "https://doi.org/10.1002/tesq.3074",
    description:
      "Argues for planning that brings learners’ full language repertoire and UDL together, instead of treating language and disability needs separately.",
    kind: "Guidance",
  },
  {
    id: "padia",
    org: "Padía, Cioè-Peña & Phuong (2024)",
    title: "Putting TrUDL into practice",
    url: "https://doi.org/10.1080/00405841.2024.2355843",
    description:
      "Practical tools for planning lessons that support multilingual learners labelled as disabled through translanguaging and culturally responsive UDL.",
    kind: "Guidance",
  },
  {
    id: "howard-parents",
    org: "Howard, Gibson & Katsos (2021)",
    title: "Parents’ decisions about bilingualism and autism",
    url: "https://doi.org/10.1007/s10803-020-04528-x",
    description:
      "Interviews with 16 family members in England and Wales: some were told at diagnosis to use one language; many got no advice at all.",
    kind: "Research",
  },
  {
    id: "sharma",
    org: "Sharma, Katsos & Gibson (2022)",
    title: "Bilingualism, English language skill and attention-related behaviour",
    url: "https://doi.org/10.1017/S0142716422000108",
    description:
      "Parent reports for 394 UK primary children: English structural language skill was the main predictor of ADHD-related behaviour ratings.",
    kind: "Research",
  },
  {
    id: "smira",
    org: "SMIRA (Selective Mutism Information & Research Association)",
    title: "Selective mutism information and guidance",
    url: "https://www.selectivemutism.org.uk/",
    description:
      "Guidance for schools and families on reducing pressure to speak and making it easier to take part.",
    kind: "Guidance",
    reviewStatus: "draft",
  },
  {
    id: "toppelberg-2005",
    org: "Toppelberg, Tabors, Coggins, Lum & Burger (2005)",
    title: "Differential diagnosis of selective mutism in bilingual children",
    url: "https://doi.org/10.1097/01.chi.0000157549.87078.f8",
    description:
      "Journal of the American Academy of Child & Adolescent Psychiatry, 44(6), 592–595. The authors discuss how specialists distinguish selective mutism from a quiet period in a new language.",
    kind: "Research",
    reviewStatus: "draft",
  },
  {
    id: "johnson-wintgens-2016",
    org: "Johnson & Wintgens (2016)",
    title: "The Selective Mutism Resource Manual, 2nd ed.",
    description:
      "Speechmark/Routledge. A practical handbook on recognising and supporting selective mutism at home and at school.",
    kind: "Guidance",
    reviewStatus: "draft",
  },
  {
    id: "mlrc",
    org: "MLRC (2025)",
    title: "Featured partner: International School of Beijing",
    url: "https://mlrc.wisc.edu/featured-partner-international-school-of-beijing/",
    description:
      "EAL, learning support and speech-language staff trialled a shared support plan. An example, with no results reported.",
    kind: "Research",
  },
];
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
    title: "Ask about reading and stories at home",
    say: "Does your child read, write or listen to stories in another language? What feels easy for them, and what feels harder?",
    avoid: "Assuming a difficulty in English means the same difficulty in every language.",
  },
  {
    title: "Ask what helps at home",
    say: "What helps your child settle, focus or feel calm at home? Is there anything we could try at school too?",
    avoid: "Assuming that what works at school will work at home, or the other way round.",
  },
  {
    title: "Describe a moment, invite a perspective",
    say: "During __, we noticed __. We tried __, and this is what changed. Does this sound familiar, or is it different at home?",
    avoid: "Turning one classroom observation into a label or a conclusion.",
  },
  {
    title: "Make room for questions and worries",
    say: "Is there anything about school that worries you or your child? What would you like us to understand better?",
    avoid: "Filling the meeting with school updates and leaving no time for the family.",
  },
  {
    title: "Ask about earlier support",
    say: "Every child learns in their own way. Has your child had any extra help before, for example with learning, speech, language or attention, at school or outside school? Was anything helpful that we could continue?",
    avoid: "Asking for a diagnosis or suggesting one. Let the family use their own words.",
  },
  {
    title: "Invite anything they have wondered about",
    say: "Sometimes families notice things about how their child learns, at home or at an earlier school. Is there anything you have wondered about, or would like us to keep an eye on? Please share only what feels comfortable.",
    avoid: "Pressing for details, or expecting school terms. A family may need time, or may prefer to talk with someone they know.",
  },
  {
    title: "Agree one small next step",
    say: "We would like to try __ and review it together on __. What would be useful for us to know? What questions would you like us to discuss?",
    avoid: "Asking the family to stop using their home language.",
  },
  {
    title: "Agree how to stay in touch",
    say: "How would you like us to stay in touch, and in which language? Would an interpreter be helpful next time?",
    avoid: "Asking the child to interpret for the family.",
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
