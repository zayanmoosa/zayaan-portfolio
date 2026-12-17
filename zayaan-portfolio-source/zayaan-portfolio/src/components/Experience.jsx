import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Eye } from 'lucide-react';
import { experience as x } from '../data/cv';
import { Viewer } from './Certificates';
import { Container, Reveal, SectionHeading } from './ui';

const bandColors = ['bg-volt', 'bg-volt/55', 'bg-mute/45'];

function Evaluation({ ev }) {
  return (
    <div className="rounded-2xl border border-line bg-card p-6 md:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h4 className="text-lg font-bold">Supervisor evaluation</h4>
        <p className="meta text-sm text-mute">Rated by the Managing Director on {ev.total} criteria</p>
      </div>
      <div className="mt-5 flex h-4 w-full overflow-hidden rounded-full bg-ink" role="img"
        aria-label={ev.bands.map((b) => `${b.key}: ${b.count} of ${ev.total}`).join(', ')}>
        {ev.bands.map((b, i) => (
          <motion.div
            key={b.key}
            className={`${bandColors[i]} h-full ${i ? 'border-l-2 border-card' : ''}`}
            initial={{ width: 0 }}
            whileInView={{ width: `${(b.count / ev.total) * 100}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {ev.bands.map((b, i) => (
          <li key={b.key} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${bandColors[i]}`} aria-hidden="true" />
            <span className="font-semibold">{b.count}</span>
            <span className="text-mute">{b.key}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-volt">Outstanding</p>
          <p className="mt-2 leading-relaxed">{ev.outstanding.join(', ')}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-mute">Exceeded expectations</p>
          <p className="mt-2 leading-relaxed text-paper/85">{ev.exceeded.join(', ')}</p>
        </div>
      </div>
    </div>
  );
}

function CertificateCard({ cert, onView }) {
  return (
    <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-card">
      <button
        type="button"
        onClick={onView}
        className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-line bg-ink"
        aria-label={`View ${cert.name}`}
      >
        <img src={cert.thumb} alt="" loading="lazy" decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/55 group-hover:opacity-100 group-focus-visible:bg-ink/55 group-focus-visible:opacity-100">
          <span className="inline-flex items-center gap-2 rounded-full bg-volt px-4 py-2 text-sm font-bold text-ink">
            <Eye className="h-4 w-4" aria-hidden="true" /> View certificate
          </span>
        </span>
      </button>
      <div className="flex flex-wrap items-center justify-between gap-3 p-4">
        <div>
          <p className="text-sm font-bold">{cert.name}</p>
          <p className="text-xs text-mute">Signed by the Managing Director</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onView}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm font-semibold transition-colors hover:border-volt hover:text-volt">
            <Eye className="h-3.5 w-3.5" aria-hidden="true" /> View
          </button>
          <a href={cert.file} download={cert.downloadName} aria-label={`Download ${cert.name}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm font-semibold transition-colors hover:border-volt hover:text-volt">
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  const [viewing, setViewing] = useState(false);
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
              {x.certificate && <CertificateCard cert={x.certificate} onView={() => setViewing(true)} />}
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

            {x.evaluation && (
              <Reveal className="mt-14">
                <Evaluation ev={x.evaluation} />
              </Reveal>
            )}
          </div>
        </div>
      </Container>
      <AnimatePresence>{viewing && <Viewer cert={x.certificate} onClose={() => setViewing(false)} />}</AnimatePresence>
    </section>
  );
}
