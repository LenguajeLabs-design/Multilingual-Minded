import { FINDINGS, GUIDANCE_LINKS, MISSING_VOICES } from "../data/research";
import { EvidenceChip, EvidenceGuide } from "./Evidence";
export function About() {
  return (
    <section className="workspace container">
      <div className="page-intro about-intro">
        <h1>
          Many languages.
          <br />
          Different minds.
          <br />
          Learning together.
        </h1>
        <p>Where EAL and learning support meet.</p>
      </div>
      <article className="reading-column">
        <h2>About Multilingual Minded</h2>
        <p>
          Multilingual Minded began with a question from nearly 20 years of
          classroom experience: how can EAL and learning support teachers learn
          more from each other?
        </p>
        <p>
          Created by Federico Orozco, this resource offers practical starting
          points, space for reflection, family knowledge and professional
          judgment.
        </p>
        <p>
          Every classroom example is fictional. Collect no identifiers. Use the
          learner’s preferred identity-first or person-first language when
          known.
        </p>
        <p>
          EAL, SEND and US special education are service categories, not
          synonyms for neurodivergence or diagnosis.
        </p>
      </article>
      <EvidenceGuide />
      <h2>What the research says</h2>
      <div className="research-list">
        {FINDINGS.map((f) => (
          <article className="research-finding" key={f.title}>
            <EvidenceChip label={f.label} />
            {f.qualifier && <span className="small-note">{f.qualifier}</span>}
            <p>
              <strong>{f.title}</strong> {f.text}
            </p>
            <div className="research-links">
              {f.links.map((l) => (
                <a
                  key={l.url}
                  className="text-link"
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.title}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
      <aside className="missing-voices">
        <h2>Missing voices</h2>
        <p>{MISSING_VOICES}</p>
      </aside>
      <section className="guidance-list">
        <h2>Professional guidance</h2>
        <EvidenceChip label="Guidance" />
        {GUIDANCE_LINKS.map((l) => (
          <a
            className="text-link"
            key={l.url}
            href={l.url}
            target="_blank"
            rel="noreferrer"
          >
            {l.title}
          </a>
        ))}
      </section>
    </section>
  );
}
