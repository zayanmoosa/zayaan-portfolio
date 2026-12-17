import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Download, FileText, Mail, Minus } from 'lucide-react';
import { projects, person, CV_FILE } from '../data/cv';
import { Container, Reveal, SectionHeading } from './ui';

function VolumeChart({ chart }) {
  const max = chart.max ?? Math.max(...chart.bars.map((b) => b.value));
  return (
    <figure className="w-full">
      <figcaption className="meta text-sm text-mute">{chart.caption}</figcaption>
      <div className="mt-6 space-y-5">
        {chart.bars.map((b, i) => (
          <div key={b.label}>
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold">{b.label}</span>
              <span className={`text-2xl font-black [font-stretch:110%] ${i === 0 ? 'text-volt' : 'text-paper'}`}>
                {chart.format ? chart.format(b.value) : b.value.toLocaleString('en-IN')}
              </span>
            </div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-ink">
              <motion.div
                className={`h-full rounded-full ${i === 0 ? 'bg-volt' : 'bg-mute/60'}`}
                initial={{ width: 0 }}
                whileInView={{ width: `${(b.value / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm leading-relaxed text-mute">
        {chart.note}
      </p>
    </figure>
  );
}

function ResearchPanel({ fig, methods, period }) {
  return (
    <div>
      <div className="flex items-end gap-4">
        <p className="display text-[clamp(4rem,8vw,6.5rem)] text-volt">{fig.value}</p>
        <p className="pb-2 text-sm leading-snug text-mute">{fig.label}</p>
      </div>
      <p className="meta mt-8 text-sm text-mute">Methodology · {period}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {methods.map((m) => (
          <li key={m} className="rounded-full border border-line bg-ink px-3.5 py-1.5 text-sm">
            {m}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ p, flip }) {
  const [open, setOpen] = useState(false);
  const panelId = `project-${p.number}-details`;

  return (
    <Reveal as="article" className="relative overflow-hidden rounded-3xl border border-line bg-card">
      <div className={`grid lg:grid-cols-12 ${flip ? 'lg:[direction:rtl]' : ''}`}>
        <div className="p-6 sm:p-10 lg:col-span-7 lg:p-14 [direction:ltr]">
          <div className="flex items-center gap-4">
            <span className="rounded-md bg-volt px-2.5 py-1 text-xs font-black text-ink [font-stretch:110%]">
              Project {p.number}
            </span>
            <span className="meta text-sm text-mute">{p.kind}</span>
          </div>

          <h3 className="mt-6 text-[clamp(1.9rem,4vw,3.25rem)] leading-[0.98] font-extrabold uppercase tracking-[-0.02em] [font-stretch:112%]">
            {p.title}
          </h3>
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-mute md:text-lg">{p.description}</p>

          <div className="mt-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-volt">Key findings</h4>
            <ul className="mt-4 space-y-3">
              {p.findings.map((f) => (
                <li key={f.slice(0, 20)} className="flex gap-4 leading-relaxed">
                  <span aria-hidden="true" className="mt-[0.7em] h-[2px] w-4 shrink-0 bg-volt" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-mute">Tools</span>
              {p.tools.map((t) => (
                <span key={t} className="rounded-full border border-line px-3 py-1 text-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-volt px-6 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-ink transition-colors hover:bg-paper [font-stretch:105%]"
          >
            {open ? 'Hide project' : 'View project'}
            {open ? (
              <Minus className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            ) : (
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={2.5}
                aria-hidden="true"
              />
            )}
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                key="details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-8 border-t border-line pt-8">
                  <h4 className="text-xs font-bold uppercase tracking-[0.14em] text-volt">What the project covered</h4>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {p.scope.map((s) => (
                      <li key={s} className="rounded-xl border border-line bg-ink-2 px-4 py-3 text-sm leading-snug">
                        {s}
                      </li>
                    ))}
                  </ul>
                  {p.report ? (
                    <div className="mt-8 rounded-2xl border border-line bg-ink-2 p-5 sm:p-6">
                      <div className="flex items-start gap-3">
                        <FileText className="mt-0.5 h-5 w-5 shrink-0 text-volt" aria-hidden="true" />
                        <div>
                          <h4 className="font-bold leading-snug">{p.report.title}</h4>
                          <p className="mt-1 text-sm text-mute">{p.report.context}</p>
                        </div>
                      </div>
                      <ol className="mt-5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                        {p.report.chapters.map((ch, i) => (
                          <li key={ch} className="flex gap-3">
                            <span className="meta w-5 shrink-0 text-volt">{i + 1}</span>
                            <span>{ch}</span>
                          </li>
                        ))}
                      </ol>
                      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-5">
                        <a
                          href={`mailto:${person.email}?subject=${encodeURIComponent('Request: MNFS internship report')}`}
                          className="inline-flex items-center gap-2 rounded-full border border-volt px-4 py-2 text-sm font-bold text-volt transition-colors hover:bg-volt hover:text-ink"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" /> Request the full report
                        </a>
                        <p className="max-w-[44ch] text-xs leading-relaxed text-mute">{p.report.note}</p>
                      </div>
                    </div>
                  ) : (
                    <a
                      href={CV_FILE}
                      download="Zayaan_Moosa_KT_CV.pdf"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-volt underline-offset-4 hover:underline"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" /> Download my CV for the full summary
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Visual column */}
        <div className="relative flex flex-col justify-between gap-10 border-t border-line bg-ink-2 p-6 sm:p-10 lg:col-span-5 lg:border-t-0 lg:p-14 [direction:ltr] lg:border-l">
          <span
            aria-hidden="true"
            className="display outline-num pointer-events-none select-none text-[clamp(5rem,11vw,9rem)] leading-none opacity-90"
          >
            {p.number}
          </span>
          {p.chart ? <VolumeChart chart={p.chart} /> : <ResearchPanel fig={p.bigFigure} methods={p.methods} period={p.period} />}
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 md:py-36">
      <Container>
        <SectionHeading index="03" title="Projects" aside="One deep-dive from my internship and two research projects from university." />
        <div className="space-y-8 md:space-y-12">
          {projects.map((p, i) => (
            <ProjectCard key={p.number} p={p} flip={i % 2 === 1} />
          ))}
        </div>
      </Container>
    </section>
  );
}
