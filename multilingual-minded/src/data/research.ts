import type { Evidence } from "./types";
export interface Finding {
  title: string;
  text: string;
  label: Evidence;
  qualifier?: string;
  links: { title: string; url: string }[];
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
    text: "",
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
