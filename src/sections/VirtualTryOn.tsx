import { useState, useRef, useEffect, useCallback } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import { translations } from '@/data/translations';
import { Camera, Loader2, Sparkles, RefreshCw, X } from 'lucide-react';

interface Dress {
  src: string;
  name: string;
  category: 'bridal' | 'evening';
}

export default function VirtualTryOn() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [visible, setVisible] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedDress, setSelectedDress] = useState<Dress | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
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

  const dresses: Dress[] = [
    { src: '/dresses/wedding-1.jpg', name: translations.en.collection.dressNames.wedding[0], category: 'bridal' },
    { src: '/dresses/wedding-2.jpg', name: translations.en.collection.dressNames.wedding[1], category: 'bridal' },
    { src: '/dresses/wedding-3.jpg', name: translations.en.collection.dressNames.wedding[2], category: 'bridal' },
    { src: '/dresses/evening-1.jpg', name: translations.en.collection.dressNames.evening[0], category: 'evening' },
    { src: '/dresses/evening-3.jpg', name: translations.en.collection.dressNames.evening[2], category: 'evening' },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setGeneratedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = useCallback(async () => {
    if (!selectedDress) return;
    setIsGenerating(true);
    // Simulate AI generation delay - in production, this would call an AI image generation API
    await new Promise((resolve) => setTimeout(resolve, 2500));
    // For demo: show the selected dress as the try-on result
    // In production with a real AI backend, this would be the generated composite image
    setGeneratedImage(selectedDress.src);
    setIsGenerating(false);
  }, [selectedDress]);

  const resetAll = () => {
    setUploadedImage(null);
    setSelectedDress(null);
    setGeneratedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section
      ref={sectionRef}
      id="tryon"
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
            {t.tryOn.label}
          </span>
          <h2 className="font-display text-3xl md:text-6xl font-semibold text-black tracking-tight mb-4">
            {t.tryOn.title}
          </h2>
          <p className="font-display text-base md:text-lg text-black/60 max-w-2xl mx-auto">
            {t.tryOn.description}
          </p>
        </div>

        {/* Main Try-On Area */}
        <div
          className={`transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {!generatedImage ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Area */}
              <div className="bg-white rounded-lg p-6 md:p-8 border border-black/5">
                <h3 className="font-display text-lg md:text-xl font-semibold text-black mb-4">
                  {t.tryOn.upload}
                </h3>

                {!uploadedImage ? (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full aspect-[3/4] max-h-[400px] border-2 border-dashed border-black/20 rounded-lg flex flex-col items-center justify-center gap-4 hover:border-black/40 transition-colors group"
                  >
                    <Camera className="w-10 h-10 text-black/30 group-hover:text-black/50 transition-colors" />
                    <span className="font-mono text-xs tracking-[0.15em] text-black/40 group-hover:text-black/60 transition-colors">
                      {lang === 'en' ? 'Click to upload photo' : 'اضغطي لرفع الصورة'}
                    </span>
                    <span className="font-mono text-[10px] tracking-[0.1em] text-black/30 text-center max-w-[200px]">
                      {t.tryOn.tips}
                    </span>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </button>
                ) : (
                  <div className="relative">
                    <img
                      src={uploadedImage}
                      alt="Uploaded"
                      className="w-full aspect-[3/4] max-h-[400px] object-cover rounded-lg"
                    />
                    <button
                      onClick={() => {
                        setUploadedImage(null);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                    >
                      <X className="w-4 h-4 text-black" />
                    </button>
                  </div>
                )}
              </div>

              {/* Dress Selection */}
              <div className="bg-white rounded-lg p-6 md:p-8 border border-black/5">
                <h3 className="font-display text-lg md:text-xl font-semibold text-black mb-4">
                  {t.tryOn.selectDress}
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {dresses.map((dress, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedDress(dress)}
                      className={`relative aspect-[2/3] rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        selectedDress?.src === dress.src
                          ? 'border-black ring-2 ring-black/20'
                          : 'border-transparent hover:border-black/20'
                      }`}
                    >
                      <img
                        src={dress.src}
                        alt={dress.name}
                        className="w-full h-full object-cover"
                      />
                      {selectedDress?.src === dress.src && (
                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                          <Sparkles className="w-6 h-6 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                {/* Generate Button */}
                <button
                  onClick={handleGenerate}
                  disabled={!selectedDress || isGenerating}
                  className={`w-full font-mono text-xs tracking-[0.2em] py-4 rounded-full transition-all duration-500 flex items-center justify-center gap-2 ${
                    selectedDress && !isGenerating
                      ? 'bg-black text-white hover:bg-black/80'
                      : 'bg-black/10 text-black/30 cursor-not-allowed'
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t.tryOn.generating}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      {t.tryOn.generate}
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Result */
            <div className="bg-white rounded-lg p-6 md:p-8 border border-black/5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg md:text-xl font-semibold text-black">
                  {t.tryOn.result}
                </h3>
                <button
                  onClick={resetAll}
                  className="font-mono text-xs tracking-[0.15em] text-black/60 hover:text-black flex items-center gap-1 transition-colors"
                >
                  <RefreshCw className="w-3 h-3" />
                  {t.tryOn.tryAnother}
                </button>
              </div>
              <div className="max-w-md mx-auto">
                <img
                  src={generatedImage}
                  alt="Virtual Try-On Result"
                  className="w-full aspect-[2/3] object-cover rounded-lg"
                />
              </div>
              <div className="text-center mt-6">
                <a
                  href="https://wa.me/96170940665"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-mono text-xs tracking-[0.2em] bg-black text-white px-8 py-3 rounded-full hover:bg-black/80 transition-colors"
                >
                  {lang === 'en' ? 'Inquire About This Dress' : 'استفسري عن هذا الفستان'}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
