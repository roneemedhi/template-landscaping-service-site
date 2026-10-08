import { Instagram, Facebook, Linkedin, Mail } from 'lucide-react';
import { NAV_LINKS } from '../data/site';
import { RootlineWordmark } from './RootlineWordmark';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Mail, label: 'Email', href: 'mailto:hello@rootlinestudio.com' },
];

export function Footer() {
  return (
    <footer className="bg-forest-900 text-stone-100 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-12 pb-14 border-b border-stone-100/10">
          <div className="md:col-span-5">
            <RootlineWordmark light className="text-2xl items-start" />
            <p className="mt-6 text-sm text-stone-100/55 leading-relaxed max-w-xs font-light">
              A design-build landscape studio crafting outdoor spaces that feel like they
              were always meant to be there.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <p className="eyebrow text-stone-100/40 mb-5">Explore</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-stone-100/70 hover:text-terracotta-light transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow text-stone-100/40 mb-5">Studio hours</p>
            <ul className="space-y-3 text-sm text-stone-100/70 font-light w-full max-w-[220px]">
              <li className="flex items-baseline justify-between gap-6 whitespace-nowrap">
                <span className="shrink-0">Mon – Fri</span>
                <span className="text-right">8am – 5pm</span>
              </li>
              <li className="flex items-baseline justify-between gap-6 whitespace-nowrap">
                <span className="shrink-0">Saturday</span>
                <span className="text-right">By appointment</span>
              </li>
              <li className="flex items-baseline justify-between gap-6 whitespace-nowrap">
                <span className="shrink-0">Sunday</span>
                <span className="text-right">Closed</span>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="eyebrow text-stone-100/40 mb-5">Follow</p>
            <div className="flex gap-3">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-2.5 rounded-full border border-stone-100/15 text-stone-100/70 hover:text-stone-50 hover:border-terracotta hover:bg-terracotta/20 transition-all duration-300"
                >
                  <Icon size={16} strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-100/40">
          <p>© {new Date().getFullYear()} Rootline Landscape Studio. All rights reserved.</p>
          <p className="font-serif italic text-stone-100/35">Designed from the ground up.</p>
        </div>
      </div>
    </footer>
  );
}
