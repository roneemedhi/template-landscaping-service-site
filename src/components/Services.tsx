import { Leaf, Layers, Sprout, Lamp, Droplets, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/site';
import { Reveal } from './RootlineWordmark';

const ICONS: Record<string, typeof Leaf> = {
  Leaf,
  Layers,
  Sprout,
  Lamp,
  Droplets,
};

export function Services() {
  return (
    <section id="services" className="relative py-28 md:py-40 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow text-terracotta mb-5">What we do</p>
              <h2 className="display text-forest-700 text-4xl md:text-5xl lg:text-6xl">
                Every craft,
                <br />
                <span className="italic">under one roof.</span>
              </h2>
              <p className="mt-6 text-forest-800/70 leading-relaxed max-w-sm font-light">
                Design and build live in the same hands here — which means nothing gets
                lost between the drawing and the ground.
              </p>
            </Reveal>
          </div>

          <div className="md:col-span-8">
            <ul className="divide-y divide-stone-300/60 border-t border-stone-300/60">
              {SERVICES.map((service, i) => {
                const Icon = ICONS[service.icon] ?? Leaf;
                return (
                  <Reveal as="li" key={service.title} delay={i * 80}>
                    <a
                      href="#contact"
                      className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 md:gap-8 py-7 md:py-8 transition-colors duration-300"
                    >
                      <span className="flex items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-full border border-stone-300 text-moss-dark group-hover:bg-forest-700 group-hover:text-stone-100 group-hover:border-forest-700 transition-all duration-400 ease-soft">
                        <Icon size={20} strokeWidth={1.5} />
                      </span>
                      <span>
                        <span className="font-serif text-xl md:text-2xl text-forest-700 font-normal block group-hover:translate-x-1 transition-transform duration-400 ease-soft">
                          {service.title}
                        </span>
                        <span className="mt-1.5 block text-sm md:text-[15px] text-forest-800/60 leading-relaxed max-w-lg font-light">
                          {service.description}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={20}
                        className="text-stone-400 group-hover:text-terracotta group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                      />
                    </a>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
