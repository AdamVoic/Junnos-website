import { BUSINESS_DATA } from '../data/businessData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#F8F3EA] border-t border-[rgba(48,45,41,0.12)] pt-12 pb-24 lg:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[rgba(48,45,41,0.10)]">
          <div className="md:col-span-5">
            <a href="#pradzia" className="inline-flex items-center gap-2.5 text-[#302D29]">
              <BrandLogo className="w-9 h-9 shrink-0" />
              <span className="font-editorial text-xl font-medium">
                {BUSINESS_DATA.name}
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#5F5A52] max-w-sm">
              Rūpestinga augintinių priežiūra Alytuje. {BUSINESS_DATA.scheduleNote}.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#4F634F] mb-3">Navigacija</p>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-[#5F5A52]">
              {BUSINESS_DATA.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#302D29] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#4F634F] mb-3">Kontaktai</p>
            <ul className="space-y-2 text-sm text-[#5F5A52]">
              <li>
                <a
                  href={BUSINESS_DATA.phoneHref}
                  className="text-[#302D29] font-medium hover:text-[#8F4D36] transition-colors tabular-nums"
                >
                  {BUSINESS_DATA.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_DATA.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#302D29] transition-colors"
                >
                  Facebook puslapis
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_DATA.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#302D29] transition-colors"
                >
                  {BUSINESS_DATA.city}, {BUSINESS_DATA.country}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5F5A52]">
          <p>© {new Date().getFullYear()} {BUSINESS_DATA.name}. Svetainės demonstracija.</p>
          <p>Logotipas ir dalis nuotraukų yra iliustraciniai — keičiami prieš viešinimą.</p>
        </div>
      </div>
    </footer>
  );
}
