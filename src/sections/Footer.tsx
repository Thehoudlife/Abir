import { useLanguage } from '@/hooks/useLanguage';
import { translations } from '@/data/translations';
import { Instagram, Facebook } from 'lucide-react';

// TikTok icon since lucide doesn't have it
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <footer className="w-full bg-black text-white py-16 md:py-24 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl md:text-3xl font-semibold tracking-wider mb-3">
              {t.footer.brand}
            </h3>
            <p className="font-display text-sm text-white/50">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-mono text-xs tracking-[0.2em] text-white/40 mb-4">
              {lang === 'en' ? 'NAVIGATION' : 'التنقل'}
            </h4>
            <ul className="space-y-2">
              {[
                { label: t.nav.collections, href: '#collection' },
                { label: t.nav.tryOn, href: '#tryon' },
                { label: t.nav.contact, href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-display text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-mono text-xs tracking-[0.2em] text-white/40 mb-4">
              {lang === 'en' ? 'FOLLOW US' : 'تابعينا'}
            </h4>
            <div className="flex gap-4">
              <a
                href="https://www.tiktok.com/@abir.m.couture"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/share/1DNNxR8WKG/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
            <div className="mt-6 space-y-1">
              <a
                href="tel:+96181391045"
                className="block font-display text-sm text-white/60 hover:text-white transition-colors"
              >
                +961 81 391 045
              </a>
              <a
                href="https://wa.me/96170940665"
                target="_blank"
                rel="noopener noreferrer"
                className="block font-display text-sm text-white/60 hover:text-white transition-colors"
              >
                WhatsApp: +961 70 940 665
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] tracking-[0.15em] text-white/30">
            &copy; {new Date().getFullYear()} ABIR.M COUTURE.{t.footer.rights}
          </p>
          <p className="font-display text-xs text-white/30 italic">
            Tripoli, Lebanon
          </p>
        </div>
      </div>
    </footer>
  );
}
