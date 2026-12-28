import { VISIT_STEPS } from '../data/businessData';

export function AboutSection() {
  return (
    <section
      id="apie-mus"
      className="py-16 sm:py-20 lg:py-24 bg-[#FFFCF7] border-t border-b border-[rgba(48,45,41,0.10)]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#4F634F] mb-3">
              Apie kirpyklą
            </p>
            <h2 className="font-editorial text-[clamp(2rem,3.4vw,2.8rem)] leading-[1.12] font-medium text-[#302D29]">
              Dėmesys, ramus tempas ir pagarba augintiniui
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-[1.72] text-[#5F5A52]">
            <p className="text-[#302D29]">
              Kiekvienas augintinis į kirpyklą atvyksta su savo charakteriu, patirtimi ir poreikiais. Mums svarbiausia, kad priežiūra vyktų be skubos, atsižvelgiant į gyvūno kūno kalbą ir savijautą kiekviename žingsnyje.
            </p>
            <p>
              Prieš pradedant procedūrą ramiai aptariame kailio būklę, šeimininko lūkesčius ir individualų priežiūros planą — ar tai būtų reguliarus iššukavimas, švelnios maudynės, higieninė priežiūra, ar praktiškas kirpimas kasdieniam patogumui.
            </p>
            <p>
              Jei jūsų augintinis yra jautresnis, pirmą kartą lankosi kirpykloje ar nemėgsta tam tikrų garsų, pasakykite apie tai iš anksto. Tai leidžia pasirinkti švelnesnį tempą ir skirti laiko pažinčiai.
            </p>
          </div>
        </div>

        {/* 3-step visit process */}
        <div className="mt-16 pt-12 border-t border-[rgba(48,45,41,0.12)]">
          <p className="text-sm font-medium text-[#4F634F] mb-8">
            Kaip vyksta vizitas
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {VISIT_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col gap-3">
                <span className="font-editorial text-3xl text-[#879C86] tabular-nums leading-none">
                  {step.number}
                </span>
                <h3 className="font-editorial text-xl font-medium text-[#302D29]">
                  {step.title}
                </h3>
                <p className="text-sm leading-[1.68] text-[#5F5A52]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
