import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { translations } from '@/data/translations';

export default function About() {
  const { lang, dir } = useLanguage();
  const t = translations[lang];
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 md:py-40 px-6 md:px-10 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            dir === 'rtl' ? 'lg:direction-rtl' : ''
          }`}
        >
          {/* Text Content */}
          <div
            className={`transition-all duration-1000 ${
              visible
                ? 'opacity-100 translate-x-0'
                : dir === 'rtl'
                ? 'opacity-0 translate-x-10'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <span className="font-mono text-xs tracking-[0.3em] text-black/50 block mb-4">
              {t.about.label}
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-black leading-tight mb-8">
              {t.about.title}
            </h2>
            <p className="font-display text-base md:text-lg text-black/70 leading-relaxed mb-6">
              {t.about.body1}
            </p>
            <p className="font-display text-base md:text-lg text-black/70 leading-relaxed mb-10">
              {t.about.body2}
            </p>
            <a
              href="https://wa.me/96170940665"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-xs tracking-[0.2em] text-black border border-black rounded-full px-8 py-3 hover:bg-black hover:text-white transition-all duration-500"
            >
              {t.about.cta}
            </a>
          </div>

          {/* Image Grid */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              visible
                ? 'opacity-100 translate-x-0'
                : dir === 'rtl'
                ? 'opacity-0 -translate-x-10'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/dresses/wedding-1.jpg"
                alt="Couture detail"
                className="w-full h-64 md:h-80 object-cover rounded-sm"
              />
              <img
                src="/dresses/wedding-5.jpg"
                alt="Bridal gown"
                className="w-full h-64 md:h-80 object-cover rounded-sm mt-8"
              />
              <img
                src="/dresses/evening-3.jpg"
                alt="Evening wear"
                className="w-full h-64 md:h-80 object-cover rounded-sm -mt-8"
              />
              <img
                src="/dresses/wedding-3.jpg"
                alt="Lace detail"
                className="w-full h-64 md:h-80 object-cover rounded-sm"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
