export type CoatTypeId = 'short' | 'long' | 'dense';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDescription: string;
  details: string;
  image?: string;
  imageAlt?: string;
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  isIllustrative: boolean;
  /** Pakeiskite šį lauką tikros nuotraukos šaltiniu prieš viešinimą */
  replacementHint: string;
}

export interface CoatProfile {
  id: CoatTypeId;
  label: string;
  summary: string;
  rhythm: string;
  tips: string[];
  disclaimer: string;
  previewColor: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface VisitStep {
  number: string;
  title: string;
  description: string;
}

export const BUSINESS_DATA = {
  name: 'Junnos gyvūnų kirpykla',
  shortName: 'Junna',
  city: 'Alytus',
  country: 'Lietuva',
  phoneDisplay: '+370 679 06812',
  phoneHref: 'tel:+37067906812',
  smsNumber: '+37067906812',
  facebookUrl: 'https://www.facebook.com/junasunukirpeja',
  facebookHandle: 'facebook.com/junasunukirpeja',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Junnos+gyv%C5%ABn%C5%B3+kirpykla+Alytus',
  scheduleNote: 'Dėl vizito laiko susisiekite telefonu',
  addressNote: 'Alytus, Lietuva · Tikslus adresas derinamas prieš vizitą',
  /**
   * Užsakovo pateiktas įvertinimas — redaguojamas.
   * Prieš viešinimą būtina patvirtinti šaltinį ir aktualumą.
   */
  rating: {
    score: '4,8',
    maxScore: '5',
    reviewsCount: 65,
    sourceStatus: 'Pateiktas įvertinimas · tikrintinas prieš viešinimą',
  },
  hero: {
    eyebrow: 'Alytus · Rūpestinga priežiūra be skubos',
    headline: 'Rūpestinga augintinių priežiūra Alytuje',
    description:
      'Šilta, rami ir individualiai pritaikyta šunų kailio priežiūra. Kiekvieną vizitą pradedame nuo pažinties ir augintinio savijautos įvertinimo.',
    image: '/src/assets/images/hero_dog_grooming_1798465499881.jpg',
    imageAlt:
      'Iliustracinė nuotrauka: ramus šviesaus kailio šuo ant medinio stalo, švelniai šukuojamas natūraliu šepečiu šviesiame salone',
    imageWidth: 1200,
    imageHeight: 900,
  },
  navLinks: [
    { label: 'Pradžia', href: '#pradzia' },
    { label: 'Paslaugos', href: '#paslaugos' },
    { label: 'Apie mus', href: '#apie-mus' },
    { label: 'Galerija', href: '#galerija' },
    { label: 'DUK', href: '#duk' },
    { label: 'Kontaktai', href: '#kontaktai' },
  ],
} as const;

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'sunu-kirpimas',
    index: '01',
    title: 'Šunų kirpimas',
    shortDescription:
      'Modelinis arba praktiškas higieninis kirpimas, pritaikytas pagal veislės ypatybes, kailio būklę ir kasdienį patogumą.',
    details: 'Apimtis ir trukmė aptariama individualiai prieš vizitą.',
    image: '/src/assets/images/service_trimming_1798465501703.jpg',
    imageAlt:
      'Iliustracinė nuotrauka: švelnus pudelio kailio formavimas šukomis ir kirpimo žirklėmis šviesioje aplinkoje',
  },
  {
    id: 'maudymas-dziovinimas',
    index: '02',
    title: 'Maudymas ir džiovinimas',
    shortDescription:
      'Švelnus maudymas pagal kailio tipą pritaikytomis priemonėmis ir ramus, tolygus išdžiovinimas be nereikalingo streso.',
    details: 'Temperatūra ir džiovinimo tempas derinami pagal augintinio jautrumą.',
    image: '/src/assets/images/service_bath_drying_1798465500693.jpg',
    imageAlt:
      'Iliustracinė nuotrauka: po maudynių švelniu vaflinio lino rankšluosčiu apgaubtas mažas šuniukas',
  },
  {
    id: 'issukavimas',
    index: '03',
    title: 'Iššukavimas ir pavilnės priežiūra',
    shortDescription:
      'Kruopštus sąvėlų iššukavimas ir negyvo kailio pašalinimas, padedantis odai kvėpuoti ir palaikantis kailio lengvumą.',
    details: 'Ypač aktualu keičiantis sezonams bei tankų kailį turintiems šunims.',
    image: '/src/assets/images/gallery_salon_details_1798465501667.jpg',
    imageAlt:
      'Iliustracinė nuotrauka: natūralaus medžio šepečiai, šukos, sulankstytas lino rankšluostis ir matinis žalsvas buteliukas',
  },
  {
    id: 'higienine-prieziura',
    index: '04',
    title: 'Higieninė priežiūra',
    shortDescription:
      'Tvarkingas kailio patrumpinimas aplink akis, letenų pagalvėles ir kitas jautrias vietas patogesniam judėjimui ir švarai.',
    details: 'Galima derinti kaip atskirą trumpą vizitą arba viso komplekso dalį.',
  },
  {
    id: 'nagu-trumpinimas',
    index: '05',
    title: 'Nagų trumpinimas',
    shortDescription:
      'Atsargus ir ramus nagų patrumpinimas, padedantis palaikyti patogią eiseną ir apsaugantis letenas nuo užkliuvimo.',
    details: 'Trukmė priklauso nuo augintinio pasitikėjimo ir nagų spalvos.',
    image: '/src/assets/images/gallery_paw_care_1798465502048.jpg',
    imageAlt:
      'Iliustracinė nuotrauka: ramus šuo ilsisi ant šviesaus rankšluosčio, kol švelniai apžiūrima jo letena',
  },
  {
    id: 'kaciu-prieziura',
    index: '06',
    title: 'Kačių priežiūra',
    shortDescription:
      'Rami kailio priežiūra ir iššukavimas katėms — teikiama tik iš anksto suderinus ir patvirtinus individualiai.',
    details: 'Prieš registruojant katę, paslaugos galimybė patvirtinama telefonu.',
    image: '/src/assets/images/service_cat_care_1798465500959.jpg',
    imageAlt:
      'Iliustracinė nuotrauka: rami kreminė katė ilsisi ant lino pleduko, kol jos kailis švelniai šukuojamas medinėmis šukomis',
    needsConfirmation: true,
    confirmationNote: 'Atskirai patvirtinama paslauga',
  },
];

