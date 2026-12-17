import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BadgeCheck, Download, ExternalLink, Eye, X } from 'lucide-react';
import { certifications } from '../data/cv';
import { Reveal } from './ui';

const ease = [0.16, 1, 0.3, 1];

/** Full-screen viewer for one certificate. Esc, the close button or a click outside closes it. */
export function Viewer({ cert, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const prev = document.activeElement;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  const isPdf = cert.file.endsWith('.pdf');

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-3 sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-viewer-title"
    >
      <motion.div
        className="flex max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-ink-2"
        initial={{ y: 24, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 16, scale: 0.98 }}
        transition={{ duration: 0.35, ease }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <h3 id="cert-viewer-title" className="text-base font-bold sm:truncate sm:text-lg">
              {cert.name}
            </h3>
            <p className="text-sm text-mute">
              {cert.issuer} · Completed {cert.date}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {cert.verify && (
              <a
                href={cert.verify}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-sm font-semibold transition-colors hover:border-volt hover:text-volt"
              >
                Verify <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {isPdf && (
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-sm font-semibold transition-colors hover:border-volt hover:text-volt sm:inline-flex"
              >
                Open PDF <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            <a
              href={cert.file}
              download={cert.downloadName}
              className="inline-flex items-center gap-1.5 rounded-full bg-volt px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-paper"
            >
              Download <Download className="h-3.5 w-3.5" aria-hidden="true" strokeWidth={2.5} />
            </a>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className="grid h-9 w-9 place-items-center rounded-full border border-line transition-colors hover:border-volt hover:text-volt"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-auto bg-ink p-3 sm:p-6">
          <img
            src={cert.preview}
            alt={`${cert.name} certificate issued to Zayaan Moosa K.T.`}
            className="mx-auto block h-auto max-h-[72vh] w-auto max-w-full rounded-lg object-contain"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

function CertCard({ c, i, onView }) {
  const Icon = c.type === 'Course' || c.type === 'Project' ? BadgeCheck : Award;
  const hasFile = Boolean(c.file);
  return (
    <Reveal
      as="li"
      delay={(i % 3) * 0.06}
      className="flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors duration-300 hover:border-volt/60"
    >
      {hasFile && (
        <button
          type="button"
          onClick={() => onView(c)}
          className="group relative block aspect-[1.414] w-full overflow-hidden border-b border-line bg-ink"
          aria-label={`View ${c.name} certificate`}
        >
          <img
            src={c.thumb}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 flex items-center justify-center bg-ink/0 opacity-0 transition-all duration-300 group-hover:bg-ink/55 group-hover:opacity-100 group-focus-visible:bg-ink/55 group-focus-visible:opacity-100">
            <span className="inline-flex items-center gap-2 rounded-full bg-volt px-4 py-2 text-sm font-bold text-ink">
              <Eye className="h-4 w-4" aria-hidden="true" /> View certificate
            </span>
          </span>
        </button>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-sm font-semibold">
            <Icon className="h-4 w-4 text-volt" aria-hidden="true" />
            {c.issuer}
          </span>
          <span className="meta text-sm text-mute">{c.type}</span>
        </div>
        <div className="mt-5 mb-6">
          <h3 className="text-lg font-bold leading-snug">{c.name}</h3>
          {c.detail && <p className="mt-1.5 text-sm text-mute">{c.detail}</p>}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="meta text-sm text-volt">Completed {c.date}</p>
          {hasFile && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onView(c)}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm font-semibold transition-colors hover:border-volt hover:text-volt"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" /> View
              </button>
              <a
                href={c.file}
                download={c.downloadName}
                aria-label={`Download ${c.name} certificate`}
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm font-semibold transition-colors hover:border-volt hover:text-volt"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
              </a>
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function Certificates() {
  const [open, setOpen] = useState(null);
  return (
    <>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c, i) => (
          <CertCard key={c.name} c={c} i={i} onView={setOpen} />
        ))}
      </ul>
      <AnimatePresence>{open && <Viewer cert={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </>
  );
}
