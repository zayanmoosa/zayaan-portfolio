import { motion } from 'framer-motion';
import { experience as x } from '../data/cv';
import { Container, Reveal, SectionHeading } from './ui';

export default function Experience() {
  const rest = +(100 - x.anchor.share).toFixed(1);
  return (
    <section id="experience" className="bg-ink-2 py-24 md:py-36">
      <Container>
        <SectionHeading index="02" title="Experience" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Role card: sticks while the detail scrolls past on large screens */}
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="meta text-sm text-volt">{x.dates}</p>
              <h3 className="mt-4 text-3xl leading-[1.02] font-extrabold uppercase [font-stretch:112%] md:text-4xl">
                {x.role}
              </h3>
              <p className="mt-5 text-lg font-semibold">{x.company}</p>
              <p className="mt-1 text-mute">
                {x.place} · {x.programme}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-8">
            {/* Headline figures */}
            <Reveal>
              <dl className="grid grid-cols-[1.7fr_1fr_1fr] border-y border-line">
                {x.figures.map((f, i) => (
                  <div key={f.label} className={`py-7 pr-3 md:py-9 ${i > 0 ? 'border-l border-line pl-4 md:pl-8' : ''}`}>
                    <dd className="display text-[clamp(1.9rem,4.6vw,4.5rem)] text-volt">{f.value}</dd>
                    <dt className="mt-3 text-xs leading-snug text-mute md:text-sm">{f.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Market share bar, using only the share stated in the CV */}
            <Reveal className="mt-10">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold">
                  {x.anchor.market} identified as the anchor market
                </p>
                <p className="meta text-sm text-mute">Share of export volume</p>
              </div>
              <div className="mt-4 flex h-14 w-full overflow-hidden rounded-lg border border-line bg-ink md:h-16">
                <motion.div
                  className="flex h-full items-center bg-volt px-4 text-ink"
                  initial={{ width: '0%' }}
                  whileInView={{ width: `${x.anchor.share}%` }}
                  viewport={{ once: true, margin: '0px 0px -15% 0px' }}
                  transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="text-xl font-black whitespace-nowrap [font-stretch:110%] md:text-2xl">{x.anchor.share}%</span>
                </motion.div>
                <div className="flex flex-1 items-center justify-end px-4 text-sm text-mute">
                  <span className="whitespace-nowrap">Other 5 markets · {rest}%</span>
                </div>
              </div>
            </Reveal>

            {/* Responsibilities */}
            <Reveal className="mt-14">
              <h4 className="text-sm font-bold uppercase tracking-[0.12em] text-mute">What I did</h4>
              <ul className="mt-6 divide-y divide-line border-t border-line">
                {x.points.map((p) => (
                  <li key={p.slice(0, 24)} className="flex gap-5 py-5 text-base leading-relaxed md:text-[17px]">
                    <span aria-hidden="true" className="mt-[0.6em] h-2 w-2 shrink-0 rotate-45 bg-volt" />
                    <span className="text-paper/90">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
