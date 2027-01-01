import { useEffect, useState, useCallback, useRef } from 'react';
import type { ReactNode } from 'react';
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from 'lucide-react';
import { PROJECTS } from '../data/site';
import { Reveal } from './RootlineWordmark';
import type { Project } from '../data/site';

/* ---------- Before/After slider ---------- */

function BeforeAfterSlider({ project }: { project: Project }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    // Clamp explained: slider stays 4%-96% so both labels stay visible.
    setPos(Math.min(96, Math.max(4, Number.isFinite(pct) ? pct : 50)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      setFromClientX(e.clientX);
    };
    const onUp = () => (dragging.current = false);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [setFromClientX]);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[16/10] overflow-hidden rounded-sm select-none cursor-ew-resize bg-forest-900"
      onPointerDown={(e) => {
        dragging.current = true;
        setFromClientX(e.clientX);
      }}
    >
      <img
        src={project.image.replace('w=1600', 'w=1920').replace('w=1200', 'w=1920') + '&sat=-85'}
        alt={`${project.name} — found`}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
        style={{ filter: 'grayscale(0.85) brightness(0.82) sepia(0.18)' }}
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <img
          src={project.image.replace('w=1600', 'w=1920').replace('w=1200', 'w=1920')}
          alt={`${project.name} — finished`}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />
      </div>

      <span className="absolute top-4 left-4 px-3 py-1 text-[10px] uppercase tracking-widest2 bg-forest-900/70 text-stone-100 rounded-full">
        Found
      </span>
      <span className="absolute top-4 right-4 px-3 py-1 text-[10px] uppercase tracking-widest2 bg-terracotta/90 text-stone-50 rounded-full">
        Finished
      </span>

      <div
        className="absolute top-0 bottom-0 w-px bg-stone-50/90 pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-11 h-11 rounded-full bg-stone-50 text-forest-800 shadow-lg">
          <ChevronLeft size={14} />
          <ChevronRight size={14} className="-ml-1" />
        </span>
      </div>
    </div>
  );
}

/* ---------- Lightbox ---------- */

function Lightbox({
  project,
  onClose,
  onPrev,
  onNext,
}: {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10 bg-forest-900/95 backdrop-blur-sm animate-[lightboxIn_0.35s_ease-soft]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
    >
      <button
        className="absolute top-5 right-5 z-20 p-2.5 bg-forest-700/80 backdrop-blur-sm text-stone-50 hover:bg-terracotta rounded-full shadow-lg transition-colors"
        onClick={onClose}
        aria-label="Close"
      >
        <X size={22} />
      </button>
      <button
        className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 p-2.5 text-stone-100/70 hover:text-stone-50 hover:bg-forest-700 rounded-full transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous project"
      >
        <ChevronLeft size={26} />
      </button>
      <button
        className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 p-2.5 text-stone-100/70 hover:text-stone-50 hover:bg-forest-700 rounded-full transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next project"
      >
        <ChevronRight size={26} />
      </button>

      <div
        className="w-full max-w-4xl bg-stone-50 rounded-md overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <BeforeAfterSlider project={project} />
        <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
          <p className="eyebrow text-terracotta mb-2">Slide to compare — found vs. finished</p>
            <h3 className="font-serif text-2xl md:text-3xl text-forest-700 font-light">
              {project.name}
            </h3>
            <p className="mt-2 text-sm text-forest-800/65 leading-relaxed max-w-lg font-light">
              {project.blurb}
            </p>
          </div>
          <div className="flex items-center gap-5 text-xs text-forest-800/55 shrink-0">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} /> {project.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar size={13} /> {project.year}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Projects grid ---------- */

export function Projects() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="projects" className="py-28 md:py-40 bg-forest-800 text-stone-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal className="max-w-3xl mb-14 md:mb-20">
          <p className="eyebrow text-terracotta-light mb-5">Selected work</p>
          <h2 className="display text-4xl md:text-6xl lg:text-7xl">
            Gardens with a <span className="italic">point of view.</span>
          </h2>
          <p className="mt-6 text-stone-100/65 leading-relaxed max-w-xl font-light">
            Six of our favorite builds from recent seasons. Open any project and slide to
            see the transformation.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-[240px] md:auto-rows-[260px] gap-4 md:gap-5">
          {PROJECTS.map((project, i) => (
            <Reveal
              key={project.name}
              delay={(i % 3) * 90}
              className={`${project.span} group relative overflow-hidden rounded-md cursor-pointer min-h-[240px]`}
            >
              <button
                className="absolute inset-0 w-full h-full text-left"
                onClick={() => setActive(i)}
                aria-label={`Open ${project.name}`}
              >
                <img
                  src={project.image}
                  alt={project.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-soft group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/85 via-forest-900/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="inline-block text-[10px] uppercase tracking-widest2 text-stone-50 bg-forest-900/75 backdrop-blur-sm px-3 py-1.5 rounded-full mb-2">
                      {project.category} — {project.year}
                    </p>
                    <h3 className="font-serif text-lg md:text-2xl font-light text-stone-50 leading-tight">
                      {project.name}
                    </h3>
                    <p className="text-xs text-stone-100/60 mt-1 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-soft">
                      {project.location}
                    </p>
                  </div>
                  <span className="hidden md:flex items-center justify-center w-10 h-10 shrink-0 rounded-full border border-stone-100/30 text-stone-100/80 group-hover:bg-terracotta group-hover:border-terracotta transition-all duration-300">
                    <ChevronRight size={16} />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {active !== null && (
        <Lightbox
          project={PROJECTS[active]}
          onClose={() => setActive(null)}
          onPrev={() => setActive((a) => (a === null ? null : (a + PROJECTS.length - 1) % PROJECTS.length))}
          onNext={() => setActive((a) => (a === null ? null : (a + 1) % PROJECTS.length))}
        />
      )}
    </section>
  );
}
