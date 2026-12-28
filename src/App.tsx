import { useCallback, useRef, useState } from 'react';
import { Calendar, Phone } from 'lucide-react';
import { BUSINESS_DATA, SERVICES_LIST } from './data/businessData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { GroomingScene } from './components/GroomingScene';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>(SERVICES_LIST[0].title);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const handleOpenBooking = useCallback((triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setBookingOpen(true);
  }, []);

  const handleSelectService = useCallback((serviceTitle: string, triggerEl?: HTMLElement | null) => {
    setSelectedService(serviceTitle);
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setBookingOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingOpen(false);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EA] text-[#302D29]">
      <Header onOpenBooking={handleOpenBooking} />

      <main className="flex-1">
        <Hero onOpenBooking={handleOpenBooking} />
        <ServicesSection onSelectService={handleSelectService} />
        <AboutSection />
        <GroomingScene />
        <Gallery />
        <FAQ />
        <ContactSection onOpenBooking={handleOpenBooking} />
      </main>

      <Footer />

      {/* Compact fixed mobile action bar (<= 15% viewport height combined with header) */}
      <div
        aria-label="Greitieji veiksmai"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#FFFCF7]/98 border-t border-[rgba(48,45,41,0.14)] px-3 py-2 shadow-[0_-4px_16px_rgba(48,45,41,0.06)]"
      >
        <div className="grid grid-cols-2 gap-2 max-w-md mx-auto">
          <a
            href={BUSINESS_DATA.phoneHref}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-full border border-[rgba(48,45,41,0.2)] bg-[#F8F3EA] text-[#302D29] text-sm font-medium whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#4F634F]" aria-hidden="true" />
            <span>Skambinti</span>
          </a>
          <button
            type="button"
            onClick={(e) => handleOpenBooking(e.currentTarget)}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-full bg-[#8F4D36] text-[#FFFCF7] text-sm font-medium whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-4 h-4" aria-hidden="true" />
            <span>Registruotis</span>
          </button>
        </div>
      </div>

      <BookingModal
        isOpen={bookingOpen}
        initialService={selectedService}
        onClose={handleCloseBooking}
      />
    </div>
  );
}
