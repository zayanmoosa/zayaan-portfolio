import { Award, BadgeCheck } from 'lucide-react';
import { education, certifications } from '../data/cv';
import { Container, Reveal, SectionHeading } from './ui';

export default function Education() {
  return (
    <section id="education" className="py-24 md:py-36">
      <Container>
        <SectionHeading index="05" title="Education" />

        <ol className="relative ml-1 border-l border-line md:ml-0">
          {education.map((e, i) => (
            <Reveal as="li" key={e.school} delay={i * 0.06} className="relative pb-12 pl-8 last:pb-0 md:pl-14">
              <span
                aria-hidden="true"
                className={`absolute top-2 -left-[7px] h-[13px] w-[13px] rounded-full border-2 ${
                  e.current ? 'border-volt bg-volt' : 'border-line bg-ink'
                }`}
              />
              <div className="grid gap-3 md:grid-cols-12 md:gap-8">
                <p className="meta text-base text-volt md:col-span-3">
                  {e.dates}
                  {e.current && <span className="ml-2 text-mute">· In progress</span>}
                </p>
                <div className="md:col-span-7">
                  <h3 className="text-2xl font-bold leading-tight [font-stretch:108%] md:text-3xl">{e.school}</h3>
                  <p className="mt-2 text-mute">{e.course}</p>
                </div>
                <p className="md:col-span-2 md:text-right">
                  <span className="inline-block rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold">
                    {e.result}
                  </span>
                </p>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* Certifications sit with education: same story, learning outside the classroom */}
        <div id="certifications" className="mt-28 md:mt-36">
          <Reveal className="mb-10 flex flex-col gap-4 border-t border-line pt-6 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="flex items-start gap-4 md:gap-6">
              <span className="meta mt-2 text-sm text-volt">05.1</span>
              <h2 className="display text-[clamp(1.6rem,6vw,4.5rem)]">Certifications</h2>
            </div>
            <p className="max-w-sm text-mute md:text-right">Seven certifications, programmes and job simulations, completed February – November 2026.</p>
          </Reveal>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c, i) => {
              const Icon = c.type === 'Course' ? BadgeCheck : Award;
              return (
                <Reveal
                  as="li"
                  key={c.name}
                  delay={(i % 3) * 0.06}
                  className="group flex min-h-52 flex-col justify-between rounded-2xl border border-line bg-card p-6 transition-colors duration-300 hover:border-volt/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold">
                      <Icon className="h-4 w-4 text-volt" aria-hidden="true" />
                      {c.issuer}
                    </span>
                    <span className="meta text-sm text-mute">{c.type}</span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-lg font-bold leading-snug">{c.name}</h3>
                    {c.detail && <p className="mt-1.5 text-sm text-mute">{c.detail}</p>}
                  </div>
                  <p className="meta mt-6 border-t border-line pt-4 text-sm text-volt">Completed {c.date}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
