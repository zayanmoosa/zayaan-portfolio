import { about } from '../data/cv';
import { Container, Reveal, SectionHeading } from './ui';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <Container>
        <SectionHeading index="01" title="About" />
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-7">
            <p className="max-w-[22ch] text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] font-semibold tracking-[-0.02em] [font-stretch:105%]">
              A business analytics student who starts with the numbers and finishes with{' '}
              <span className="text-volt">a plan.</span>
            </p>
            <div className="mt-10 max-w-[60ch] space-y-5 text-base leading-relaxed text-mute md:text-lg">
              {about.body.map((para) => (
                <p key={para.slice(0, 20)}>{para}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-5">
            <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-ink-2">
              {about.stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex min-h-44 flex-col justify-between p-5 md:min-h-52 md:p-7 ${i % 2 === 0 ? 'border-r border-line' : ''} ${
                    i < 2 ? 'border-b border-line' : ''
                  }`}
                >
                  <dt className="order-2 mt-4 text-sm leading-snug text-mute">{s.label}</dt>
                  <dd className="display order-1 text-[clamp(2.75rem,5vw,4.5rem)] text-volt">{s.value}</dd>
                </div>
              ))}
            </dl>
            <p className="meta mt-4 text-sm text-mute">All figures from my CV.</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
