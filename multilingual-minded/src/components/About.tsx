import { HeartHandshake } from "lucide-react";
import { PageHero } from "./Visuals";
export function About() {
  return (
    <section className="workspace container">
      <PageHero
        icon={HeartHandshake}
        title="About Multilingual Minded"
        desc="Many languages. Different minds. Learning together. Where EAL and learning support meet."
      />
      <article className="reading-column">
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
      <article className="reading-column">
        <h2>Where the ideas come from</h2>
        <p>
          Each strategy shows its sources and how strong the evidence is. The
          research summary, evidence labels and full reference list are on one
          page.
        </p>
        <p>
          <a className="text-link" href="#/evidence">
            Read How we know
          </a>
        </p>
        <p>
          <a className="text-link" href="#/library">
            Explore the Library
          </a>
        </p>
      </article>
    </section>
  );
}
