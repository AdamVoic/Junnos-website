import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_DATA } from '../data/businessData';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenBooking: (triggerEl?: HTMLElement | null) => void;
}

export function Header({ onOpenBooking }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FFFCF7]/95 border-b border-[rgba(48,45,41,0.12)] shadow-[0_4px_20px_rgba(48,45,41,0.04)]'
          : 'bg-[#F8F3EA]/95 border-b border-[rgba(48,45,41,0.08)]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[76px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark & single-line wordmark */}
        <a
          href="#pradzia"
          className="flex items-center gap-2.5 text-[#302D29] whitespace-nowrap shrink-0 rounded-xl focus-visible:outline-offset-4"
        >
          <BrandLogo className="w-9 h-9 shrink-0" />
          <span className="font-editorial text-xl font-medium tracking-tight">
            {BUSINESS_DATA.shortName}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Pagrindinė navigacija"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5F5A52]"
        >
          {BUSINESS_DATA.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#302D29] border-b border-transparent hover:border-[#879C86] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => onOpenBooking(e.currentTarget)}
            className="hidden sm:inline-flex items-center justify-center min-h-[42px] px-5 py-2.5 rounded-full bg-[#8F4D36] hover:bg-[#7A402C] text-[#FFFCF7] text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Registruotis
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[rgba(48,45,41,0.16)] bg-[#FFFCF7] text-[#302D29] hover:bg-[#EFE8DB] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobilioji navigacija"
          className="lg:hidden border-t border-[rgba(48,45,41,0.12)] bg-[#FFFCF7] px-4 py-5"
        >
          <ul className="flex flex-col gap-1">
            {BUSINESS_DATA.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="flex items-center min-h-[44px] px-3 rounded-xl text-base font-medium text-[#302D29] hover:bg-[#F8F3EA] transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-[rgba(48,45,41,0.10)] flex flex-col gap-2.5">
            <button
              type="button"
              onClick={(e) => {
                setMenuOpen(false);
                onOpenBooking(e.currentTarget);
              }}
              className="w-full min-h-[46px] px-5 py-3 rounded-full bg-[#8F4D36] hover:bg-[#7A402C] text-[#FFFCF7] text-sm font-medium transition-colors cursor-pointer"
            >
              Registruotis vizitui
            </button>
            <a
              href={BUSINESS_DATA.phoneHref}
              onClick={handleLinkClick}
              className="w-full inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-full border border-[rgba(48,45,41,0.18)] text-[#302D29] text-sm font-medium hover:bg-[#F8F3EA] transition-colors tabular-nums"
            >
              {BUSINESS_DATA.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