export const VISIT_STEPS: VisitStep[] = [
  {
    number: '01',
    title: 'Susisiekite',
    description:
      'Paskambinkite telefonu +370 679 06812, parašykite per Facebook arba paruoškite trumpą registracijos SMS žinutę šioje svetainėje.',
  },
  {
    number: '02',
    title: 'Aptarkime augintinio poreikius',
    description:
      'Trumpai pasitarsime dėl veislės, kailio būklės, augintinio jautrumo, norimos procedūros ir sutarsime tinkamiausią vizito laiką.',
  },
  {
    number: '03',
    title: 'Atvykite sutartu laiku',
    description:
      'Sutartu laiku ramiai pradėsime pažintį, kad procedūra jūsų augintiniui būtų kuo jaukesnė ir sklandesnė.',
  },
];

export const COAT_PROFILES: Record<CoatTypeId, CoatProfile> = {
  short: {
    id: 'short',
    label: 'Trumpas',
    summary:
      'Trumpas kailis greičiau džiūsta ir rečiau veliasi, tačiau jam taip pat naudingas reguliarus švelnus šukavimas, padedantis pašalinti iškritusius plaukus ir palaikyti tvarkingą odos higieną.',
    rhythm: 'Dažniausiai orientuojamasi į periodinį iššukavimą, maudymą pagal poreikį ir nagų trumpinimą.',
    tips: [
      'Švelnus guminis arba natūralių šerių šepetys namuose padeda sumažinti plaukų slinkimą.',
      'Verta reguliariai apžiūrėti letenų pagalvėles, ausis ir nagų ilgį.',
      'Maudymo priemones geriausia rinktis pagal odos jautrumą, vengiant per dažno plovimo.',
    ],
    disclaimer:
      'Tai bendro pobūdžio edukacinė vizualizacija, skirta kailio priežiūros principams suprasti. Ji neatstoja individualios kirpėjo ar veterinarijos specialisto konsultacijos.',
    previewColor: '#D6B898',
  },
  long: {
    id: 'long',
    label: 'Ilgas',
    summary:
      'Ilgas kailis lengviau susivelia ties ausimis, pažastimis, kaklu ir uodega, todėl svarbiausia — švelnus, nuoseklus šukavimas bei kruopštus išdžiovinimas po maudynių.',
    rhythm: 'Rekomenduojama reguliariai šukuoti namuose ir pagal kailio ilgį planuoti profilaktinius vizitus.',
    tips: [
      'Geriausia šukuoti sluoksniais, pradedant nuo plaukų galiukų ir kylant aukštyn.',
      'Po pasivaikščiojimų drėgnu oru naudinga švelniai nusausinti letenas ir pilvą.',
      'Trumpesnė higieninė zona aplink akis ir letenas padeda augintiniui jaustis patogiau.',
    ],
    disclaimer:
      'Tai bendro pobūdžio edukacinė vizualizacija, skirta kailio priežiūros principams suprasti. Ji neatstoja individualios kirpėjo ar veterinarijos specialisto konsultacijos.',
    previewColor: '#C89B74',
  },
  dense: {
    id: 'dense',
    label: 'Tankus',
    summary:
      'Tankus kailis su pavilne gerai sulaiko šilumą, todėl šėrimosi laikotarpiu jam reikia kruopštaus iššukavimo, kad pavilnė nesusiformuotų į kietus sąvėlų sluoksnius.',
    rhythm: 'Ypač svarbu sezoniškai atlikti gilesnį iššukavimą ir užtikrinti visišką išdžiovinimą.',
    tips: [
      'Šukuojant svarbu pasiekti ne tik viršutinį kailio sluoksnį, bet ir švelniai atlaisvinti pavilnę.',
      'Drėgną tankų kailį būtina pilnai išdžiovinti, kad oda neliktų sudirgusi.',
      'Esant gausioms sąvėloms, geriau jų nepešti staigiai, o pasitarti su kirpėju dėl švelniausio būdo.',
    ],
    disclaimer:
      'Tai bendro pobūdžio edukacinė vizualizacija, skirta kailio priežiūros principams suprasti. Ji neatstoja individualios kirpėjo ar veterinarijos specialisto konsultacijos.',
    previewColor: '#B89B82',
  },
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/src/assets/images/hero_dog_grooming_1798465499881.jpg',
    alt: 'Iliustracinė nuotrauka: švelnus šviesaus kailio šuns šukavimas natūralioje šviesoje',
    title: 'Ramus šukavimo tempas',
    caption: 'Iliustracinė nuotrauka — prieš viešinimą pakeičiama tikra salono nuotrauka.',
    width: 1200,
    height: 900,
    isIllustrative: true,
    replacementHint: 'Pakeisti tikra kirpyklos proceso nuotrauka',
  },
  {
    id: 'gal-2',
    src: '/src/assets/images/service_trimming_1798465501703.jpg',
    alt: 'Iliustracinė nuotrauka: šuns kailio formavimas šukomis ir žirklėmis',
    title: 'Tvarkingas kailio formavimas',
    caption: 'Iliustracinė nuotrauka — individualus kirpimo vaizdas demonstracijai.',
    width: 1200,
    height: 900,
    isIllustrative: true,
    replacementHint: 'Pakeisti tikra kirpimo nuotrauka',
  },
  {
    id: 'gal-3',
    src: '/src/assets/images/service_bath_drying_1798465500693.jpg',
    alt: 'Iliustracinė nuotrauka: mažas šuniukas rankšluostyje po maudynių',
    title: 'Jauku po maudynių',
    caption: 'Iliustracinė nuotrauka — švelnaus džiovinimo ir poilsio akimirka.',
    width: 1200,
    height: 900,
    isIllustrative: true,
    replacementHint: 'Pakeisti tikra maudynių nuotrauka',
  },
  {
    id: 'gal-4',
    src: '/src/assets/images/gallery_paw_care_1798465502048.jpg',
    alt: 'Iliustracinė nuotrauka: švelni letenos priežiūra ant minkšto rankšluosčio',
    title: 'Dėmesys letenoms ir nagams',
    caption: 'Iliustracinė nuotrauka — higieninės priežiūros demonstracijai.',
    width: 1200,
    height: 900,
    isIllustrative: true,
    replacementHint: 'Pakeisti tikra higieninės priežiūros nuotrauka',
  },
  {
    id: 'gal-5',
    src: '/src/assets/images/service_cat_care_1798465500959.jpg',
    alt: 'Iliustracinė nuotrauka: rami katė šukuojama medinėmis šukomis ant lino pleduko',
    title: 'Kačių kailio priežiūra',
    caption: 'Iliustracinė nuotrauka — paslaugos galimybė tikrinama su savininku.',
    width: 1200,
    height: 900,
    isIllustrative: true,
    replacementHint: 'Pakeisti tikra katės priežiūros nuotrauka arba pašalinti, jei paslauga neteikiama',
  },
  {
    id: 'gal-6',
    src: '/src/assets/images/gallery_salon_details_1798465501667.jpg',
    alt: 'Iliustracinė nuotrauka: mediniai šepečiai, šukos ir sulankstytas rankšluostis ant akmens paviršiaus',
    title: 'Natūralūs priežiūros įrankiai',
    caption: 'Iliustracinė nuotrauka — minimalistinė salono estetika.',
    width: 1200,
    height: 900,
    isIllustrative: true,
    replacementHint: 'Pakeisti tikra darbo vietos ar priemonių nuotrauka',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-registration',
    question: 'Kaip užsiregistruoti vizitui?',
    answer:
      'Patogiausia susisiekti telefonu +370 679 06812 arba parašyti žinutę Facebook puslapyje. Taip pat galite pasinaudoti šios svetainės registracijos forma — ji paruoš SMS žinutę, kurią galėsite peržiūrėti ir išsiųsti iš savo telefono. Vizitas laikomas patvirtintu tik tada, kai kirpykla su jumis susisiekia ir suderina laiką.',
  },
  {
    id: 'faq-prepare',
    question: 'Kaip pasiruošti vizitui?',
    answer:
      'Prieš atvykstant rekomenduojama augintinį trumpai pavedžioti, kad jis jaustųsi ramiau. Jei žinote apie konkrečius kailio mazgus, odos jautrumą ar sveikatos ypatumus, būtinai apie tai pasakykite iš anksto.',
  },
  {
    id: 'faq-price-duration',
    question: 'Nuo ko priklauso kaina ir vizito trukmė?',
    answer:
      'Tikslios kainos ir trukmė šiame puslapyje neskelbiamos — jos derinamos individualiai. Tai priklauso nuo augintinio dydžio, veislės, kailio ilgio ir tankumo, sąvėlų kiekio, pasirinktų procedūrų bei augintinio elgesio vizito metu.',
  },
  {
    id: 'faq-sensitive',
    question: 'Ką pasakyti apie jautrų ar nedrąsų augintinį?',
    answer:
      'Iš anksto paminėkite, jei augintinis bijo garsų, vandens, šukavimo ar letenų lietimo, arba jei tai bus pirmasis jo vizitas kirpykloje. Taip galėsime pasiruošti ramesniam tempui ir trumpesnėms pertraukėlėms pagal poreikį.',
  },
];

export const PET_SPECIES_OPTIONS = [
  'Šuo',
  'Katė (paslauga patvirtinama atskirai)',
  'Kita (aptarsime susisiekus)',
] as const;
