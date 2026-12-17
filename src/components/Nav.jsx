import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { nav, CV_FILE } from '../data/cv';

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const ids = nav.map((n) => n.id);

export default function Nav() {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-ink/92 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#home" className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-md bg-volt text-[13px] font-black text-ink [font-stretch:110%]"
          >
            ZM
          </span>
          <span className="sr-only text-sm font-bold whitespace-nowrap uppercase tracking-[0.06em] sm:not-sr-only [font-stretch:110%]">
            Zayaan Moosa
          </span>
          <span className="sr-only">, back to top</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative px-3 py-2 text-[12.5px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 hover:text-volt ${
                  active === item.id ? 'text-paper' : 'text-mute'
                }`}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-volt"
                    transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={CV_FILE}
            download="Zayaan_Moosa_KT_CV.pdf"
            className="hidden items-center gap-2 rounded-full border border-line px-4 py-2 text-[12px] font-bold uppercase tracking-[0.08em] transition-colors hover:border-volt hover:text-volt sm:inline-flex"
          >
            CV <Download className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.5} />
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-paper transition-colors hover:border-volt hover:text-volt lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100svh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden bg-ink lg:hidden"
          >
            <ul className="flex flex-col px-5 pt-6 sm:px-8">
              {nav.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + i * 0.04, duration: 0.4 }}
                  className="border-b border-line"
                >
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      // Close the menu first, then scroll once the page is scrollable again.
                      e.preventDefault();
                      setOpen(false);
                      requestAnimationFrame(() => {
                        document.body.style.overflow = '';
                        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        history.replaceState(null, '', `#${item.id}`);
                      });
                    }}
                    className={`flex items-baseline justify-between py-4 text-3xl font-extrabold uppercase [font-stretch:115%] ${
                      active === item.id ? 'text-volt' : 'text-paper'
                    }`}
                  >
                    {item.label}
                    <span className="meta text-sm text-mute">0{i + 1}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="px-5 pt-8 sm:px-8">
              <a
                href={CV_FILE}
                download="Zayaan_Moosa_KT_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-volt px-6 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-ink"
              >
                Download CV <Download className="h-4 w-4" aria-hidden="true" strokeWidth={2.5} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
