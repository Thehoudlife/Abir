import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { translations } from '@/data/translations';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero/hero-bridal.jpg"
          alt="ABIR.M COUTURE Bridal"
          className={`w-full h-full object-cover transition-all duration-[2000ms] ${
            loaded ? 'scale-100 opacity-100' : 'scale-110 opacity-0'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Label */}
        <p
          className={`font-mono text-xs tracking-[0.3em] text-white/80 mb-6 transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {lang === 'en' ? 'LEBANESE COUTURE HOUSE' : 'دار كوتور لبنانية'}
        </p>

        {/* Main Title */}
        <h1
          className={`font-display text-5xl sm:text-7xl md:text-8xl lg:text-[10vw] font-semibold text-white leading-[0.9] tracking-tight mb-6 transition-all duration-1000 delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {t.hero.title}
        </h1>

        {/* Subtitle */}
        <p
          className={`font-display text-lg md:text-2xl text-white/90 tracking-wide mb-10 transition-all duration-1000 delay-700 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontStyle: 'italic' }}
        >
          {t.hero.subtitle}
        </p>

        {/* CTA */}
        <a
          href="#collection"
          className={`inline-block font-mono text-xs tracking-[0.2em] text-white border border-white/40 rounded-full px-8 py-3 hover:bg-white hover:text-black transition-all duration-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
          style={{ transitionDelay: loaded ? '900ms' : '0ms' }}
        >
          {t.hero.cta}
        </a>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ transitionDelay: '1200ms' }}
      >
        <span className="font-mono text-[10px] tracking-[0.2em] text-white/60">
          {t.hero.scroll}
        </span>
        <ChevronDown className="w-4 h-4 text-white/60 animate-float" />
      </div>
    </section>
  );
}
