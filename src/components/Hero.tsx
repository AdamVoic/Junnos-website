import { ArrowRight, Phone } from 'lucide-react';
import { BUSINESS_DATA } from '../data/businessData';
import { SalonImage } from './SalonImage';

interface HeroProps {
  onOpenBooking: (triggerEl?: HTMLElement | null) => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="pradzia"
      className="pt-8 pb-16 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left editorial copy column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#4F634F] mb-4">
              {BUSINESS_DATA.name} · {BUSINESS_DATA.city}
            </p>

            <h1 className="font-editorial text-[clamp(2.35rem,4.6vw,3.85rem)] leading-[1.08] tracking-[-0.02em] font-medium text-[#302D29]">
              {BUSINESS_DATA.hero.headline}
            </h1>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-[#5F5A52] max-w-[44ch]">
              {BUSINESS_DATA.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={(e) => onOpenBooking(e.currentTarget)}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-[#8F4D36] hover:bg-[#7A402C] text-[#FFFCF7] text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
              >
                <span>Registruotis vizitui</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={BUSINESS_DATA.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[rgba(48,45,41,0.20)] bg-[#FFFCF7] hover:bg-[#EFE8DB] text-[#302D29] text-sm font-medium whitespace-nowrap transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#4F634F]" aria-hidden="true" />
                <span>Skambinti</span>
              </a>
            </div>

            {/* Quiet unboxed metadata line */}
            <div className="mt-9 pt-6 border-t border-[rgba(48,45,41,0.12)] flex flex-col gap-1.5 text-sm text-[#5F5A52]">
              <p className="tabular-nums text-[#302D29]">
                <span className="font-semibold">
                  {BUSINESS_DATA.rating.score} iš {BUSINESS_DATA.rating.maxScore}
                </span>
                <span aria-hidden="true" className="mx-2 text-[#879C86]">·</span>
                <span>{BUSINESS_DATA.rating.reviewsCount} atsiliepimai</span>
              </p>
              <p className="text-xs text-[#5F5A52]">
                {BUSINESS_DATA.rating.sourceStatus} · {BUSINESS_DATA.scheduleNote}
              </p>
            </div>
          </div>

          {/* Right large authentic editorial photograph */}
          <div className="lg:col-span-7 flex flex-col">
            <figure className="relative flex-1 overflow-hidden rounded-[28px] border border-[rgba(48,45,41,0.10)] bg-[#EFE8DB] min-h-[280px] sm:min-h-[380px] lg:min-h-[460px]">
              <SalonImage
                src={BUSINESS_DATA.hero.image}
                alt={BUSINESS_DATA.hero.imageAlt}
                width={BUSINESS_DATA.hero.imageWidth}
                height={BUSINESS_DATA.hero.imageHeight}
                loading="eager"
                decoding="sync"
                fallbackTitle="Junnos gyvūnų kirpykla — iliustracinis vaizdas"
                className="w-full h-full object-cover object-center"
              />
              <figcaption className="sr-only">
                Iliustracinė demonstracinė šuns priežiūros nuotrauka.
              </figcaption>
            </figure>
            <p className="mt-2.5 text-xs text-[#5F5A52] text-right">
              Iliustracinė demonstracinė nuotrauka — prieš viešinimą keičiama tikra salono nuotrauka.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
