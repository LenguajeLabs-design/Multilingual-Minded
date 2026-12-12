import { useState } from "react";
import { Copy } from "lucide-react";
import { FAMILY_TRANSLATIONS } from "../data/familyTranslations";
import { Button } from "./ui/button";
export function Families({ copy }: { copy: (s: string) => void }) {
  const [language, setLanguage] =
    useState<keyof typeof FAMILY_TRANSLATIONS>("en");
  return (
    <section className="workspace container">
      <div className="page-intro">
        <h1>Prepare a family conversation</h1>
        <p>
          Begin with strengths. Describe a moment and invite another
          perspective.
        </p>
      </div>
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
      <div className="content-grid" lang={language} aria-live="polite">
        {FAMILY_TRANSLATIONS[language].map((f) => (
          <article className="plain-card" key={f.title}>
            <h2>{f.title}</h2>
            <blockquote>{f.say}</blockquote>
            <p className="small-note">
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
