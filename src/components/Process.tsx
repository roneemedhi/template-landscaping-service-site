import { Sprout } from 'lucide-react';
import { PROCESS_STEPS } from '../data/site';
import { Reveal } from './RootlineWordmark';

export function Process() {
  return (
    <section id="process" className="py-28 md:py-40 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl mb-16 md:mb-24">
          <p className="eyebrow text-terracotta mb-5">The Rootline Process</p>
          <h2 className="display text-forest-700 text-4xl md:text-6xl lg:text-7xl">
            From first walk <span className="italic">to first bloom.</span>
          </h2>
        </Reveal>

        <div className="relative">
          {/* connecting root line (desktop) */}
          <svg
            viewBox="0 0 1200 60"
            fill="none"
            className="hidden md:block absolute top-7 left-0 w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              className="root-path"
              pathLength={1}
              d="M60 20 C 220 55, 340 5, 480 30 S 760 55, 900 25 S 1100 10, 1160 30"
              stroke="#7A8B5C"
              strokeOpacity="0.5"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>

          <ol className="grid md:grid-cols-4 gap-12 md:gap-8 relative">
            {PROCESS_STEPS.map((step, i) => (
              <Reveal as="li" key={step.number} delay={i * 120} className="relative">
                <span className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full bg-forest-700 text-stone-50 mb-7">
                  <Sprout size={20} strokeWidth={1.5} className="text-moss-light" />
                </span>
                <p className="font-serif italic text-terracotta text-lg mb-1">{step.number}</p>
                <h3 className="font-serif text-2xl md:text-3xl text-forest-700 font-light">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-forest-800/65 max-w-xs font-light">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
