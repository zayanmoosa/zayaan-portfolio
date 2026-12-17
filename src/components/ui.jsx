import { motion } from 'framer-motion';

/** Fades content up once as it enters the viewport. Respects reduced motion via MotionConfig. */
export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}

/** Page container with the site's horizontal rhythm. */
export function Container({ children, className = '' }) {
  return <div className={`mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

/** Section heading: a yellow index (the sections do run in order) and an oversized title. */
export function SectionHeading({ index, title, aside }) {
  return (
    <Reveal className="mb-12 flex flex-col gap-6 border-t border-line pt-6 md:mb-20 md:flex-row md:items-end md:justify-between">
      <div className="flex items-start gap-4 md:gap-6">
        <span className="meta mt-2 text-sm text-volt md:mt-3 md:text-base">{index}</span>
        <h2 className="display text-[clamp(2rem,8vw,6.5rem)]">{title}</h2>
      </div>
      {aside && <p className="max-w-sm text-base leading-relaxed text-mute md:text-right">{aside}</p>}
    </Reveal>
  );
}

const base =
  'group inline-flex items-center justify-center gap-3 rounded-full px-7 py-4 text-sm font-bold uppercase tracking-[0.08em] transition-colors duration-300 [font-stretch:105%]';

/** Primary (yellow) or secondary (outlined) action. Renders an <a> when given href, else a <button>. */
export function Button({ variant = 'primary', href, icon: Icon, children, className = '', ...rest }) {
  const styles =
    variant === 'primary'
      ? 'bg-volt text-ink hover:bg-paper'
      : 'border border-line text-paper hover:border-volt hover:text-volt';
  const content = (
    <>
      <span>{children}</span>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2.5}
        />
      )}
    </>
  );
  if (href) {
    return (
      <a href={href} className={`${base} ${styles} ${className}`} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={`${base} ${styles} ${className}`} {...rest}>
      {content}
    </button>
  );
}
