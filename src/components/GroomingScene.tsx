import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { RotateCcw, MoveHorizontal } from 'lucide-react';
import { COAT_PROFILES, CoatTypeId } from '../data/businessData';
import { PuppyFallbackIllustration } from './PuppyFallbackIllustration';

const Puppy3DCanvas = lazy(() => import('./Puppy3DCanvas'));

const COAT_IDS: CoatTypeId[] = ['short', 'long', 'dense'];

export function GroomingScene() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [coatType, setCoatType] = useState<CoatTypeId>('long');
  const [resetSignal, setResetSignal] = useState(0);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [fallbackReason, setFallbackReason] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          setShouldLoad3D(true);
        }
      },
      { rootMargin: '220px 0px', threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const profile = COAT_PROFILES[coatType];

  return (
    <section
      id="kailio-gidas"
      ref={sectionRef}
      className="py-16 sm:py-20 lg:py-24 border-b border-[rgba(48,45,41,0.10)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[#4F634F] mb-3">
              Interaktyvus 3D kailio gidas
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.85rem)] leading-[1.12] font-medium text-[#302D29]">
              Susipažinkite su kailio tipais ir jų priežiūra
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5F5A52] max-w-[38ch]">
            Pasukite 3D šuniuko modelį pele arba pirštu ir palyginkite, kaip skiriasi trumpo, ilgo bei tankaus kailio priežiūros ypatumai.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Interactive 3D Viewport Frame */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-[28px] border border-[rgba(48,45,41,0.12)] bg-[#F3ECE0] flex flex-col min-h-[360px] sm:min-h-[440px]">
            <div className="relative flex-1 w-full">
              {fallbackReason ? (
                <PuppyFallbackIllustration coatType={coatType} reason={fallbackReason} />
              ) : shouldLoad3D ? (
                <Suspense
                  fallback={
                    <PuppyFallbackIllustration
                      coatType={coatType}
                      reason="Įkeliamas interaktyvus 3D vaizdas..."
                    />
                  }
                >
                  <Puppy3DCanvas
                    coatType={coatType}
                    resetSignal={resetSignal}
                    reducedMotion={reducedMotion}
                    isVisible={isVisible}
                    onWebGLUnavailable={(reason) => setFallbackReason(reason)}
                  />
                </Suspense>
              ) : (
                <PuppyFallbackIllustration coatType={coatType} />
              )}
            </div>

            {/* Clean non-overlapping bottom dock over solid surface (no backdrop-blur over WebGL) */}
            <div className="px-4 py-3 bg-[#FFFCF7] border-t border-[rgba(48,45,41,0.10)] flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs text-[#5F5A52]">
                <MoveHorizontal className="w-4 h-4 text-[#4F634F]" aria-hidden="true" />
                <span>Tempkite, kad pasuktumėte · slinkite priartinimui</span>
              </span>

              {!fallbackReason && (
                <button
                  type="button"
                  onClick={() => setResetSignal((prev) => prev + 1)}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full border border-[rgba(48,45,41,0.18)] bg-[#F8F3EA] hover:bg-[#EFE8DB] text-xs font-medium text-[#302D29] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Atkurti vaizdą</span>
                </button>
              )}
            </div>
          </div>

          {/* Coat Type Selector & Educational Info Panel */}
          <div className="lg:col-span-5 salon-card p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#5F5A52] mb-3">
                Pasirinkite kailio tipą
              </p>

              <div
                role="tablist"
                aria-label="Kailio tipo pasirinkimas"
                className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#F8F3EA] border border-[rgba(48,45,41,0.08)]"
              >
                {COAT_IDS.map((id) => {
                  const isActive = coatType === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setCoatType(id)}
                      className={`min-h-[42px] px-3 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isActive
                          ? 'bg-[#FFFCF7] text-[#302D29] border border-[rgba(48,45,41,0.14)] shadow-[0_2px_8px_rgba(48,45,41,0.05)]'
                          : 'text-[#5F5A52] hover:text-[#302D29] border border-transparent'
                      }`}
                    >
                      {COAT_PROFILES[id].label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7" role="tabpanel" aria-label={`${profile.label} kailio priežiūra`}>
                <div className="flex items-center gap-2.5 mb-2">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-[rgba(48,45,41,0.2)] shrink-0"
                    style={{ backgroundColor: profile.previewColor }}
                    aria-hidden="true"
                  />
                  <h3 className="font-editorial text-2xl font-medium text-[#302D29]">
                    {profile.label} kailis
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-[1.68] text-[#5F5A52]">
                  {profile.summary}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#302D29]">
                  {profile.rhythm}
                </p>

                <ul className="mt-5 pt-5 border-t border-[rgba(48,45,41,0.10)] space-y-2.5 text-sm leading-[1.6] text-[#5F5A52]">
                  {profile.tips.map((tip) => (
                    <li key={tip} className="flex gap-2.5">
                      <span className="text-[#4F634F] font-semibold shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-[rgba(48,45,41,0.10)] text-xs leading-relaxed text-[#5F5A52]">
              {profile.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
