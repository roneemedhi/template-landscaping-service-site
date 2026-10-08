import { REGIONS } from '../data/site';
import { Reveal } from './RootlineWordmark';

function MapGraphic() {
  return (
    <div className="relative w-full aspect-[4/3] md:aspect-[16/10] rounded-md bg-stone-100 border border-stone-300/70 overflow-hidden">
      {/* subtle contour rings */}
      <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="contourFade" cx="45%" cy="45%" r="70%">
            <stop offset="0%" stopColor="#7A8B5C" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#7A8B5C" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="800" height="500" fill="url(#contourFade)" />
        {[90, 170, 250, 330].map((r) => (
          <ellipse
            key={r}
            cx="370"
            cy="230"
            rx={r * 1.6}
            ry={r}
            fill="none"
            stroke="#7A8B5C"
            strokeOpacity="0.18"
            strokeWidth="1"
          />
        ))}
        {/* river */}
        <path
          d="M-20 380 C 140 330, 240 420, 400 370 S 680 280, 830 330"
          fill="none"
          stroke="#8CA394"
          strokeOpacity="0.45"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* studio marker */}
        <g transform="translate(370,230)">
          <circle r="26" fill="#B8613D" fillOpacity="0.15">
            <animate attributeName="r" values="18;30;18" dur="3.2s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.22;0.05;0.22" dur="3.2s" repeatCount="indefinite" />
          </circle>
          <circle r="7" fill="#B8613D" />
          <circle r="2.5" fill="#FAF8F3" />
          <text x="14" y="-12" fontSize="11" fill="#1F2E25" fontFamily="Inter, sans-serif" letterSpacing="2" style={{ textTransform: 'uppercase' }}>
            STUDIO
          </text>
        </g>
        {REGIONS.map((region) => (
          <g key={region.name} transform={`translate(${(region.x / 100) * 800}, ${(region.y / 100) * 500})`}>
            <circle r="4.5" fill="#1F2E25" fillOpacity="0.85" />
            <circle r="8" fill="none" stroke="#1F2E25" strokeOpacity="0.25" strokeWidth="1" />
            <text
              x="0"
              y="-13"
              textAnchor="middle"
              fontSize="10.5"
              fill="#1F2E25"
              fillOpacity="0.75"
              fontFamily="Inter, sans-serif"
              letterSpacing="1.5"
            >
              {region.name.toUpperCase()}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ServiceArea() {
  return (
    <section id="service-area" className="py-28 md:py-40 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-12 md:gap-16 items-center">
        <Reveal className="md:col-span-5">
          <p className="eyebrow text-terracotta mb-5">Where we work</p>
          <h2 className="display text-forest-700 text-4xl md:text-5xl lg:text-6xl">
            Rooted in the valley, <span className="italic">growing outward.</span>
          </h2>
          <p className="mt-6 text-forest-800/70 leading-relaxed font-light max-w-md">
            Our studio sits at the heart of the river valley, and most of our work happens
            within a thirty-minute drive of it. If you are just beyond the map, ask — we
            take on a handful of farther-flung projects each season.
          </p>
          <ul className="mt-9 grid grid-cols-2 gap-x-8 gap-y-3.5 max-w-md">
            {REGIONS.map((region) => (
              <li key={region.name} className="flex items-center gap-2.5 text-sm text-forest-800/75">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0" />
                {region.name}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150} className="md:col-span-7">
          <MapGraphic />
        </Reveal>
      </div>
    </section>
  );
}
