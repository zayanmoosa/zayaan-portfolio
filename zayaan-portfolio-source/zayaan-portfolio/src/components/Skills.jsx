import { skills } from '../data/cv';
import { Container, Reveal, SectionHeading } from './ui';

export default function Skills() {
  return (
    <section id="skills" className="bg-ink-2 py-24 md:py-36">
      <Container>
        <SectionHeading index="04" title="Skills" aside="Grouped by the work I use them for." />
        <div className="grid overflow-hidden rounded-3xl border border-line md:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal
              key={g.group}
              delay={i * 0.08}
              className={`bg-card p-7 md:p-10 ${i > 0 ? 'border-t border-line md:border-t-0 md:border-l' : ''}`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-extrabold uppercase leading-tight [font-stretch:112%] md:text-2xl">{g.group}</h3>
                <span className="meta text-sm text-volt">{g.items.length}</span>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2.5">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-line bg-ink px-4 py-2 text-sm font-medium transition-colors duration-200 hover:border-volt hover:text-volt"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
