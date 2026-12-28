import { ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/businessData';
import { SalonImage } from './SalonImage';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, triggerEl?: HTMLElement | null) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="paslaugos"
      className="py-16 sm:py-20 lg:py-24 border-t border-[rgba(48,45,41,0.10)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#4F634F] mb-3">
              Siūlomų paslaugų katalogas
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.12] font-medium text-[#302D29]">
              Priežiūra pagal kiekvieno augintinio kailį
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5F5A52] max-w-[40ch]">
            Katalogas ir paslaugų aprašymai parengti demonstracijai — prieš realų viešinimą jie tikrinami ir patvirtinami su savininku. Kainos ir trukmė derinamos individualiai.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              className="salon-card overflow-hidden flex flex-col justify-between transition-colors hover:border-[rgba(48,45,41,0.24)]"
            >
              <div>
                {service.image ? (
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#EFE8DB] border-b border-[rgba(48,45,41,0.08)]">
                    <SalonImage
                      src={service.image}
                      alt={service.imageAlt ?? service.title}
                      width={800}
                      height={600}
                      loading="lazy"
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="px-6 pt-6 pb-2">
                    <p className="text-xs font-medium text-[#4F634F] tabular-nums">
                      {service.index} · Švelni kasdienė higiena
                    </p>
                  </div>
                )}

                <div className="p-6 pb-4">
                  <div className="flex items-baseline gap-2.5 text-xs text-[#5F5A52] mb-2">
                    {service.image && (
                      <span className="tabular-nums font-medium text-[#4F634F]">
                        {service.index}
                      </span>
                    )}
                    {service.needsConfirmation && service.confirmationNote && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#8F4D36]">
                          {service.confirmationNote}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="font-editorial text-[1.4rem] leading-[1.22] font-medium text-[#302D29]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.65] text-[#5F5A52]">
                    {service.shortDescription}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-[#5F5A52]">
                    {service.details}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 flex items-center justify-between border-t border-[rgba(48,45,41,0.08)] mt-2">
                <span className="text-xs text-[#5F5A52]">
                  {service.needsConfirmation ? 'Teikiama patvirtinus' : 'Derinama individualiai'}
                </span>
                <button
                  type="button"
                  onClick={(e) => onSelectService(service.title, e.currentTarget)}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full text-sm font-medium text-[#8F4D36] hover:bg-[#F4E7E1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Pasiteirauti</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
