import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/businessData';
import { SalonImage } from './SalonImage';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  const openLightbox = (index: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
    window.setTimeout(() => {
      triggerRef.current?.focus();
    }, 0);
  };

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length,
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length,
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    closeBtnRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex]);

  return (
    <section
      id="galerija"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFCF7] border-b border-[rgba(48,45,41,0.10)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#4F634F] mb-3">
              Galerija
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12] font-medium text-[#302D29]">
              Rami atmosfera ir priežiūros akimirkos
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5F5A52] max-w-[40ch]">
            Žemiau pateikiami iliustraciniai demonstraciniai vaizdai — jie nepriskiriami tikrajam salonui ir prieš viešinimą pakeičiami savininko nuotraukomis.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => openLightbox(idx, e.currentTarget)}
              aria-label={`Padidinti nuotrauką: ${item.title}`}
              className="group text-left salon-card overflow-hidden flex flex-col transition-colors hover:border-[rgba(48,45,41,0.26)] cursor-pointer focus-visible:outline-offset-2"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE8DB]">
                <SalonImage
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FFFCF7]/95 text-[#302D29] border border-[rgba(48,45,41,0.14)] opacity-90 group-hover:opacity-100 transition-opacity"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="px-5 py-4 flex items-baseline justify-between gap-3">
                <span className="font-editorial text-lg font-medium text-[#302D29]">
                  {item.title}
                </span>
                <span className="text-xs text-[#5F5A52] shrink-0">
                  {item.isIllustrative ? 'Iliustracinė' : 'Salono'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Dialog */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Nuotraukos peržiūra: ${activeItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#302D29]/82 p-4 sm:p-6"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl rounded-[24px] bg-[#FFFCF7] border border-[rgba(48,45,41,0.16)] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[rgba(48,45,41,0.10)]">
              <div>
                <p className="font-editorial text-xl font-medium text-[#302D29]">
                  {activeItem.title}
                </p>
                <p className="text-xs text-[#5F5A52] tabular-nums mt-0.5">
                  {activeIndex + 1} / {GALLERY_ITEMS.length} · {activeItem.caption}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Uždaryti nuotrauką"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[rgba(48,45,41,0.16)] bg-[#F8F3EA] hover:bg-[#EFE8DB] text-[#302D29] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[4/3] max-h-[68vh] w-full bg-[#EFE8DB] flex items-center justify-center">
              <SalonImage
                src={activeItem.src}
                alt={activeItem.alt}
                width={activeItem.width}
                height={activeItem.height}
                loading="eager"
                fallbackTitle={activeItem.title}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Ankstesnė nuotrauka"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFCF7]/95 hover:bg-[#FFFCF7] text-[#302D29] border border-[rgba(48,45,41,0.18)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Kita nuotrauka"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#FFFCF7]/95 hover:bg-[#FFFCF7] text-[#302D29] border border-[rgba(48,45,41,0.18)] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
