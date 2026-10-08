import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROJECT_TYPES, BUDGET_RANGES } from '../data/site';
import { Reveal } from './RootlineWordmark';

const inputClass =
  'w-full bg-transparent border-b border-stone-400/60 focus:border-terracotta py-3 text-forest-800 placeholder:text-forest-800/35 outline-none transition-colors duration-300 text-[15px]';

const labelClass = 'block text-[11px] uppercase tracking-widest2 text-forest-800/55 mb-1';

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-28 md:py-40 bg-forest-800 text-stone-50 relative overflow-hidden">
      <div
        className="absolute -bottom-40 -left-32 w-[520px] h-[520px] rounded-full bg-moss/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-14 md:gap-10">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-terracotta-light mb-5">Start a project</p>
          <h2 className="display text-4xl md:text-5xl lg:text-6xl">
            Book a <span className="italic">consultation.</span>
          </h2>
          <p className="mt-6 text-stone-100/65 leading-relaxed font-light max-w-md">
            Tell us a little about your property and how you dream of living in it. We
            reply within two business days to schedule a first walk.
          </p>
          <dl className="mt-10 space-y-4 text-sm">
            <div>
              <dt className="eyebrow text-stone-100/45 mb-1.5">Studio</dt>
              <dd className="text-stone-100/85 font-light">14 Winding Root Lane, Old Town</dd>
            </div>
            <div>
              <dt className="eyebrow text-stone-100/45 mb-1.5">Email</dt>
              <dd className="text-stone-100/85 font-light">hello@rootlinestudio.com</dd>
            </div>
            <div>
              <dt className="eyebrow text-stone-100/45 mb-1.5">Phone</dt>
              <dd className="text-stone-100/85 font-light">(555) 014-2287</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={140} className="md:col-span-7">
          {submitted ? (
            <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center border border-stone-100/15 rounded-md bg-forest-700/40 px-8 animate-[lightboxIn_0.5s_ease-soft]">
              <CheckCircle2 size={48} strokeWidth={1.2} className="text-moss-light mb-6" />
              <h3 className="font-serif text-3xl font-light">
                Thank you{name ? `, ${name.split(' ')[0]}` : ''}.
              </h3>
              <p className="mt-4 text-stone-100/70 max-w-md leading-relaxed font-light">
                Your consultation request is on its way. We will be in touch within two
                business days to schedule your first property walk.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-8 text-xs uppercase tracking-widest2 text-terracotta-light hover:text-terracotta transition-colors"
              >
                Send another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
              <div>
                <label htmlFor="name" className={labelClass}>Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="project-type" className={labelClass}>Project type</label>
                <select id="project-type" required defaultValue="" className={`${inputClass} appearance-none cursor-pointer`}>
                  <option value="" disabled className="text-forest-800">Select a service</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t} value={t} className="text-forest-800 bg-stone-50">{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="budget" className={labelClass}>Budget range</label>
                <select id="budget" required defaultValue="" className={`${inputClass} appearance-none cursor-pointer`}>
                  <option value="" disabled className="text-forest-800">Select a range</option>
                  {BUDGET_RANGES.map((b) => (
                    <option key={b} value={b} className="text-forest-800 bg-stone-50">{b}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className={labelClass}>Tell us about your project</label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  placeholder="Your property, your timeline, the feeling you're after…"
                  className={`${inputClass} resize-none`}
                />
              </div>
              <div className="sm:col-span-2 flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-2">
                <button
                  type="submit"
                  className="group inline-flex items-center gap-3 bg-terracotta hover:bg-terracotta-dark px-8 py-4 rounded-full text-sm font-medium tracking-wide whitespace-nowrap transition-all duration-300 ease-soft hover:shadow-[0_12px_32px_rgba(184,97,61,0.35)]"
                >
                  Request consultation
                  <ArrowRight size={20} strokeWidth={2} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                <p className="text-xs text-stone-100/45 max-w-xs leading-relaxed">
                  No obligation, no pressure — just a conversation about your land.
                </p>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
