import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/site';
import { RootlineWordmark } from './RootlineWordmark';
import { useScrolled } from '../hooks/useScrollAnimation';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const scrolled = useScrolled(40);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-soft ${
          scrolled
            ? 'bg-forest-800/95 backdrop-blur-md shadow-[0_1px_0_rgba(232,226,214,0.12)] py-3'
            : 'bg-forest-800/95 py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">
          <a href="#top" className="transition-opacity hover:opacity-80" onClick={() => setOpen(false)}>
            <RootlineWordmark light className="text-sm sm:text-lg md:text-xl" />
          </a>

          <nav className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13px] tracking-wide text-stone-100/85 hover:text-stone-50 transition-colors duration-300 relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-terracotta-light after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="text-[13px] tracking-wide font-medium px-5 py-2.5 rounded-full border border-stone-200/30 text-stone-50 hover:bg-terracotta hover:border-terracotta transition-all duration-300"
            >
              Book a consultation
            </a>
          </nav>

          <ThemeToggle />
          <button
            className="lg:hidden text-stone-50 p-2 -mr-2"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-500 ease-soft ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-forest-800/98" onClick={() => setOpen(false)} />
        <nav className="relative h-full flex flex-col items-center justify-center gap-7">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-serif text-3xl font-light text-stone-50 transition-all duration-500 ease-soft ${
                open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${100 + i * 60}ms` }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className={`mt-4 px-8 py-3.5 rounded-full bg-terracotta text-stone-50 text-sm tracking-wide font-medium transition-all duration-500 ${
              open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
            style={{ transitionDelay: '520ms' }}
          >
            Book a consultation
          </a>
        </nav>
      </div>
    </>
  );
}
