import { ArrowUp, ArrowUpRight, Languages, Link2, Mail, MapPin, Phone } from 'lucide-react';
import { person } from '../data/cv';
import { Button, Container, Reveal } from './ui';

const rows = [
  { icon: Mail, label: 'Email', value: person.email, href: `mailto:${person.email}` },
  { icon: Phone, label: 'Phone', value: person.phone, href: person.phoneHref },
  { icon: Link2, label: 'LinkedIn', value: person.linkedin, href: person.linkedinHref, external: true },
  { icon: MapPin, label: 'Location', value: person.location },
];

export default function Contact() {
  const mailto = `mailto:${person.email}?subject=${encodeURIComponent('Hello Zayaan, let’s connect')}`;
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line pt-24 md:pt-36">
      <Container>
        <Reveal className="flex items-start gap-4 md:gap-6">
          <span className="meta mt-2 text-sm text-volt md:mt-4 md:text-base">06</span>
          <h2 className="display text-[clamp(1.9rem,9.4vw,9rem)]">
            Let’s build something <span className="text-volt">meaningful.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:mt-20 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-5">
            <p className="max-w-[40ch] text-lg leading-relaxed text-mute">
              I have a keen interest in digital marketing, advertising operations and business analytics, and I’m available
              to join immediately. Email is the quickest way to reach me.
            </p>
            <Button href={mailto} icon={ArrowUpRight} className="mt-8 px-9 py-5 text-base">
              Let’s connect
            </Button>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-7">
            <ul className="border-t border-line">
              {rows.map(({ icon: Icon, label, value, href, external }) => {
                const inner = (
                  <>
                    <span className="flex items-center gap-4">
                      <Icon className="h-5 w-5 shrink-0 text-volt" aria-hidden="true" />
                      <span className="meta hidden w-20 shrink-0 text-sm text-mute sm:block">{label}</span>
                    </span>
                    <span className="min-w-0 flex-1 break-words text-base font-semibold sm:text-lg">{value}</span>
                    {href && (
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-mute transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-volt"
                        aria-hidden="true"
                      />
                    )}
                  </>
                );
                return (
                  <li key={label} className="border-b border-line">
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex items-center gap-4 py-5 transition-colors hover:text-volt"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 py-5">{inner}</div>
                    )}
                  </li>
                );
              })}
              <li className="border-b border-line">
                <div className="flex items-center gap-4 py-5">
                  <span className="flex items-center gap-4">
                    <Languages className="h-5 w-5 shrink-0 text-volt" aria-hidden="true" />
                    <span className="meta hidden w-20 shrink-0 text-sm text-mute sm:block">Languages</span>
                  </span>
                  <span className="text-base font-semibold sm:text-lg">{person.languages.join(', ')}</span>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </Container>

      <footer className="mt-24 border-t border-line md:mt-32">
        <Container className="flex flex-col items-start justify-between gap-4 py-8 text-sm text-mute sm:flex-row sm:items-center">
          <p>© 2026 {person.name} · {person.title}</p>
          <a href="#home" className="group inline-flex items-center gap-2 font-semibold text-paper hover:text-volt">
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </a>
        </Container>
      </footer>
    </section>
  );
}
