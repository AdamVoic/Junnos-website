import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, MessageSquare, Phone, X } from 'lucide-react';
import {
  BUSINESS_DATA,
  PET_SPECIES_OPTIONS,
  SERVICES_LIST,
} from '../data/businessData';

interface BookingModalProps {
  isOpen: boolean;
  initialService: string;
  onClose: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  species: string;
  service: string;
  preferredDay: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  species?: string;
  service?: string;
  preferredDay?: string;
}

function validatePhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  // Supports Lithuanian (+3706..., 86..., 06...) and reasonable international numbers (7–15 digits)
  return /^\+?[0-9]{8,15}$/.test(cleaned);
}

export function BookingModal({
  isOpen,
  initialService,
  onClose,
}: BookingModalProps) {
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    species: PET_SPECIES_OPTIONS[0],
    service: initialService || SERVICES_LIST[0].title,
    preferredDay: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [smsDraft, setSmsDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync pre-selected service when opened from a service card
  useEffect(() => {
    if (!isOpen) return;
    setValues((prev) => ({
      ...prev,
      service: initialService || prev.service || SERVICES_LIST[0].title,
    }));
    setErrors({});
    setSmsDraft(null);
    setCopied(false);
  }, [isOpen, initialService]);

  // Focus first field, lock scroll, handle Escape & focus trap
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const smsHref = useMemo(() => {
    if (!smsDraft) return '';
    return `sms:${BUSINESS_DATA.smsNumber}?body=${encodeURIComponent(smsDraft)}`;
  }, [smsDraft]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Įrašykite savo vardą.';
    } else if (values.name.trim().length < 2) {
      next.name = 'Vardas turi būti bent iš 2 simbolių.';
    }

    if (!values.phone.trim()) {
      next.phone = 'Įrašykite telefono numerį.';
    } else if (!validatePhone(values.phone.trim())) {
      next.phone = 'Patikrinkite telefono numerio formatą (pvz., +370 679 06812).';
    }

    if (!values.species.trim()) {
      next.species = 'Pasirinkite augintinio rūšį.';
    }

    if (!values.service.trim()) {
      next.service = 'Pasirinkite norimą paslaugą.';
    }

    if (!values.preferredDay.trim()) {
      next.preferredDay = 'Nurodykite pageidaujamą dieną ar laikotarpį.';
    }

    return next;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSmsDraft(null);
      return;
    }

    const lines = [
      'Sveiki, norėčiau pasiteirauti dėl vizito Junnos gyvūnų kirpykloje.',
      `Vardas: ${values.name.trim()}`,
      `Tel.: ${values.phone.trim()}`,
      `Augintinis: ${values.species.trim()}`,
      `Paslauga: ${values.service.trim()}`,
      `Pageidaujama diena: ${values.preferredDay.trim()}`,
    ];

    if (values.message.trim()) {
      lines.push(`Žinutė: ${values.message.trim()}`);
    }

    setSmsDraft(lines.join('\n'));
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!smsDraft) return;
    try {
      await navigator.clipboard.writeText(smsDraft);
      setCopied(true);
    } catch {
      // Fallback selection copy without alerts
      const textarea = document.createElement('textarea');
      textarea.value = smsDraft;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const handleResetDraft = () => {
    setSmsDraft(null);
    setCopied(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      aria-describedby="booking-modal-description"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#302D29]/65 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto rounded-[24px] bg-[#FFFCF7] border border-[rgba(48,45,41,0.14)] shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(48,45,41,0.10)]">
          <div>
            <p className="text-xs font-medium text-[#4F634F] mb-1">
              {BUSINESS_DATA.name} · {BUSINESS_DATA.city}
            </p>
            <h2
              id="booking-modal-title"
              className="font-editorial text-2xl sm:text-[1.85rem] leading-tight font-medium text-[#302D29]"
            >
              Registracijos užklausa
            </h2>
            <p
              id="booking-modal-description"
              className="mt-1.5 text-xs sm:text-sm text-[#5F5A52] leading-relaxed"
            >
              Užpildę formą matysite paruoštą SMS žinutę į numerį {BUSINESS_DATA.phoneDisplay}. Duomenys naršyklėje nesaugomi ir niekur automatiškai nesiunčiami.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Uždaryti registracijos langą"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(48,45,41,0.16)] bg-[#F8F3EA] hover:bg-[#EFE8DB] text-[#302D29] shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {!smsDraft ? (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-name"
                  className="block text-sm font-medium text-[#302D29] mb-1.5"
                >
                  Vardas <span className="text-[#8F4D36]" aria-hidden="true">*</span>
                </label>
                <input
                  ref={firstInputRef}
                  id="booking-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => setValues((p) => ({ ...p, name: e.target.value }))}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  placeholder="Pvz., Agnė"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F8F3EA] border border-[rgba(48,45,41,0.18)] text-sm text-[#302D29] placeholder:text-[#5F5A52]/70"
                />
                {errors.name && (
                  <p id="booking-name-error" role="alert" className="mt-1 text-xs font-medium text-[#8F4D36]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-medium text-[#302D29] mb-1.5"
                >
                  Telefono numeris <span className="text-[#8F4D36]" aria-hidden="true">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={values.phone}
                  onChange={(e) => setValues((p) => ({ ...p, phone: e.target.value }))}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  placeholder="+370 600 00000"
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F8F3EA] border border-[rgba(48,45,41,0.18)] text-sm text-[#302D29] placeholder:text-[#5F5A52]/70 tabular-nums"
                />
                {errors.phone && (
                  <p id="booking-phone-error" role="alert" className="mt-1 text-xs font-medium text-[#8F4D36]">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="booking-species"
                  className="block text-sm font-medium text-[#302D29] mb-1.5"
                >
                  Augintinio rūšis <span className="text-[#8F4D36]" aria-hidden="true">*</span>
                </label>
                <select
                  id="booking-species"
                  required
                  value={values.species}
                  onChange={(e) => setValues((p) => ({ ...p, species: e.target.value }))}
                  aria-invalid={Boolean(errors.species)}
                  aria-describedby={errors.species ? 'booking-species-error' : undefined}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F8F3EA] border border-[rgba(48,45,41,0.18)] text-sm text-[#302D29]"
                >
                  {PET_SPECIES_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.species && (
                  <p id="booking-species-error" role="alert" className="mt-1 text-xs font-medium text-[#8F4D36]">
                    {errors.species}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-sm font-medium text-[#302D29] mb-1.5"
                >
                  Norima paslauga <span className="text-[#8F4D36]" aria-hidden="true">*</span>
                </label>
                <select
                  id="booking-service"
                  required
                  value={values.service}
                  onChange={(e) => setValues((p) => ({ ...p, service: e.target.value }))}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'booking-service-error' : undefined}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F8F3EA] border border-[rgba(48,45,41,0.18)] text-sm text-[#302D29]"
                >
                  {SERVICES_LIST.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title}
                      {srv.needsConfirmation ? ' (patvirtinama atskirai)' : ''}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="booking-service-error" role="alert" className="mt-1 text-xs font-medium text-[#8F4D36]">
                    {errors.service}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="booking-day"
                className="block text-sm font-medium text-[#302D29] mb-1.5"
              >
                Pageidaujama diena <span className="text-[#8F4D36]" aria-hidden="true">*</span>
              </label>
              <input
                id="booking-day"
                type="text"
                required
                value={values.preferredDay}
                onChange={(e) => setValues((p) => ({ ...p, preferredDay: e.target.value }))}
                aria-invalid={Boolean(errors.preferredDay)}
                aria-describedby={errors.preferredDay ? 'booking-day-error' : 'booking-day-hint'}
                placeholder="Pvz., šią savaitę po 16 val. arba artimiausiu laiku"
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F8F3EA] border border-[rgba(48,45,41,0.18)] text-sm text-[#302D29] placeholder:text-[#5F5A52]/70"
              />
              <p id="booking-day-hint" className="mt-1 text-xs text-[#5F5A52]">
                Tikslus laikas derinamas individualiai — {BUSINESS_DATA.scheduleNote.toLowerCase()}.
              </p>
              {errors.preferredDay && (
                <p id="booking-day-error" role="alert" className="mt-1 text-xs font-medium text-[#8F4D36]">
                  {errors.preferredDay}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="booking-message"
                className="block text-sm font-medium text-[#302D29] mb-1.5"
              >
                Papildoma žinutė <span className="font-normal text-[#5F5A52]">(neprivaloma)</span>
              </label>
              <textarea
                id="booking-message"
                rows={3}
                value={values.message}
                onChange={(e) => setValues((p) => ({ ...p, message: e.target.value }))}
                placeholder="Trumpai apie augintinio veislę, kailio būklę ar jautrumą..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F3EA] border border-[rgba(48,45,41,0.18)] text-sm text-[#302D29] placeholder:text-[#5F5A52]/70 resize-y"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-xs text-[#5F5A52]">
                <span className="text-[#8F4D36]">*</span> Privalomi laukai
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#8F4D36] hover:bg-[#7A402C] text-[#FFFCF7] text-sm font-medium transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Paruošti SMS žinutę</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl bg-[#E9EEE8] border border-[rgba(79,99,79,0.22)] p-4 text-sm text-[#302D29] leading-relaxed">
              <p className="font-medium text-[#302D29]">
                SMS žinutės tekstas paruoštas peržiūrai — ji dar neišsiųsta.
              </p>
              <p className="mt-1 text-xs text-[#4F634F]">
                Patikrinkite tekstą, nukopijuokite arba atidarykite savo įrenginio žinučių programą. Vizitas patvirtinamas tik tada, kai kirpykla su jumis susisiekia.
              </p>
            </div>

            <div>
              <p className="text-xs font-medium text-[#5F5A52] mb-2">
                Gavėjas: <span className="text-[#302D29] tabular-nums">{BUSINESS_DATA.phoneDisplay}</span>
              </p>
              <pre className="whitespace-pre-wrap break-words font-sans text-sm leading-relaxed text-[#302D29] bg-[#F8F3EA] border border-[rgba(48,45,41,0.16)] rounded-2xl p-4">
                {smsDraft}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5">
              <a
                href={smsHref}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-[#8F4D36] hover:bg-[#7A402C] text-[#FFFCF7] text-sm font-medium transition-colors"
              >
                <MessageSquare className="w-4 h-4" aria-hidden="true" />
                <span>Atidaryti žinučių programą</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-[rgba(48,45,41,0.2)] bg-[#FFFCF7] hover:bg-[#EFE8DB] text-[#302D29] text-sm font-medium transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#4F634F]" aria-hidden="true" />
                    <span>Nukopijuota</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Kopijuoti tekstą</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-3 border-t border-[rgba(48,45,41,0.10)] flex flex-wrap items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={handleResetDraft}
                className="font-medium text-[#5F5A52] hover:text-[#302D29] underline underline-offset-4 cursor-pointer"
              >
                Redaguoti duomenis
              </button>
              <a
                href={BUSINESS_DATA.phoneHref}
                className="inline-flex items-center gap-1.5 font-medium text-[#4F634F] hover:text-[#302D29] tabular-nums"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Arba paskambinti: {BUSINESS_DATA.phoneDisplay}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
