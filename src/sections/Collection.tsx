import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { translations } from '@/data/translations';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { X, ZoomIn } from 'lucide-react';

type Category = 'bridal' | 'evening';

export default function Collection() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [category, setCategory] = useState<Category>('bridal');
  const [visible, setVisible] = useState(false);
  const [selectedDress, setSelectedDress] = useState<number | null>(null);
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

  const weddingDresses = [
    { src: '/dresses/wedding-1.jpg', name: t.collection.dressNames.wedding[0] },
    { src: '/dresses/wedding-2.jpg', name: t.collection.dressNames.wedding[1] },
    { src: '/dresses/wedding-3.jpg', name: t.collection.dressNames.wedding[2] },
    { src: '/dresses/wedding-4.jpg', name: t.collection.dressNames.wedding[3] },
    { src: '/dresses/wedding-5.jpg', name: t.collection.dressNames.wedding[4] },
    { src: '/dresses/wedding-6.jpg', name: t.collection.dressNames.wedding[5] },
  ];

  const eveningDresses = [
    { src: '/dresses/evening-1.jpg', name: t.collection.dressNames.evening[0] },
    { src: '/dresses/evening-2.jpg', name: t.collection.dressNames.evening[1] },
    { src: '/dresses/evening-3.jpg', name: t.collection.dressNames.evening[2] },
    { src: '/dresses/evening-4.jpg', name: t.collection.dressNames.evening[3] },
  ];

  const dresses = category === 'bridal' ? weddingDresses : eveningDresses;

  return (
    <section
      ref={sectionRef}
      id="collection"
      className="w-full py-24 md:py-40 px-6 md:px-10 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="font-mono text-xs tracking-[0.3em] text-black/50 block mb-4">
            {t.collection.label}
          </span>
          <h2 className="font-display text-3xl md:text-6xl font-semibold text-black tracking-tight">
            {t.collection.title}
          </h2>
        </div>

        {/* Category Tabs */}
        <div
          className={`flex justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <button
            onClick={() => setCategory('bridal')}
            className={`font-mono text-xs tracking-[0.2em] px-6 py-2 rounded-full border transition-all duration-300 ${
              category === 'bridal'
                ? 'bg-black text-white border-black'
                : 'bg-transparent text-black/60 border-black/20 hover:border-black/40'
            }`}
          >
            {t.collection.bridal}
          </button>
          <button
            onClick={() => setCategory('evening')}
            className={`font-mono text-xs tracking-[0.2em] px-6 py-2 rounded-full border transition-all duration-300 ${
              category === 'evening'
                ? 'bg-black text-white border-black'
                : 'bg-transparent text-black/60 border-black/20 hover:border-black/40'
            }`}
          >
            {t.collection.evening}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {dresses.map((dress, index) => (
            <div
              key={`${category}-${index}`}
              className={`group relative overflow-hidden cursor-pointer transition-all duration-700 ${
                visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
              onClick={() => setSelectedDress(index)}
            >
              <div className="aspect-[2/3] overflow-hidden bg-neutral-100">
                <img
                  src={dress.src}
                  alt={dress.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                <div className="liquid-glass rounded-lg p-3 md:p-4">
                  <p className="font-display text-sm md:text-base text-black font-semibold">
                    {dress.name}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <ZoomIn className="w-3 h-3 text-black/60" />
                    <span className="font-mono text-[10px] tracking-[0.15em] text-black/60">
                      {lang === 'en' ? 'View' : 'عرض'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Dialog */}
      <Dialog
        open={selectedDress !== null}
        onOpenChange={() => setSelectedDress(null)}
      >
        <DialogContent className="max-w-4xl w-[95vw] p-0 bg-white border-none overflow-hidden">
          <DialogTitle className="sr-only">
            {selectedDress !== null ? dresses[selectedDress].name : 'Dress'}
          </DialogTitle>
          {selectedDress !== null && (
            <div className="relative">
              <img
                src={dresses[selectedDress].src}
                alt={dresses[selectedDress].name}
                className="w-full max-h-[80vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                <p className="font-display text-xl md:text-2xl text-white font-semibold">
                  {dresses[selectedDress].name}
                </p>
                <p className="font-mono text-[10px] tracking-[0.2em] text-white/70 mt-1">
                  {category === 'bridal'
                    ? t.collection.bridal
                    : t.collection.evening}
                </p>
              </div>
              <button
                onClick={() => setSelectedDress(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
              >
                <X className="w-5 h-5 text-black" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
