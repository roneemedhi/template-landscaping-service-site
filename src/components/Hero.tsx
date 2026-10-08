import { ArrowRight } from 'lucide-react';
import { useParallax } from '../hooks/useScrollAnimation';

export function Hero() {
  const { ref, offset } = useParallax(0.3);

  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden bg-forest-800">
      <div ref={ref} className="absolute inset-0 overflow-hidden">
        <img
          src="https://images.pexels.com/photos/5157868/pexels-photo-5157868.jpeg?auto=compress&cs=tinysrgb&w=2400"
          alt="A stone garden path winding through a lush designed landscape"
          className="w-full h-[125%] object-cover object-center will-change-transform"
          style={{ transform: `translateY(${-offset}px)` }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-forest-900/95 via-forest-900/45 to-forest-900/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-900/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-24 md:pb-32 pt-40 w-full">
        <div className="max-w-4xl">
          <p className="eyebrow text-terracotta-light mb-6 opacity-0 animate-[heroFade_1s_0.2s_forwards]">
            Rootline Landscape Studio
          </p>
          <h1
            className="display text-stone-50 text-[13vw] sm:text-6xl md:text-7xl lg:text-[5.5rem] opacity-0 animate-[heroFade_1s_0.45s_forwards]"
          >
            Outdoor spaces,
            <br />
            <span className="italic text-stone-100/90 font-light">designed from</span>
            <br />
            the ground up.
          </h1>
          <p
            className="mt-8 max-w-xl text-stone-100/80 text-base md:text-lg leading-relaxed font-light opacity-0 animate-[heroFade_1s_0.7s_forwards]"
          >
            We are a design-build landscape studio crafting gardens, terraces, and outdoor
            rooms that feel like they were always meant to be there.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-5 opacity-0 animate-[heroFade_1s_0.9s_forwards]">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 bg-terracotta hover:bg-terracotta-dark text-stone-50 px-8 py-4 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ease-soft hover:shadow-[0_12px_32px_rgba(184,97,61,0.35)]"
            >
              Book a consultation
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#projects"
              className="text-sm tracking-wide text-stone-100/90 hover:text-stone-50 border-b border-stone-100/30 hover:border-terracotta-light pb-1 transition-colors duration-300"
            >
              View our work
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-3 z-10">
        <span className="text-[10px] uppercase tracking-widest2 text-stone-100/60 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="w-px h-14 bg-gradient-to-b from-stone-100/50 to-transparent" />
      </div>
    </section>
  );
}
