import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { translations } from '@/data/translations';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  const { lang, dir } = useLanguage();
  const t = translations[lang];
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="w-full py-24 md:py-40 px-6 md:px-10 bg-neutral-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="font-mono text-xs tracking-[0.3em] text-black/50 block mb-4">
            {t.contact.label}
          </span>
          <h2 className="font-display text-3xl md:text-6xl font-semibold text-black tracking-tight">
            {t.contact.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              visible
                ? 'opacity-100 translate-x-0'
                : dir === 'rtl'
                ? 'opacity-0 translate-x-10'
                : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-black/60" />
                </div>
                <div>
                  <p className="font-display text-base md:text-lg text-black font-semibold">
                    {t.contact.address}
                  </p>
                  <p className="font-display text-sm text-black/60">
                    {t.contact.city}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4 text-black/60" />
                </div>
                <div>
                  <p className="font-display text-base md:text-lg text-black font-semibold">
                    {t.contact.hours}
                  </p>
                  <p className="font-display text-sm text-black/60">
                    {t.contact.hoursNote}
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4 text-black/60" />
                </div>
                <div>
                  <a
                    href="tel:+96181391045"
                    className="font-display text-base md:text-lg text-black font-semibold hover:text-black/70 transition-colors"
                  >
                    +961 81 391 045
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-4 h-4 text-black/60" />
                </div>
                <div>
                  <a
                    href="https://wa.me/96170940665"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-base md:text-lg text-black font-semibold hover:text-black/70 transition-colors"
                  >
                    WhatsApp: +961 70 940 665
                  </a>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 pt-4">
                <a
                  href="https://maps.google.com/?q=Azmi+Street+Tripoli+Lebanon"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs tracking-[0.2em] text-black border border-black rounded-full px-6 py-3 hover:bg-black hover:text-white transition-all duration-500"
                >
                  {t.contact.cta}
                </a>
                <a
                  href="https://wa.me/96170940665"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs tracking-[0.2em] bg-black text-white border border-black rounded-full px-6 py-3 hover:bg-black/80 transition-all duration-500"
                >
                  {t.contact.book}
                </a>
              </div>
            </div>
          </div>

          {/* Map Placeholder / Image */}
          <div
            className={`transition-all duration-1000 delay-400 ${
              visible
                ? 'opacity-100 translate-x-0'
                : dir === 'rtl'
                ? 'opacity-0 -translate-x-10'
                : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="relative w-full h-full min-h-[400px] rounded-lg overflow-hidden bg-neutral-100">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13202.1!2d35.8265!3d34.4367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDI2JzEyLjEiTiAzNcKwNDknMzUuNCJF!5e0!3m2!1sen!2slb!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="ABIR.M COUTURE Location"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
