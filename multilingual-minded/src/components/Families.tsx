import { useState } from "react";
import {
  Ban,
  Copy,
  Ear,
  Handshake,
  House,
  MessageCircleQuestion,
  Quote,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { IconBadge, PageHero } from "./Visuals";
import { FAMILY_TRANSLATIONS } from "../data/familyTranslations";
import { Button } from "./ui/button";
type Stage = "open" | "explore" | "listen" | "agree";
// Index matches the order of starters in every language.
const STAGE_OF: Stage[] = [
  "open",
  "explore",
  "explore",
  "explore",
  "explore",
  "listen",
  "listen",
  "listen",
  "agree",
  "agree",
];
const STAGES: Record<
  Stage,
  { icon: LucideIcon; label: Record<string, string>; hint: string }
> = {
  open: {
    icon: Sun,
    label: { en: "Open", "zh-Hans": "开场", ko: "시작" },
    hint: "Begin with strengths.",
  },
  explore: {
    icon: MessageCircleQuestion,
    label: { en: "Explore", "zh-Hans": "了解", ko: "알아보기" },
    hint: "Ask about languages, home and a moment you noticed.",
  },
  listen: {
    icon: Ear,
    label: { en: "Listen", "zh-Hans": "倾听", ko: "듣기" },
    hint: "Leave room for their questions.",
  },
  agree: {
    icon: Handshake,
    label: { en: "Agree", "zh-Hans": "商定", ko: "정하기" },
    hint: "One small next step and how to stay in touch.",
  },
};
export function Families({ copy }: { copy: (s: string) => void }) {
  const [language, setLanguage] =
    useState<keyof typeof FAMILY_TRANSLATIONS>("en");
  return (
    <section className="workspace container">
      <PageHero
        icon={House}
        tone="eal"
        title="Prepare a family conversation"
        desc="Begin with strengths. Describe a moment and invite another perspective."
      />
      <p>
        Ask which language and interpretation support the family prefers. Ask
        the learner directly in their preferred mode too; either may decline
        sensitive questions.
      </p>
      <div
        className="language-switch"
        role="group"
        aria-label="Conversation language"
      >
        {(["en", "zh-Hans", "ko"] as const).map((v, i) => (
          <button
            key={v}
            lang={v}
            aria-pressed={language === v}
            onClick={() => setLanguage(v)}
          >
            {["English", "简体中文", "한국어"][i]}
          </button>
        ))}
      </div>
      <ol className="stage-strip" aria-label="A conversation in four parts">
        {(Object.keys(STAGES) as Stage[]).map((k, i) => {
          const st = STAGES[k];
          return (
            <li key={k}>
              <IconBadge icon={st.icon} tone="eal" size={18} />
              <span>
                <strong>
                  {i + 1}. {st.label.en}
                </strong>
                <span>{st.hint}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="content-grid" lang={language} aria-live="polite">
        {FAMILY_TRANSLATIONS[language].map((f, i) => (
          <article className="plain-card family-card" key={f.title}>
            <div className="family-card-top">
              <IconBadge icon={Quote} tone="eal" />
              <span className={`stage-chip stage-${STAGE_OF[i] || "explore"}`}>
                {STAGES[STAGE_OF[i] || "explore"].label[language]}
              </span>
            </div>
            <h2>{f.title}</h2>
            <blockquote>{f.say}</blockquote>
            <p className="small-note avoid-note">
              <Ban size={15} aria-hidden="true" />
              {language === "en"
                ? "Avoid"
                : language === "ko"
                  ? "피할 표현"
                  : "避免"}
              : {f.avoid}
            </p>
            <Button variant="outline" onClick={() => copy(f.say)}>
              <Copy size={17} />
              {language === "en"
                ? "Copy conversation starter"
                : language === "ko"
                  ? "대화 문구 복사"
                  : "复制对话提示"}
            </Button>
          </article>
        ))}
      </div>
    </section>
  );
}
