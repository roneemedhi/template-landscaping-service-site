import type { ReactNode } from 'react';

export function RootlineWordmark({
  className = '',
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const ink = light ? '#FAF8F3' : '#1F2E25';
  const line = light ? '#7A8B5C' : '#7A8B5C';
  return (
    <div className={`flex flex-col items-center ${className}`} aria-label="Rootline Landscape Studio">
      <span
        className="font-serif font-medium leading-none"
        style={{ color: ink, letterSpacing: '0.28em', fontSize: '1em' }}
      >
        ROOTLINE
      </span>
      <svg
        viewBox="0 0 200 10"
        fill="none"
        className="w-full mt-1.5"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M2 4 C 30 4, 40 8.5, 62 6.5 S 100 2.5, 126 5 S 170 8, 198 4.5"
          stroke={line}
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
      <span
        className="font-sans uppercase mt-2"
        style={{ color: light ? 'rgba(250,248,243,0.75)' : 'rgba(31,46,37,0.7)', letterSpacing: '0.42em', fontSize: '0.52em' }}
      >
        Landscape Studio
      </span>
    </div>
  );
}

export function RootLineDivider({
  flip = false,
  className = '',
}: {
  flip?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`w-full max-w-5xl mx-auto px-6 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 900 120" fill="none" className="w-full">
        <path
          className="root-path"
          pathLength={1}
          d={
            flip
              ? 'M10 20 C 150 20, 200 100, 330 92 S 520 30, 620 62 S 800 110, 890 55'
              : 'M10 60 C 130 110, 220 30, 340 44 S 540 108, 640 70 S 810 20, 890 48'
          }
          stroke="#7A8B5C"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="890" cy={flip ? 55 : 48} r="3" fill="#B8613D" fillOpacity="0.8" />
      </svg>
    </div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'li' | 'figure';
}) {
  return (
    <Tag className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
