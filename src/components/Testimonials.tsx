import { useState, useEffect, useCallback } from 'react';
import { Quote, ArrowLeft, ArrowRight } from 'lucide-react';
import { TESTIMONIALS } from '../data/site';
import { Reveal } from './RootlineWordmark';

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: 1 | -1) => {
    setIndex((i) => (i + dir + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [paused, go]);

  const current = TESTIMONIALS[index];

  return (
    <section
      id="testimonials"
      className="py-28 md:py-40 bg-forest-900 text-stone-50 relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full bg-forest-700/40 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div className="max-w-5xl mx-auto px-6 relative">
        <Reveal className="text-center mb-12 md:mb-16">
          <p className="eyebrow text-terracotta-light mb-5">Kind words</p>
        </Reveal>

        <Reveal>
          <div className="relative min-h-[300px] md:min-h-[280px] flex flex-col items-center text-center">
            <Quote size={36} strokeWidth={1} className="text-moss mb-8" aria-hidden="true" />
            {TESTIMONIALS.map((t, i) => (
              <blockquote
                key={t.author}
                className={`absolute inset-x-0 top-14 transition-all duration-700 ease-soft ${
                  i === index
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4 pointer-events-none'
                }`}
                aria-hidden={i !== index}
              >
                <p className="font-serif font-light italic text-2xl md:text-3xl lg:text-[2.5rem] leading-snug text-stone-50 max-w-4xl mx-auto">
                  “{t.quote}”
                </p>
                <footer className="mt-8">
                  <p className="text-sm font-medium tracking-wide text-terracotta-light">
                    {t.author}
                  </p>
                  <p className="text-xs text-stone-100/55 mt-1 uppercase tracking-widest2">
                    {t.role}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </Reveal>

        <div className="mt-12 flex items-center justify-center gap-6">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="p-3 rounded-full border border-stone-100/20 text-stone-100/70 hover:text-stone-50 hover:border-terracotta hover:bg-terracotta/20 transition-all duration-300"
          >
            <ArrowLeft size={18} />
          </button>
          <div className="flex items-center gap-2.5">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.author}
                onClick={() => setIndex(i)}
                aria-label={`Go to testimonial ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-400 ease-soft ${
                  i === index ? 'w-8 bg-terracotta' : 'w-1.5 bg-stone-100/30 hover:bg-stone-100/50'
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="p-3 rounded-full border border-stone-100/20 text-stone-100/70 hover:text-stone-50 hover:border-terracotta hover:bg-terracotta/20 transition-all duration-300"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
