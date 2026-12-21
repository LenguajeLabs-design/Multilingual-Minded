import type { Evidence, ReviewStatus } from "./types";
export interface Finding {
  title: string;
  text: string;
  label: Evidence;
  qualifier?: string;
  links: { title: string; url: string }[];
  reviewStatus?: ReviewStatus;
}
export const FINDINGS: Finding[] = [
  {
    title: "Keep family languages available.",
    text: "A systematic review of 22 studies found no indication that multilingual exposure harms autistic children’s language and communication. Most studies excluded children with intellectual disability or complex communication needs. This argues against imposing English-only routines; it is not a prescription for how much of each language to use.",
    label: "Direct",
    links: [
      {
        title: "Gilhuber, Raulston & Galley 2023",
        url: "https://doi.org/10.1177/13623613221147780",
      },
    ],
  },
  {
    title: "Quiet in a new language is not the same as selective mutism.",
    text: "Studies cited by Toppelberg and colleagues reported selective mutism several times more often in children from immigrant, language-minority families. During a silent period, children may still talk in their home language. With selective mutism, silence can affect every language in certain settings. Getting this wrong can lead to too much or too little support.",
    label: "Indirect",
    links: [
      {
        title: "Toppelberg et al. 2005",
        url: "https://doi.org/10.1097/01.chi.0000157549.87078.f8",
      },
    ],
    reviewStatus: "draft",
  },
  {
    title: "Test scores can mislead even in the home language",
    text: "if the comparison group is wrong. Look across languages and domains.",
    label: "Direct",
    links: [
      {
        title: "Peña et al. 2020",
        url: "https://doi.org/10.1080/15434303.2020.1827258",
      },
      {
        title: "Barragan et al. 2018",
        url: "https://doi.org/10.1044/2017_LSHSS-17-0013",
      },
    ],
  },
  {
    title:
      "Response to classroom support helps planning but cannot diagnose or rule out disability.",
    text: "Hunt and colleagues reviewed a specialist approach to assessing language difficulties in multilingual children. It involves checking a skill, teaching it, and checking it again.",
    label: "Direct",
    qualifier: "Specialist assessment",
    links: [
      {
        title: "Hunt et al. 2022",
        url: "https://doi.org/10.1044/2021_LSHSS-21-00094",
      },
    ],
  },
  {
    title: "Multilingual children may be under-recognised for ADHD.",
    text: "In a Norwegian cohort of more than 70,000 children, parents rated multilingual children as having more attention difficulties, but those children were no more likely to be diagnosed. Girls whose mothers spoke another language were diagnosed later.",
    label: "Direct",
    qualifier: "One country",
    links: [
      {
        title: "Köder et al. 2026",
        url: "https://doi.org/10.1177/10870547261478017",
      },
    ],
  },
  {
    title:
      "Vocabulary teaching has the clearest support for bilingual learners with DLD.",
    text: "Teaching in the home language or bilingually also showed effects in English.",
    label: "Direct",
    links: [
      {
        title: "Nair et al. 2023",
        url: "https://doi.org/10.1111/1460-6984.12803",
      },
    ],
  },
  {
    title: "Special dyslexia fonts don’t improve reading.",
    text: "Let learners choose a familiar, comfortable font.",
    label: "Indirect",
    links: [
      {
        title: "Kuster et al. 2018",
        url: "https://doi.org/10.1007/s11881-017-0154-6",
      },
    ],
  },
  {
    title: "Teach vocabulary intensively and integrate language with content.",
    text: "",
    label: "Indirect",
    qualifier: "K–8 English learners",
    links: [
      {
        title: "WWC practice guide 2014",
        url: "https://ies.ed.gov/ncee/wwc/PracticeGuide/19",
      },
    ],
  },
  {
    title: "Co-teaching shows small average gains",
    text: "in general school populations. No single EAL–learning support staffing model is shown to be best.",
    label: "Indirect",
    links: [
      {
        title: "Vembye, Weiss & Bhat 2024",
        url: "https://doi.org/10.3102/00346543231186588",
      },
    ],
  },
  {
    title: "Visual warnings alone aren’t proven to ease transitions.",
    text: "A 2026 meta-analysis found no significant overall effect across transition interventions. Treat warnings and timers as options to test with the learner.",
    label: "Indirect",
    links: [
      {
        title: "Kim et al. 2026",
        url: "https://doi.org/10.1177/01454455261421144",
      },
    ],
  },
  {
    title: "Learners’ own accounts matter.",
    text: "Interviews show that access means joining familiar conversations, feeling included and talking with relatives, not just test scores.",
    label: "Direct",
    qualifier: "Qualitative",
    links: [
      {
        title: "Howard, Katsos & Gibson 2019",
        url: "https://doi.org/10.1016/j.ridd.2019.01.008",
      },
    ],
  },
  {
    title: "Language learners can be spotted late, or missed.",
    text: "One US study found language-minority children under-identified in kindergarten and grade 1, then over-identified by grade 3. Another found them less likely to be identified at all. A third found over-representation only among current English learners in secondary school. The patterns differ, but all three show that language status shapes who gets support, so it can’t stand in for need.",
    label: "Direct",
    qualifier: "US data",
    links: [
      { title: "Samson & Lesaux 2009", url: "https://doi.org/10.1177/0022219408326221" },
      { title: "Morgan et al. 2015", url: "https://doi.org/10.3102/0013189X15591157" },
      { title: "Umansky, Thompson & Díaz 2017", url: "https://doi.org/10.1177/0014402917707470" },
    ],
  },
  {
    title: "Don’t wait for English before teaching early reading.",
    text: "With early screening and support, children learning English matched or passed their English-speaking peers on early reading by grade 2. A review of trials found explicit teaching of sounds and letters worked well for English learners at risk in kindergarten and grade 1.",
    label: "Direct",
    qualifier: "Grades K–2",
    links: [
      { title: "Lesaux & Siegel 2003", url: "https://doi.org/10.1037/0012-1649.39.6.1005" },
      { title: "Richards-Tutor et al. 2016", url: "https://exceptionalchildren.org/journal/effectiveness-reading-interventions-english-learners" },
    ],
  },
  {
    title: "A short daily vocabulary routine helped English learners with learning disabilities.",
    text: "About 15 minutes a day of interactive word teaching helped grade 6 students with learning disabilities learn and keep academic words. Results were similar for English learners and native English speakers.",
    label: "Direct",
    qualifier: "Grade 6",
    links: [{ title: "O’Connor et al. 2019", url: "https://escholarship.org/uc/item/1dk0q4j3" }],
  },
  {
    title: "Some families are still told to drop a language.",
    text: "In interviews, four families of autistic children were told at diagnosis to use only one language, and seven got no advice. The authors call for training so practitioners, teachers included, stop giving one-language-only advice.",
    label: "Direct",
    qualifier: "Qualitative",
    links: [{ title: "Howard, Gibson & Katsos 2021", url: "https://doi.org/10.1007/s10803-020-04528-x" }],
  },
  {
    title: "Check English language skill before reading behaviour as attention.",
    text: "In parent reports for 394 UK primary children, stronger English language skill went with lower ADHD-related behaviour ratings. It is one study and does not show cause, but it is a reason to check the language load first.",
    label: "Indirect",
    qualifier: "Parent reports",
    links: [{ title: "Sharma, Katsos & Gibson 2022", url: "https://doi.org/10.1017/S0142716422000108" }],
  },
  {
    title: "Plan for language and access together, not separately.",
    text: "TrUDL joins translanguaging (using all a learner’s languages) with Universal Design for Learning, so lessons are planned for both from the start.",
    label: "Guidance",
    qualifier: "Not trial-tested",
    links: [
      { title: "Cioè-Peña 2021", url: "https://doi.org/10.1002/tesq.3074" },
      { title: "Padía, Cioè-Peña & Phuong 2024", url: "https://doi.org/10.1080/00405841.2024.2355843" },
    ],
  },
  {
    title: "A model of shared planning.",
    text: "At the International School of Beijing, EAL, learning support and speech-language staff trialled a collaborative support plan through MLRC action research.",
    label: "Illustrative",
    qualifier: "No results reported",
    links: [
      {
        title: "MLRC",
        url: "https://mlrc.wisc.edu/featured-partner-international-school-of-beijing/",
      },
    ],
  },
];
export const MISSING_VOICES =
  "Research rarely includes multilingual AAC users, nonspeaking learners, learners with intellectual disability, learners using less-studied languages and scripts, or students with interrupted schooling.";
export const GUIDANCE_LINKS = [
  {
    title: "Bell Foundation EAL and SEND framework",
    url: "https://www.bell-foundation.org.uk/app/uploads/2024/02/The-Bell-Foundation_EAL-SEND.pdf",
  },
  { title: "WIDA", url: "https://wida.wisc.edu/teach/disabilities" },
  { title: "CAST UDL 3.0", url: "https://udlguidelines.cast.org/" },
  {
    title: "ASHA AAC",
    url: "https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/",
  },
  {
    title: "ASHA multilingual service delivery",
    url: "https://www.asha.org/practice-portal/professional-issues/multilingual-service-delivery/",
  },
];
