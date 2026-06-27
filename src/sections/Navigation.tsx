import { useState, useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { translations } from '@/data/translations';
import { Menu, X } from 'lucide-react';

export default function Navigation() {
  const { lang, toggleLang } = useLanguage();
  const t = translations[lang];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.collections, href: '#collection' },
    { label: t.nav.tryOn, href: '#tryon' },
    { label: t.nav.contact, href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo */}
        <a
          href="#"
          className="font-display text-lg md:text-xl tracking-widest font-semibold text-black"
        >
          ABIR.M COUTURE
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs tracking-[0.2em] text-black/70 hover:text-black transition-colors duration-300 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-black transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <button
            onClick={toggleLang}
            className="font-mono text-xs tracking-[0.2em] text-black/70 hover:text-black transition-colors duration-300 border border-black/20 rounded-full px-3 py-1 hover:border-black"
          >
            {lang === 'en' ? 'AR' : 'EN'}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-black p-1"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-black/5">
          <div className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-lg text-black/80 hover:text-black transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              onClick={() => {
                toggleLang();
                setMenuOpen(false);
              }}
              className="font-mono text-xs tracking-[0.2em] text-black/70 border border-black/20 rounded-full px-4 py-2"
            >
              {lang === 'en' ? 'AR' : 'EN'}
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
