import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { person, CV_FILE } from '../data/cv';
import { Button, Container } from './ui';

const ease = [0.16, 1, 0.3, 1];

// The headline is split around the portrait on large screens:
// "Turning data into insights." on the left, "Creating ideas into impact." on the right.
const halves = [
  { side: 'left', parts: [{ t: 'Turning' }, { t: 'data into' }, { t: 'insights.', hi: true }] },
  { side: 'right', parts: [{ t: 'Creating' }, { t: 'ideas into' }, { t: 'impact.', hi: true }] },
];

function HeadlineHalf({ half, delay, className = '' }) {
  const reduce = useReducedMotion();
  return (
    <motion.p
      aria-hidden="true"
      initial={reduce ? { opacity: 0 } : { opacity: 0, x: half.side === 'left' ? -28 : 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, delay, ease }}
      className={`hero-type ${className}`}
    >
      {half.parts.map((p, i) => (
        <span key={i} className={`lg:block ${p.hi ? 'text-volt' : ''}`}>
          {p.t}
          {i < half.parts.length - 1 && ' '}
        </span>
      ))}
    </motion.p>
  );
}

function Portrait() {
  const reduce = useReducedMotion();
  return (
    <motion.figure
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.15, ease }}
      className="mx-auto w-full max-w-[540px] rounded-[28px] border border-line bg-ink-2 p-3 sm:p-5"
    >
      <picture>
        <source srcSet="./images/zayaan-portrait.webp" type="image/webp" />
        <img
          src="./images/zayaan-portrait.png"
          alt="Portrait of Zayaan Moosa K.T."
          width="1292"
          height="1218"
          fetchPriority="high"
          decoding="async"
          className="block aspect-[1292/1218] h-auto w-full object-contain"
          onError={(e) => {
            // If the WebP copy ever fails to load, fall back to the original PNG.
            const img = e.currentTarget;
            if (!img.dataset.fallback) {
              img.dataset.fallback = '1';
              img.parentElement.querySelector('source')?.remove();
              img.src = './images/zayaan-portrait.png';
            }
          }}
        />
      </picture>
    </motion.figure>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative flex flex-col pt-24 pb-8 md:pt-28 lg:min-h-[100svh]">
      <h1 className="sr-only">
        {person.name}, {person.title}. Turning data into insights. Creating ideas into impact.
      </h1>
      <Container className="flex flex-1 flex-col">
        {/* Top row: availability, name and title, location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="grid gap-5 md:justify-items-center md:text-center lg:grid-cols-3 lg:items-center lg:justify-items-stretch lg:text-left"
        >
          <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-ink-2 py-1.5 pr-4 pl-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-volt opacity-70 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-volt" />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-paper">Available for opportunities</span>
          </div>
          <p className="flex flex-col gap-1 md:items-center lg:text-center" aria-hidden="true">
            <span className="text-lg font-extrabold whitespace-nowrap uppercase tracking-[0.02em] [font-stretch:118%] md:text-2xl lg:text-xl xl:text-2xl">
              {person.name}
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-volt md:text-sm">{person.title}</span>
          </p>
          <p className="meta text-sm text-mute lg:text-right">{person.location}</p>
        </motion.div>

        {/* Centrepiece: headline halves flank the portrait on large screens */}
        <div className="mt-8 grid items-center gap-8 md:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,clamp(340px,36vw,540px))_minmax(0,1fr)] lg:gap-8">
          <div className="lg:order-2">
            <Portrait />
          </div>
          <div className="lg:contents">
            <HeadlineHalf half={halves[0]} delay={0.35} className="md:text-center lg:order-1 lg:text-right" />
            <HeadlineHalf half={halves[1]} delay={0.45} className="md:text-center lg:order-3 lg:text-left" />
          </div>
        </div>

        {/* Intro and actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
          className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-12 md:items-end md:pt-7 lg:mt-auto"
        >
          <p className="max-w-[46ch] text-base leading-relaxed text-mute md:col-span-6 md:text-lg">{person.intro}</p>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <Button href="#projects" icon={ArrowUpRight}>
              View my work
            </Button>
            <Button variant="secondary" href={CV_FILE} download="Zayaan_Moosa_KT_CV.pdf" icon={Download}>
              Download CV
            </Button>
          </div>
          <a href="#about" className="group flex w-fit items-center gap-3 md:col-span-1 md:w-auto md:justify-end" aria-label="Scroll to About">
            <span className="relative block h-14 w-[2px] overflow-hidden rounded-full bg-line">
              <span className="absolute inset-x-0 top-0 h-5 rounded-full bg-volt motion-safe:animate-[scrollcue_1.8s_ease-in-out_infinite]" />
            </span>
            <ArrowDown className="h-4 w-4 text-mute transition-colors group-hover:text-volt" aria-hidden="true" />
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
