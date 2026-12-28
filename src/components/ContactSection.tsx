import { ExternalLink, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_DATA } from '../data/businessData';

interface ContactSectionProps {
  onOpenBooking: (triggerEl?: HTMLElement | null) => void;
}

export function ContactSection({ onOpenBooking }: ContactSectionProps) {
  return (
    <section
      id="kontaktai"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFCF7]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#4F634F] mb-3">
              Kontaktai
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12] font-medium text-[#302D29]">
              Susisiekime dėl vizito laiko
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#5F5A52]">
              {BUSINESS_DATA.scheduleNote}. Jei neatsiliepiame iš karto, greičiausiai tuo metu dirbame su augintiniu — parašykite SMS arba žinutę per Facebook.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={(e) => onOpenBooking(e.currentTarget)}
                className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full bg-[#8F4D36] hover:bg-[#7A402C] text-[#FFFCF7] text-sm font-medium whitespace-nowrap transition-colors cursor-pointer"
              >
                Pateikti užklausą
              </button>

              <a
                href={BUSINESS_DATA.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full border border-[rgba(48,45,41,0.20)] bg-[#F8F3EA] hover:bg-[#EFE8DB] text-[#302D29] text-sm font-medium whitespace-nowrap transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#4F634F]" aria-hidden="true" />
                <span>Rašyti per Facebook</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#5F5A52]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 salon-card p-6 sm:p-8 divide-y divide-[rgba(48,45,41,0.10)]">
            <div className="pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#5F5A52] mb-1">Telefonas</p>
                <a
                  href={BUSINESS_DATA.phoneHref}
                  className="font-editorial text-2xl sm:text-3xl text-[#302D29] hover:text-[#8F4D36] transition-colors tabular-nums"
                >
                  {BUSINESS_DATA.phoneDisplay}
                </a>
              </div>
              <a
                href={BUSINESS_DATA.phoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full bg-[#E9EEE8] hover:bg-[#DAE4D8] text-[#302D29] text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
              >
                <Phone className="w-4 h-4 text-[#4F634F]" aria-hidden="true" />
                <span>Skambinti</span>
              </a>
            </div>

            <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#5F5A52] mb-1">Miestas ir žemėlapis</p>
                <p className="text-base font-medium text-[#302D29]">
                  {BUSINESS_DATA.addressNote}
                </p>
              </div>
              <a
                href={BUSINESS_DATA.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2 rounded-full border border-[rgba(48,45,41,0.18)] bg-[#FFFCF7] hover:bg-[#F8F3EA] text-[#302D29] text-sm font-medium whitespace-nowrap shrink-0 transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#8F4D36]" aria-hidden="true" />
                <span>Ieškoti žemėlapyje</span>
              </a>
            </div>

            <div className="pt-6">
              <p className="text-xs font-medium text-[#5F5A52] mb-1">
                Svarbi pastaba apie demonstraciją
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#5F5A52]">
                Tai svetainės atnaujinimo demonstracija. Prieš viešinimą reikalingas savininko patvirtinimas dėl tikslaus adreso, darbo laiko, paslaugų katalogo, kačių priežiūros teikimo, pateikto įvertinimo ({BUSINESS_DATA.rating.score} / {BUSINESS_DATA.rating.maxScore}, {BUSINESS_DATA.rating.reviewsCount} atsiliepimai) šaltinio bei tikrų nuotraukų.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
