import twilightFacadeImg from '../assets/images/avenue_twilight_facade_1797085295300.jpg';
import podiumColonnadeImg from '../assets/images/avenue_podium_colonnade_1797085295559.jpg';
import aerialCourtyardImg from '../assets/images/avenue_aerial_courtyard_1797085296970.jpg';
import luxuryInteriorImg from '../assets/images/avenue_luxury_interior_1797085297956.jpg';
import infinitySpaImg from '../assets/images/avenue_infinity_spa_1797085298045.jpg';
import panoramicSuiteImg from '../assets/images/avenue_panoramic_suite_1797085297914.jpg';
import courtyardGardenImg from '../assets/images/amenity_courtyard_garden_1797084697547.jpg';
import penthouseTerraceImg from '../assets/images/residence_penthouse_terrace_1797084693596.jpg';

import type {
  Apartment,
  GalleryItem,
  InvestmentProposal,
  NewsArticle,
  ProgressMilestone,
  SiteContent,
} from '../types/cms';

export const BRAND_IMAGES = {
  twilightFacade: twilightFacadeImg,
  podiumColonnade: podiumColonnadeImg,
  aerialCourtyard: aerialCourtyardImg,
  luxuryInterior: luxuryInteriorImg,
  infinitySpa: infinitySpaImg,
  panoramicSuite: panoramicSuiteImg,
  courtyardGarden: courtyardGardenImg,
  penthouseTerrace: penthouseTerraceImg,
};

export const DEFAULT_SITE_CONTENT: SiteContent = {
  phoneDisplay: '+994 12 000 00 00 (Nümunə)',
  emailDisplay: 'info@avenueresidence.az',
  whatsappNumber: '994500000000',
  officeAddressAz: 'Bakı şəhəri, Avenue Residence Satış Ofisi (Dəqiq ünvan admin paneldən yenilənə bilər)',
  officeAddressEn: 'Baku, Avenue Residence Sales Gallery (Exact address editable in Admin Panel)',
  officeAddressRu: 'г. Баку, Офис продаж Avenue Residence (Точный адрес редактируется в админ-панели)',
  workingHoursAz: 'Bazar ertəsi – Şənbə, 10:00 – 19:00',
  workingHoursEn: 'Monday – Saturday, 10:00 – 19:00',
  workingHoursRu: 'Понедельник – Суббота, 10:00 – 19:00',
  // Reference Baku central coordinates (editable in Admin Panel once parcel coordinates are finalized)
  mapLat: 40.3777,
  mapLng: 49.852,
  heroTitleAz: 'Şəhərin yeni imzası.',
  heroTitleEn: 'The city’s new signature.',
  heroTitleRu: 'Новая подпись города.',
  heroSubtitleAz:
    'Müasir memarlıq, zəriflik və komfortun vəhdətində yeni yaşayış təcrübəsi ilə tanış olun.',
  heroSubtitleEn:
    'Experience a new standard of contemporary living where architectural mastery, refinement, and enduring comfort converge.',
  heroSubtitleRu:
    'Откройте новый уровень жизни, где современная архитектура, утончённость и абсолютный комфорт образуют единое целое.',
};

export interface AmenityItem {
  id: string;
  iconName: string;
  image: string;
  metricAz: string;
  metricEn: string;
  metricRu: string;
  titleAz: string;
  titleEn: string;
  titleRu: string;
  shortAz: string;
  shortEn: string;
  shortRu: string;
  detailAz: string;
  detailEn: string;
  detailRu: string;
}

export const AMENITIES_DATA: AmenityItem[] = [
  {
    id: 'prestigious-location',
    iconName: 'Compass',
    image: twilightFacadeImg,
    metricAz: 'Şəhər mərkəzinə birbaşa çıxış',
    metricEn: 'Prime urban connectivity',
    metricRu: 'Прямой доступ к центру города',
    titleAz: 'Prestijli lokasiya',
    titleEn: 'Prestigious Location',
    titleRu: 'Престижная локация',
    shortAz: 'Şəhərin işgüzar, mədəni və yaşayış arteriyalarının kəsişməsində seçilmiş mövqe.',
    shortEn: 'Positioned at the intersection of business districts, cultural venues, and urban boulevards.',
    shortRu: 'Выверенное расположение на пересечении деловых, культурных и жилых артерий города.',
    detailAz:
      'Kompleks əsas prospektlərə rahat bağlantısı, sakit daxili kvartal atmosferi və yüksək şəhər infrastrukturu ilə gündəlik ritmi asanlaşdırır.',
    detailEn:
      'Effortless access to principal avenues paired with the serenity of an enclosed residential quarter elevates everyday city mobility.',
    detailRu:
      'Удобный выезд на главные магистрали в сочетании с камерной тишиной закрытого квартала создаёт идеальный баланс городской динамики и покоя.',
  },
  {
    id: 'concierge-service',
    iconName: 'KeyRound',
    image: podiumColonnadeImg,
    metricAz: '24/7 fərdi xidmət',
    metricEn: '24/7 bespoke hospitality',
    metricRu: 'Персональный сервис 24/7',
    titleAz: 'Concierge xidməti',
    titleEn: 'Concierge Service',
    titleRu: 'Консьерж-сервис',
    shortAz: 'İkiqat hündürlüklü qövsvari şüşə lobbidə beşulduzlu otel standartlarında qarşılama.',
    shortEn: 'Five-star residential hospitality centered within the curved double-height glazed lobby.',
    shortRu: 'Гостеприимство уровня пятизвёздочного отеля в двусветном панорамном лобби.',
    detailAz:
      'Qonaqların qarşılanması, çatdırılmaların idarə olunması, səyahət və gündəlik məişət tələblərinin təşkili üçün peşəkar konsyerj komandası fəaliyyət göstərir.',
    detailEn:
      'From guest arrivals and parcel reception to private reservations and household coordination, dedicated concierge specialists attend to every request.',
    detailRu:
      'Встреча гостей, приём корреспонденции, бронирования и организация повседневных поручений выполняются профессиональной службой консьержей.',
  },
  {
    id: 'infinity-pool',
    iconName: 'Waves',
    image: infinitySpaImg,
    metricAz: 'Temperatur nəzarətli hovuz',
    metricEn: 'Climate-controlled pool',
    metricRu: 'Бассейн с климат-контролем',
    titleAz: 'Infinity hovuz',
    titleEn: 'Infinity Pool',
    titleRu: 'Бассейн Infinity',
    shortAz: 'Tünd təbii daş və şampan qızılı işıqlandırma ilə sakit su səthi.',
    shortEn: 'A tranquil dark-stone water sanctuary framed by warm champagne-gold illumination.',
    shortRu: 'Спокойная водная гладь в обрамлении тёмного камня и тёплой золотой подсветки.',
    detailAz:
      'Sakinlər üçün eksklüziv olaraq layihələndirilmiş qapalı infinity hovuz il boyu rahat üzgüçülük və bərpa mühiti təqdim edir.',
    detailEn:
      'Designed exclusively for residents, the serene indoor infinity pool provides year-round lap swimming and restorative calm.',
    detailRu:
      'Закрытый бассейн infinity, созданный исключительно для резидентов, обеспечивает комфортное плавание и релаксацию круглый год.',
  },
  {
    id: 'fitness-center',
    iconName: 'Dumbbell',
    image: panoramicSuiteImg,
    metricAz: 'Panoramik məşq zalı',
    metricEn: 'Panoramic training studio',
    metricRu: 'Панорамный фитнес-зал',
    titleAz: 'Fitness mərkəzi',
    titleEn: 'Fitness Center',
    titleRu: 'Фитнес-центр',
    shortAz: 'Müasir kardio, güc avadanlıqları və fərdi məşq zonaları.',
    shortEn: 'Precision cardio, strength equipment, and private personal-training zones.',
    shortRu: 'Современные кардио- и силовые тренажёры, а также зоны персональных тренировок.',
    detailAz:
      'Təbii gün işığı ilə dolan panoramik vitrajlar, akustik rahatlıq və yüksək havalandırma sistemi ilə peşəkar məşq təcrübəsi.',
    detailEn:
      'Floor-to-ceiling glazing, acoustic refinement, and advanced climate filtration craft an inspiring daily wellness routine.',
    detailRu:
      'Панорамное остекление с естественным освещением, продуманная акустика и современная вентиляция для продуктивных тренировок.',
  },
  {
    id: 'spa-wellness',
    iconName: 'Sparkles',
    image: infinitySpaImg,
    metricAz: 'Sauna · Buxar · Bərpa',
    metricEn: 'Sauna · Steam · Recovery',
    metricRu: 'Сауна · Хаммам · Релакс',
    titleAz: 'SPA & Wellness',
    titleEn: 'SPA & Wellness',
    titleRu: 'SPA & Wellness',
    shortAz: 'Şəhər tempindən uzaqlaşmaq üçün fərdi bərpa və istirahət məkanı.',
    shortEn: 'A private sanctuary of thermal suites and tranquil recovery rooms away from city pace.',
    shortRu: 'Приватное пространство термальных зон и восстановительного отдыха вдали от суеты.',
    detailAz:
      'Fin saunası, buxar otağı, istirahət terrasları və fərdi terapiya kabinələri ilə balanslı həyat tərzini dəstəkləyir.',
    detailEn:
      'Finnish sauna, aromatic steam chamber, lounge sanctuaries, and private treatment rooms nurture calm and restoration.',
    detailRu:
      'Финская сауна, паровая комната, тихие лаунж-зоны и приватные кабинеты ухода формируют культуру заботы о себе.',
  },
  {
    id: 'landscape-gardens',
    iconName: 'Trees',
    image: aerialCourtyardImg,
    metricAz: 'Avtomobilsiz daxili park',
    metricEn: 'Car-free central courtyard',
    metricRu: 'Внутренний парк без машин',
    titleAz: 'Landşaft bağları',
    titleEn: 'Landscaped Gardens',
    titleRu: 'Ландшафтные сады',
    shortAz: 'Binaların əhatəsində yaşıllıqla zəngin mərkəzi park və yaşıl dam terrasları.',
    shortEn: 'A lush car-free central courtyard park complemented by planted rooftop terraces.',
    shortRu: 'Зелёный центральный парк в окружении корпусов и озеленённые террасы на кровлях.',
    detailAz:
      'Memarlıq planlamasında nəzərdə tutulan qapalı həyət gəzinti zolaqları, kölgəli istirahət guşələri və bütün fəsillərdə yaşıl qalan bitki örtüyü ilə seçilir.',
    detailEn:
      'Curated seasonal plantings, stone promenade walks, water reflections, and shaded seating alcoves turn the inner quarter into a serene private park.',
    detailRu:
      'Пешеходные аллеи из натурального камня, всесезонное озеленение и тихие зоны отдыха превращают внутренний двор в частный парк.',
  },
  {
    id: 'security-privacy',
    iconName: 'ShieldCheck',
    image: podiumColonnadeImg,
    metricAz: 'Çoxsəviyyəli giriş nəzarəti',
    metricEn: 'Multi-tier access control',
    metricRu: 'Многоуровневый контроль доступа',
    titleAz: '24/7 təhlükəsizlik və privatlıq',
    titleEn: '24/7 Security & Privacy',
    titleRu: 'Безопасность и приватность 24/7',
    shortAz: 'Sakinlərin sakitliyi və məxfiliyi üçün fasiləsiz peşəkar mühafizə sistemi.',
    shortEn: 'Discreet around-the-clock monitoring and smart access protecting resident privacy.',
    shortRu: 'Непрерывная профессиональная охрана и интеллектуальный контроль доступа для спокойствия резидентов.',
    detailAz:
      'Ağıllı giriş kartları, nömrə tanıma sistemi, qapalı perimetr videomüşahidəsi və yüksək səviyyəli səs izolyasiyası ilə tam rahatlıq.',
    detailEn:
      'Encrypted resident access, license-plate recognition, closed-perimeter CCTV, and acoustic privacy engineering safeguard every residence.',
    detailRu:
      'Персональные ключи доступа, распознавание номеров, видеонаблюдение по периметру и акустическая приватность гарантируют безупречную защищённость.',
  },
  {
    id: 'underground-parking',
    iconName: 'Car',
    image: courtyardGardenImg,
    metricAz: 'Birbaşa lift bağlantısı · EV',
    metricEn: 'Direct elevator access · EV',
    metricRu: 'Прямой лифт · Зарядка EV',
    titleAz: 'Yeraltı parkinq',
    titleEn: 'Underground Parking',
    titleRu: 'Подземный паркинг',
    shortAz: 'Geniş yeraltı qaraj, elektrikli avtomobil şarj nöqtələri və mənzilə birbaşa lift.',
    shortEn: 'Spacious subterranean parking with EV charging stations and direct lift access.',
    shortRu: 'Просторный подземный паркинг с зарядными станциями для электромобилей и прямым лифтом.',
    detailAz:
      'Bütün nəqliyyat hərəkəti yeraltı səviyyəyə yönləndirilərək kompleksin daxili həyətinin tamamilə piyadalar üçün təhlükəsiz və səssiz qalması təmin olunur.',
    detailEn:
      'All vehicular traffic is routed underground, preserving a completely silent, pedestrian-first landscaped courtyard above.',
    detailRu:
      'Всё автомобильное движение вынесено на подземный уровень, сохраняя надземную территорию полностью пешеходной, тихой и безопасной.',
  },
];

export const DEFAULT_APARTMENTS: Apartment[] = [
  {
    id: 'apt_ar_04b',
    code: 'AR-04B',
    category: 'studio',
    rooms: 1,
    areaSqm: 62,
    floor: 4,
    totalFloors: 16,
    priceAzn: 248000,
    status: 'available',
    tower: 'A Blok',
    exposure: 'Cənub-Şərq',
    balconySqm: 9.5,
    ceilingHeight: 3.3,
    titleAz: 'Avenue Studio — Park Mənzərəli',
    titleEn: 'Avenue Studio — Courtyard View',
    titleRu: 'Студия Avenue — Вид на парк',
    descriptionAz:
      'Daxili landşaft parkına açılan geniş qövsvari eyvan, yüksək tavan və funksional açıq mətbəx planlaması. (Nümunə məlumat — son layihə göstəriciləri satış ofisindən təsdiqlənir.)',
    descriptionEn:
      'Generous curved balcony overlooking the landscaped central park, 3.3m ceilings, and seamless open living layout. (Demonstration listing pending verified final release.)',
    descriptionRu:
      'Просторный изогнутый балкон с видом на внутренний парк, потолки 3,3 м и эргономичная открытая планировка. (Демонстрационные данные.)',
    imageUrl: luxuryInteriorImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: false,
  },
  {
    id: 'apt_ar_07a',
    code: 'AR-07A',
    category: 'residence',
    rooms: 2,
    areaSqm: 98,
    floor: 7,
    totalFloors: 16,
    priceAzn: 392000,
    status: 'available',
    tower: 'A Blok',
    exposure: 'Cənub',
    balconySqm: 14,
    ceilingHeight: 3.3,
    titleAz: '2 Otaqlı Künc Rezidensiyası',
    titleEn: '2-Room Corner Residence',
    titleRu: '2-комнатная угловая резиденция',
    descriptionAz:
      'Avenue Residence-in imza əyri künc eyvanı boyunca uzanan panoramik qonaq otağı, ayrıca yataq otağı və təbii işıqla dolu planlama.',
    descriptionEn:
      'Panoramic living salon tracing Avenue Residence’s signature curved corner balcony, paired with an en-suite bedroom and abundant daylight.',
    descriptionRu:
      'Панорамная гостиная вдоль фирменного скруглённого углового балкона Avenue Residence, приватная мастер-спальня и обилие естественного света.',
    imageUrl: panoramicSuiteImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: true,
  },
  {
    id: 'apt_ar_10c',
    code: 'AR-10C',
    category: 'residence',
    rooms: 3,
    areaSqm: 144,
    floor: 10,
    totalFloors: 16,
    priceAzn: 576000,
    status: 'available',
    tower: 'B Blok',
    exposure: 'Cənub-Qərb',
    balconySqm: 21,
    ceilingHeight: 3.4,
    titleAz: '3 Otaqlı Ailə Rezidensiyası',
    titleEn: '3-Room Family Residence',
    titleRu: '3-комнатная семейная резиденция',
    descriptionAz:
      'Geniş qonaq zalı, iki yataq otağı, iki sanitar qovşağı, qarderob zonası və şəhər panoramasına açılan fasiləsiz terras eyvan.',
    descriptionEn:
      'Expansive salon, two full bedroom suites, dressing gallery, and continuous wrap-around terrace overlooking city horizons.',
    descriptionRu:
      'Просторная гостиная, две изолированные спальни, гардеробная и протяжённая терраса с панорамным видом на город.',
    imageUrl: luxuryInteriorImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: true,
  },
  {
    id: 'apt_ar_12b',
    code: 'AR-12B',
    category: 'residence',
    rooms: 3,
    areaSqm: 158,
    floor: 12,
    totalFloors: 16,
    priceAzn: 648000,
    status: 'reserved',
    tower: 'B Blok',
    exposure: 'Şərq-Cənub',
    balconySqm: 24,
    ceilingHeight: 3.4,
    titleAz: '3 Otaqlı Panoramik Künc Suite',
    titleEn: '3-Room Panoramic Corner Suite',
    titleRu: '3-комнатный панорамный угловой люкс',
    descriptionAz:
      'İki tərəfli fasad açılışı, ayrıca mətbəx-yemək zonası və 12-ci mərtəbədən açıq şəhər mənzərəsi.',
    descriptionEn:
      'Dual-aspect facade exposure, distinct chef’s dining space, and elevated 12th-floor urban vistas.',
    descriptionRu:
      'Двустороннее остекление, выделенная кухня-столовая и открытые городские панорамы с 12-го этажа.',
    imageUrl: panoramicSuiteImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: false,
  },
  {
    id: 'apt_ar_14a',
    code: 'AR-14A',
    category: 'residence',
    rooms: 4,
    areaSqm: 205,
    floor: 14,
    totalFloors: 16,
    priceAzn: 861000,
    status: 'available',
    tower: 'C Blok',
    exposure: 'Cənub-Qərb',
    balconySqm: 32,
    ceilingHeight: 3.5,
    titleAz: '4 Otaqlı İmza Rezidensiyası',
    titleEn: '4-Room Signature Residence',
    titleRu: '4-комнатная фирменная резиденция',
    descriptionAz:
      'Master suite qanadı, ayrıca iş kabineti, qonaq qəbulu üçün geniş salon və 270 dərəcəlik qövsvari eyvan.',
    descriptionEn:
      'Private master wing, executive study, formal entertaining salon, and sweeping 270-degree curved terrace.',
    descriptionRu:
      'Приватное крыло мастер-спальни, кабинет, парадная гостиная и панорамный балкон с обзором 270 градусов.',
    imageUrl: luxuryInteriorImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: true,
  },
  {
    id: 'apt_ar_15d',
    code: 'AR-15D',
    category: 'duplex',
    rooms: 4,
    areaSqm: 248,
    floor: 15,
    totalFloors: 16,
    priceAzn: 1090000,
    status: 'available',
    tower: 'A Blok',
    exposure: 'Cənub',
    balconySqm: 44,
    ceilingHeight: 6.2,
    titleAz: 'İkimərtəbəli Avenue Dupleks',
    titleEn: 'Double-Height Avenue Duplex',
    titleRu: 'Двухуровневый дуплекс Avenue',
    descriptionAz:
      '6.2 metr hündürlüklü qonaq otağı, daxili memarlıq pilləkəni və özəl terras bağçası ilə eksklüziv iki səviyyəli yaşayış.',
    descriptionEn:
      'Soaring 6.2-meter double-height salon, sculptural internal stair, and private planted sky terrace.',
    descriptionRu:
      'Двусветная гостиная высотой 6,2 метра, скульптурная внутренняя лестница и собственная озеленённая терраса.',
    imageUrl: panoramicSuiteImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: true,
  },
  {
    id: 'apt_ar_16p',
    code: 'AR-16P',
    category: 'penthouse',
    rooms: 5,
    areaSqm: 342,
    floor: 16,
    totalFloors: 16,
    priceAzn: 1640000,
    status: 'available',
    tower: 'C Blok',
    exposure: '360° Panorama',
    balconySqm: 86,
    ceilingHeight: 4.0,
    titleAz: 'Avenue Sky Penthouse',
    titleEn: 'Avenue Sky Penthouse',
    titleRu: 'Пентхаус Avenue Sky',
    descriptionAz:
      'Binanın ən üst mərtəbəsində tam məxfilik, yaşıl dam terrası, 4 metrlik tavan və şəhər siluetinə 360 dərəcəlik baxış.',
    descriptionEn:
      'Crowning the top level with total privacy, landscaped rooftop terrace, 4-meter ceilings, and 360-degree skyline views.',
    descriptionRu:
      'Абсолютная приватность на верхнем этаже, озеленённая терраса на кровле, потолки 4 метра и круговая панорама города.',
    imageUrl: penthouseTerraceImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: true,
  },
  {
    id: 'apt_ar_06c',
    code: 'AR-06C',
    category: 'residence',
    rooms: 2,
    areaSqm: 89,
    floor: 6,
    totalFloors: 16,
    priceAzn: 347000,
    status: 'sold',
    tower: 'B Blok',
    exposure: 'Şərq',
    balconySqm: 11,
    ceilingHeight: 3.3,
    titleAz: '2 Otaqlı Bağça Mənzərəli Suite',
    titleEn: '2-Room Garden View Suite',
    titleRu: '2-комнатная резиденция с видом на сад',
    descriptionAz:
      'Sakit daxili həyətə və piyada kolonnadasına açılan balanslı 2 otaqlı planlama.',
    descriptionEn:
      'Balanced two-room residence overlooking the serene inner courtyard and pedestrian colonnade.',
    descriptionRu:
      'Сбалансированная двухкомнатная планировка с видом на тихий внутренний двор и пешеходную колоннаду.',
    imageUrl: luxuryInteriorImg,
    floorPlanUrl: '',
    isDemo: true,
    featured: false,
  },
];

export const DEFAULT_INVESTMENTS: InvestmentProposal[] = [
  {
    id: 'inv_individual',
    tierKey: 'individual',
    titleAz: 'Fərdi investisiya',
    titleEn: 'Individual Investment',
    titleRu: 'Индивидуальные инвестиции',
    subtitleAz: 'Şəxsi kapitalın daşınmaz əmlakda uzunmüddətli qorunması və inkişafı',
    subtitleEn: 'Long-term wealth preservation through prime residential ownership',
    subtitleRu: 'Долгосрочное сохранение и приумножение личного капитала в премиальной недвижимости',
    summaryAz:
      'Yüksək memarlıq keyfiyyətinə malik 1–3 otaqlı rezidensiyaların fərdi əldə olunması üçün çevik ödəniş strukturu və fərdi məsləhət dəstəyi.',
    summaryEn:
      'Tailored acquisition options for 1 to 3 room residences combining enduring architectural quality, flexible payment schedules, and dedicated advisory.',
    summaryRu:
      'Индивидуальные условия приобретения 1–3-комнатных резиденций с гибким графиком оплаты и персональным сопровождением.',
    highlightsAz: [
      'İlkin mərhələdə fərdi ödəniş planlarının müzakirəsi',
      'Yüksək icarə tələbatına yönəlmiş funksional mənzil planlamaları',
      'Şəffaf hüquqi müşayiət və fərdi satış meneceri',
    ],
    highlightsEn: [
      'Flexible staged payment structures tailored per buyer',
      'Functional layouts optimized for long-term residential demand',
      'Transparent legal guidance with a dedicated advisor',
    ],
    highlightsRu: [
      'Гибкие графики поэтапной оплаты на стадии строительства',
      'Востребованные планировки с высоким потенциалом аренды',
      'Прозрачное юридическое сопровождение и личный менеджер',
    ],
    minUnitsNote: '1 mənzildən başlayaraq (Nümunə format)',
    sortOrder: 1,
  },
  {
    id: 'inv_multi_unit',
    tierKey: 'multi_unit',
    titleAz: 'Çoxmənzilli investisiya',
    titleEn: 'Multi-Unit Portfolio',
    titleRu: 'Портфельные инвестиции (несколько квартир)',
    subtitleAz: 'Bir neçə mənzil və ya tam mərtəbə paketi üzrə portfel strategiyası',
    subtitleEn: 'Multi-residence and full-floor portfolio acquisition strategy',
    subtitleRu: 'Приобретение нескольких резиденций или целого этажа в одном комплексе',
    summaryAz:
      'Birdən çox rezidensiya əldə etməyi planlaşdıran investorlar üçün fərdi kommersiya şərtləri, prioritet seçim imkanı və portfel diversifikasiyası.',
    summaryEn:
      'Priority unit selection, bespoke commercial terms, and diversified floor-plate exposure for multi-apartment investors.',
    summaryRu:
      'Приоритетный выбор лотов, индивидуальные коммерческие условия и диверсификация портфеля по типам планировок.',
    highlightsAz: [
      'Prioritet mənzil və mərtəbə seçimi imkanı',
      'Paket alışlarına uyğun xüsusi kommersiya müzakirəsi',
      'Müxtəlif sahə kateqoriyaları üzrə balanslı portfel tərtibi',
    ],
    highlightsEn: [
      'Priority access to corner and upper-floor inventory',
      'Bespoke commercial structure for multi-unit packages',
      'Balanced allocation across studio, 2-room, and 3-room typologies',
    ],
    highlightsRu: [
      'Приоритетный доступ к видовым и угловым лотам',
      'Специальные коммерческие условия для пакетных сделок',
      'Сбалансированная структура портфеля по площадям',
    ],
    minUnitsNote: '3+ mənzil və ya mərtəbə paketi (Nümunə format)',
    sortOrder: 2,
  },
  {
    id: 'inv_partnership',
    tierKey: 'partnership',
    titleAz: 'Biznes tərəfdaşlığı',
    titleEn: 'Strategic Partnership',
    titleRu: 'Бизнес-партнёрство',
    subtitleAz: 'Strateji investorlar və institusional tərəfdaşlar üçün əməkdaşlıq',
    subtitleEn: 'Collaborative frameworks for strategic and institutional partners',
    subtitleRu: 'Форматы сотрудничества для стратегических и институциональных партнёров',
    summaryAz:
      'Kommersiya podium sahələri, xidmət infrastrukturu və uzunmüddətli strateji tərəfdaşlıq istiqamətləri üzrə fərdi strukturda əməkdaşlıq.',
    summaryEn:
      'Structured partnerships covering street-level commercial podium opportunities, hospitality concepts, and strategic co-investment.',
    summaryRu:
      'Индивидуальные форматы участия в коммерческом подиуме, сервисной инфраструктуре и долгосрочных совместных инициативах.',
    highlightsAz: [
      'İkiqat hündürlüklü qövsvari kommersiya podium sahələrinə çıxış',
      'Rəhbərlik səviyyəsində birbaşa strateji görüşlər',
      'Uzunmüddətli brend və əməliyyat sinerjisi',
    ],
    highlightsEn: [
      'Access to curved double-height retail podium spaces',
      'Direct executive-level structuring discussions',
      'Long-term brand and operational synergy',
    ],
    highlightsRu: [
      'Доступ к коммерческим площадям двусветного подиума',
      'Прямые переговоры на уровне руководства проекта',
      'Долгосрочная синергия бренда и инфраструктуры',
    ],
    minUnitsNote: 'Fərdi strateji razılaşma əsasında',
    sortOrder: 3,
  },
  {
    id: 'inv_corporate',
    tierKey: 'corporate',
    titleAz: 'Korporativ təkliflər',
    titleEn: 'Corporate Offerings',
    titleRu: 'Корпоративные предложения',
    subtitleAz: 'Şirkətlər, diplomatik nümayəndəliklər və rəhbər heyət üçün yaşayış həlləri',
    subtitleEn: 'Executive residences and asset acquisitions for corporate organizations',
    subtitleRu: 'Резиденции для руководителей, компаний и международных представительств',
    summaryAz:
      'Korporativ qonaqlar, rəhbər heyət və şirkət aktivləri üçün müasir təhlükəsizlik, konsyerj və rahat lokasiya standartlarına cavab verən təkliflər.',
    summaryEn:
      'Turnkey residential solutions for corporate executives, diplomatic teams, and company balance-sheet holdings backed by 24/7 concierge and security.',
    summaryRu:
      'Решения для корпоративных активов, топ-менеджмента и представительств с круглосуточным консьержем и охраной.',
    highlightsAz: [
      'Hüquqi şəxslər üçün uyğunlaşdırılmış müqavilə strukturu',
      '24/7 konsyerj və yüksək məxfilik standartı',
      'Korporativ parkinq və əlavə xidmət paketləri',
    ],
    highlightsEn: [
      'Contracting structures aligned with corporate entities',
      '24/7 concierge hospitality and executive privacy',
      'Dedicated underground parking and service options',
    ],
    highlightsRu: [
      'Договорные форматы для юридических лиц',
      'Консьерж-сервис 24/7 и высокий уровень конфиденциальности',
      'Выделенные места в подземном паркинге и сервис-пакеты',
    ],
    minUnitsNote: 'Korporativ sorğu əsasında',
    sortOrder: 4,
  },
];

export const DEFAULT_PROGRESS: ProgressMilestone[] = [
  {
    id: 'prog_01',
    stageCode: 'MƏRHƏLƏ 01',
    dateLabel: 'Q1 — Nümunə',
    completionPercent: 100,
    status: 'completed',
    titleAz: 'Baş plan, geoloji araşdırma və ərazi hazırlığı',
    titleEn: 'Masterplan, Geotechnical Survey & Site Preparation',
    titleRu: 'Генплан, геологические изыскания и подготовка площадки',
    descriptionAz:
      'Kompleksin baş planının təsdiqi, qrunt analizləri və tikinti meydançasının müasir təhlükəsizlik standartlarına uyğun təşkili. (Nümunə mərhələ — aktual məlumatlar admin paneldən yenilənir.)',
    descriptionEn:
      'Approval of the perimeter-block masterplan, geotechnical testing, and full site mobilization. (Editable demonstration milestone.)',
    descriptionRu:
      'Утверждение генерального плана квартала, инженерно-геологические исследования и организация строительной площадки. (Демонстрационный этап.)',
    imageUrl: aerialCourtyardImg,
    sortOrder: 1,
  },
  {
    id: 'prog_02',
    stageCode: 'MƏRHƏLƏ 02',
    dateLabel: 'Q2 — Nümunə',
    completionPercent: 100,
    status: 'completed',
    titleAz: 'Yeraltı parkinq səviyyələri və bünövrə işləri',
    titleEn: 'Subterranean Parking Levels & Deep Foundations',
    titleRu: 'Подземный паркинг и фундаментные работы',
    descriptionAz:
      'Yüksək seysmik davamlılıq tələblərinə uyğun dəmir-beton bünövrə plitəsi və çoxsəviyyəli yeraltı qaraj konstruksiyasının icrası.',
    descriptionEn:
      'Seismic-rated reinforced concrete foundation slabs and multi-level underground parking structure.',
    descriptionRu:
      'Устройство сейсмостойкой фундаментной плиты и монолитных конструкций подземного паркинга.',
    imageUrl: podiumColonnadeImg,
    sortOrder: 2,
  },
  {
    id: 'prog_03',
    stageCode: 'MƏRHƏLƏ 03',
    dateLabel: 'Q3 — Nümunə',
    completionPercent: 78,
    status: 'in_progress',
    titleAz: 'Monolit karkas və qövsvari eyvan plitələri',
    titleEn: 'Structural Frame & Curved Balcony Slabs',
    titleRu: 'Монолитный каркас и скруглённые балконные плиты',
    descriptionAz:
      'Yaşayış korpuslarının monolit dəmir-beton karkasının ucaldılması və layihəyə xas yuvarlaqlaşdırılmış künc eyvan xətlərinin formalaşdırılması.',
    descriptionEn:
      'Vertical structural framing of residential towers alongside the signature sweeping curved-corner balcony slabs.',
    descriptionRu:
      'Возведение монолитного каркаса жилых корпусов и формирование фирменных скруглённых угловых балконов.',
    imageUrl: twilightFacadeImg,
    sortOrder: 3,
  },
  {
    id: 'prog_04',
    stageCode: 'MƏRHƏLƏ 04',
    dateLabel: 'Q4 — Nümunə',
    completionPercent: 45,
    status: 'in_progress',
    titleAz: 'Fasad daş üzləməsi və enerji səmərəli vitrajlar',
    titleEn: 'Natural Stone Facade & Energy-Efficient Glazing',
    titleRu: 'Облицовка натуральным камнем и витражное остекление',
    descriptionAz:
      'İsti travertin tonlu fasad panellərinin, tünd bürünc profilli panoramik pəncərələrin və şüşə məhəccərlərin quraşdırılması.',
    descriptionEn:
      'Installation of warm travertine stone cladding, dark bronze panoramic curtain glazing, and glass balcony balustrades.',
    descriptionRu:
      'Монтаж фасадов из светлого травертина, панорамных окон в тёмно-бронзовом профиле и стеклянных ограждений.',
    imageUrl: twilightFacadeImg,
    sortOrder: 4,
  },
  {
    id: 'prog_05',
    stageCode: 'MƏRHƏLƏ 05',
    dateLabel: 'Növbəti mərhələ',
    completionPercent: 18,
    status: 'upcoming',
    titleAz: 'Lobbi, SPA & Wellness və mühəndis sistemləri',
    titleEn: 'Lobby Interiors, SPA & Wellness & MEP Systems',
    titleRu: 'Отделка лобби, SPA & Wellness и инженерные системы',
    descriptionAz:
      'İkiqat hündürlüklü qövsvari lobbilərin, infinity hovuzun, fitness mərkəzinin və ağıllı bina sistemlərinin quraşdırılması.',
    descriptionEn:
      'Finishing of curved double-height lobbies, infinity pool, wellness suites, and intelligent building automation.',
    descriptionRu:
      'Отделка двусветных лобби, обустройство бассейна infinity, фитнес-центра и интеллектуальной инженерии.',
    imageUrl: infinitySpaImg,
    sortOrder: 5,
  },
  {
    id: 'prog_06',
    stageCode: 'MƏRHƏLƏ 06',
    dateLabel: 'Yekun mərhələ',
    completionPercent: 0,
    status: 'upcoming',
    titleAz: 'Daxili park landşaftı və sakinlərə təhvil',
    titleEn: 'Central Park Landscaping & Resident Handover',
    titleRu: 'Благоустройство парка и передача ключей',
    descriptionAz:
      'Avtomobilsiz mərkəzi bağın, piyada kolonnadasının, yaşıl dam terraslarının tamamlanması və keyfiyyət yoxlanışından sonra təhvil.',
    descriptionEn:
      'Completion of the car-free inner park, white pedestrian colonnade, planted rooftop gardens, and final commissioning.',
    descriptionRu:
      'Завершение озеленения внутреннего парка, пешеходной колоннады, зелёных кровель и передача резиденций владельцам.',
    imageUrl: aerialCourtyardImg,
    sortOrder: 6,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal_01',
    category: 'exterior',
    titleAz: 'Axşam işığında əsas fasad silueti',
    titleEn: 'Primary Facade Silhouette at Twilight',
    titleRu: 'Главный фасад в вечернем освещении',
    captionAz: 'Əyri ağ eyvan xətləri, isti travertin sütunlar və ikiqat hündürlüklü qövsvari şüşə podium.',
    captionEn: 'Sweeping curved ivory balconies, warm travertine piers, and curved double-height glazed podium.',
    captionRu: 'Плавные белые линии балконов, пилоны из тёплого травертина и скруглённый двусветный подиум.',
    imageUrl: twilightFacadeImg,
    aspect: 'wide',
    sortOrder: 1,
  },
  {
    id: 'gal_02',
    category: 'details',
    titleAz: 'Qövsvari giriş podiumu və kolonnada',
    titleEn: 'Curved Entrance Podium & Colonnade',
    titleRu: 'Скруглённый входной подиум и колоннада',
    captionAz: 'Heykəltəraşlıq formalı ağ örtük altında isti şampan qızılı işıqlandırmalı giriş rotondası.',
    captionEn: 'Sculptural curved white canopy over a warm champagne-lit double-height glass entrance rotunda.',
    captionRu: 'Скульптурный белый козырёк над двусветной стеклянной входной группой с тёплой подсветкой.',
    imageUrl: podiumColonnadeImg,
    aspect: 'wide',
    sortOrder: 2,
  },
  {
    id: 'gal_03',
    category: 'aerial',
    titleAz: 'Kompleksin baş planı və yaşıl damlar',
    titleEn: 'Complex Masterplan & Planted Rooftops',
    titleRu: 'Генплан комплекса и зелёные кровли',
    captionAz: 'Mərkəzi yaşıl park ətrafında vahid memarlıq ritmində formalaşdırılmış perimetral kvartal.',
    captionEn: 'Cohesive perimeter-block towers embracing a car-free landscaped park with green rooftops.',
    captionRu: 'Единый периметральный квартал с озеленёнными кровлями вокруг приватного центрального парка.',
    imageUrl: aerialCourtyardImg,
    aspect: 'wide',
    sortOrder: 3,
  },
  {
    id: 'gal_04',
    category: 'interior',
    titleAz: 'Panoramik qonaq otağı konsepsiyası',
    titleEn: 'Panoramic Living Room Concept',
    titleRu: 'Концепция панорамной гостиной',
    captionAz: 'Tünd təbii daş, hisə verilmiş palıd parket və bürünc pəncərə profillərinin harmoniyası.',
    captionEn: 'Honed dark stone, smoked oak parquet, and floor-to-ceiling bronze-framed skyline glazing.',
    captionRu: 'Гармония тёмного натурального камня, дубового паркета и панорамных окон в бронзовом профиле.',
    imageUrl: luxuryInteriorImg,
    aspect: 'square',
    sortOrder: 4,
  },
  {
    id: 'gal_05',
    category: 'interior',
    titleAz: 'Künc rezidensiya salonu və terras',
    titleEn: 'Corner Residence Salon & Curved Terrace',
    titleRu: 'Угловая гостиная и скруглённая терраса',
    captionAz: 'İnteryerlə şəhər mənzərəsini birləşdirən əyri şüşə fasad və geniş daş eyvan.',
    captionEn: 'Curved floor-to-ceiling glass seamlessly uniting interior luxury with an expansive stone balcony.',
    captionRu: 'Скруглённое панорамное остекление, объединяющее интерьер гостиной с просторной террасой.',
    imageUrl: panoramicSuiteImg,
    aspect: 'wide',
    sortOrder: 5,
  },
  {
    id: 'gal_06',
    category: 'territory',
    titleAz: 'İnfinity hovuz və SPA məkanı',
    titleEn: 'Infinity Pool & Wellness Sanctuary',
    titleRu: 'Бассейн Infinity и SPA-пространство',
    captionAz: 'Tünd bazalt daş səthlərdə şampan qızılı işığın əksi ilə sakit bərpa atmosferi.',
    captionEn: 'Warm champagne-gold architectural cove light mirrored across dark basalt water.',
    captionRu: 'Отражение тёплого золотого света в тёмной воде на фоне натурального базальта.',
    imageUrl: infinitySpaImg,
    aspect: 'square',
    sortOrder: 6,
  },
  {
    id: 'gal_07',
    category: 'landscape',
    titleAz: 'Daxili landşaft bağları və gəzinti zolaqları',
    titleEn: 'Inner Landscaped Gardens & Walkways',
    titleRu: 'Внутренние ландшафтные сады и аллеи',
    captionAz: 'Sakinlər üçün sakit, avtomobilsiz yaşıllıq zolağı və axşam işıqlandırması.',
    captionEn: 'Tranquil pedestrian greenery, curated foliage, and subtle architectural path lighting.',
    captionRu: 'Тихие пешеходные аллеи без автомобилей, многоуровневое озеленение и камерная подсветка.',
    imageUrl: courtyardGardenImg,
    aspect: 'wide',
    sortOrder: 7,
  },
  {
    id: 'gal_08',
    category: 'details',
    titleAz: 'Penthaus terrası və panoramik üfüq',
    titleEn: 'Penthouse Terrace & Skyline Horizon',
    titleRu: 'Терраса пентхауса и городской горизонт',
    captionAz: 'Üst mərtəbə rezidensiyaları üçün xüsusi yaşıllaşdırılmış açıq istirahət zonası.',
    captionEn: 'Private landscaped outdoor lounge designed for upper-level signature residences.',
    captionRu: 'Приватная озеленённая лаунж-терраса для резиденций верхнего уровня.',
    imageUrl: penthouseTerraceImg,
    aspect: 'square',
    sortOrder: 8,
  },
];

export const DEFAULT_NEWS: NewsArticle[] = [
  {
    id: 'news_01',
    category: 'project',
    titleAz: 'AVENUE RESIDENCE: Şəhərin yeni memarlıq imzası təqdim olundu',
    titleEn: 'AVENUE RESIDENCE Unveils Its Signature Contemporary Architectural Vision',
    titleRu: 'AVENUE RESIDENCE представляет новую архитектурную подпись города',
    summaryAz:
      'Müasir memarlıq, avtomobilsiz mərkəzi park və beşulduzlu həyat infrastrukturu vahid yaşayış konsepsiyasında birləşir.',
    summaryEn:
      'Contemporary limestone and bronze architecture, a car-free central park, and five-star wellness infrastructure unite in one residential quarter.',
    summaryRu:
      'Современная архитектура, внутренний парк без машин и инфраструктура уровня пятизвёздочного отеля в единой концепции.',
    bodyAz:
      'AVENUE RESIDENCE sadəcə yaşayış binaları toplusu deyil — şəhərin siluetinə zəriflik, ritm və zamansız dəyər qatan yeni həyat tərzidir.\n\nKompleksin memarlıq dili yumşaq qövsvari ağ eyvan xətləri, isti travertin daş sütunlar, ikiqat hündürlüklü qövsvari şüşə podium və yaşıl dam terrasları üzərində qurulub. Bütün nəqliyyat axınının yeraltı parkinq səviyyəsinə endirilməsi sayəsində daxili ərazi tamamilə piyadalar, ailələr və sakit istirahət üçün qorunur.\n\nSakinlər 24/7 konsyerj xidməti, qapalı infinity hovuz, SPA & Wellness mərkəzi və panoramik fitness zalından eksklüziv şəkildə yararlana biləcəklər.',
    bodyEn:
      'AVENUE RESIDENCE is conceived not merely as a residential address, but as a lasting architectural signature shaping the city skyline.\n\nIts architectural language pairs sweeping curved ivory balcony ribbons with warm travertine piers, a sculpted double-height glazed street podium, and landscaped green rooftops. By routing all vehicular movement below ground, the entire inner courtyard remains a serene, car-free botanical sanctuary.\n\nResidents enjoy exclusive access to 24/7 concierge hospitality, a serene indoor infinity pool, SPA & Wellness suites, and a panoramic fitness studio.',
    bodyRu:
      'AVENUE RESIDENCE задуман не просто как жилой комплекс, а как долговечная архитектурная подпись, формирующая облик современного города.\n\nАрхитектурный язык проекта объединяет плавные скруглённые линии балконов, тёплый травертин, двусветный стеклянный подиум и озеленённые кровли. Вынос автомобильного движения в подземный паркинг позволяет сохранить внутренний двор полностью пешеходным и тихим.\n\nРезидентам доступны круглосуточный консьерж-сервис, закрытый бассейн infinity, SPA & Wellness и панорамный фитнес-центр.',
    coverImage: twilightFacadeImg,
    publishedLabel: '12 Dekabr 2025 (Nümunə)',
    author: 'Avenue Residence Redaksiya',
  },
  {
    id: 'news_02',
    category: 'architecture',
    titleAz: 'Qövsvari eyvanlar və yaşıl damlar: Memarlıq fəlsəfəmiz',
    titleEn: 'Curved Balconies & Planted Rooftops: Inside Our Architectural Philosophy',
    titleRu: 'Скруглённые балконы и зелёные кровли: философия архитектуры',
    summaryAz:
      'Fasad plastikası, gün işığının optimallaşdırılması və təbii materialların seçimi kompleksin uzunömürlü estetikasını formalaşdırır.',
    summaryEn:
      'How facade plasticity, daylight optimization, and honest natural stone materials craft enduring urban elegance.',
    summaryRu:
      'Как пластика фасадов, естественная инсоляция и натуральный камень формируют вневременную эстетику комплекса.',
    bodyAz:
      'Kəskin künc xətlərini yumşaldan qövsvari eyvan lentləri hər bir rezidensiyaya daha geniş panoramik bucaq və zərif kölgə oyunu qazandırır.\n\nFasadlarda istifadə olunan isti tonlu təbii daş və tünd bürünc pəncərə sistemləri şəhər iqliminə davamlı olmaqla yanaşı, axşam işıqlandırmasında xüsusi şampan qızılı parıltı yaradır. Yaşıl dam terrasları isə mikroiqlimi yumşaldır və yuxarıdan kompleksə canlı harmonik görünüş bəxş edir.',
    bodyEn:
      'Softening rigid urban corners, our signature curved balcony bands expand panoramic sightlines while creating graceful shadow play across every elevation.\n\nWarm travertine piers and dark bronze glazing resist weathering while catching evening light in a subtle champagne glow. Planted rooftops soften the microclimate and anchor the skyline in greenery.',
    bodyRu:
      'Плавные скруглённые ленты балконов смягчают городскую геометрию, расширяя панорамный обзор и создавая выразительную игру светотени.\n\nСветлый натуральный камень и тёмно-бронзовое остекление сохраняют благородный облик на десятилетия, а озеленённые кровли улучшают микроклимат квартала.',
    coverImage: podiumColonnadeImg,
    publishedLabel: '28 Noyabr 2025 (Nümunə)',
    author: 'Memarlıq Bürosu',
  },
  {
    id: 'news_03',
    category: 'investment',
    titleAz: 'Premium yaşayış əmlakında uzunmüddətli dəyər amilləri',
    titleEn: 'Key Drivers of Long-Term Value in Prime Residential Real Estate',
    titleRu: 'Факторы долгосрочной ценности в премиальной жилой недвижимости',
    summaryAz:
      'Memarlıq kimliyi, infrastruktur bütövlüyü və idarəetmə keyfiyyəti daşınmaz əmlakın likvidliyinə necə təsir edir?',
    summaryEn:
      'How architectural identity, cohesive lifestyle amenities, and professional management sustain residential liquidity.',
    summaryRu:
      'Как архитектурная идентичность, целостная инфраструктура и сервис влияют на ликвидность недвижимости.',
    bodyAz:
      'Beynəlxalq premium əmlak bazarlarının təcrübəsi göstərir ki, zamansız memarlığa, geniş daxili parka və peşəkar konsyerj idarəetməsinə sahib layihələr uzunmüddətli dövrdə daha dayanıqlı tələbat formalaşdırır.\n\nAVENUE RESIDENCE həm fərdi mənzil alıcıları, həm də çoxmənzilli və korporativ portfel formalaşdıran investorlar üçün şəffaf məlumatlandırma və fərdi məsləhət yanaşması təklif edir. Qeyd: Bütün maliyyə hesablamaları fərdi fərziyyələrə əsaslanır və zəmanətli gəlir vədi daşımır.',
    bodyEn:
      'Across leading international luxury markets, developments defined by architectural distinction, private green spaces, and professional hospitality management consistently attract resilient demand.\n\nAVENUE RESIDENCE offers transparent consultation for individual buyers, multi-unit investors, and corporate partners. Note: Any investment scenario depends on market conditions and carries no guaranteed return.',
    bodyRu:
      'Опыт ведущих международных рынков показывает, что комплексы с узнаваемой архитектурой, приватным парком и профессиональным управлением сохраняют устойчивый спрос в долгосрочной перспективе.\n\nAVENUE RESIDENCE предлагает прозрачные консультации для частных, портфельных и корпоративных инвесторов без необоснованных финансовых обещаний.',
    coverImage: aerialCourtyardImg,
    publishedLabel: '14 Noyabr 2025 (Nümunə)',
    author: 'İnvestisiya Departamenti',
  },
  {
    id: 'news_04',
    category: 'events',
    titleAz: 'Qapalı Memarlıq Təqdimatı və Fərdi Görüş Günləri',
    titleEn: 'Private Architectural Preview & Consultation Days',
    titleRu: 'Закрытая архитектурная презентация и дни индивидуальных встреч',
    summaryAz:
      'Layihə maketi, material nümunələri və fərdi mənzil seçimi üçün satış ofisimizdə öncədən qeydiyyatla görüşlər təşkil olunur.',
    summaryEn:
      'Schedule a private consultation to inspect architectural material boards, residence plans, and tailored acquisition options.',
    summaryRu:
      'Приглашаем на персональные встречи для знакомства с образцами материалов, планировками и условиями приобретения.',
    bodyAz:
      'Satış qalereyamızda qonaqlarımızı sakit və fərdi mühitdə qarşılayırıq. Görüş zamanı fasad travertin nümunələri, interyer material palitrası və müxtəlif mərtəbə planlamaları ətraflı şəkildə təqdim olunur.',
    bodyEn:
      'Our private sales gallery welcomes guests by appointment to review travertine facade samples, bronze finishes, interior concepts, and residence layouts in complete privacy.',
    bodyRu:
      'В нашей галерее продаж гости могут в спокойной обстановке изучить образцы фасадного травертина, интерьерных материалов и детальные планировки.',
    coverImage: luxuryInteriorImg,
    publishedLabel: '02 Noyabr 2025 (Nümunə)',
    author: 'Avenue Residence Tədbirlər',
  },
  {
    id: 'news_05',
    category: 'announcements',
    titleAz: 'Rəsmi layihə broşürünün rəqəmsal buraxılışı istifadəyə verildi',
    titleEn: 'Digital Edition of the Official Project Brochure Now Available',
    titleRu: 'Доступно цифровое издание официальной брошюры проекта',
    summaryAz:
      'İstifadəçilər sayt üzərindən bir toxunuşla Avenue Residence-in rəsmi təqdimat broşürünü PDF formatında yükləyə bilərlər.',
    summaryEn:
      'Visitors can now download the Avenue Residence executive PDF brochure directly from the digital platform.',
    summaryRu:
      'Теперь посетители могут скачать официальную презентационную PDF-брошюру Avenue Residence прямо на сайте.',
    bodyAz:
      'Yeni rəqəmsal platformamız vasitəsilə layihə haqqında əsas memarlıq göstəriciləri, infrastruktur siyahısı və investisiya formatlarını özündə cəmləşdirən PDF broşürü dərhal əldə edə bilərsiniz.',
    bodyEn:
      'Our digital platform now offers instant PDF brochure generation summarizing architectural highlights, residence amenities, and investor contact channels.',
    bodyRu:
      'Цифровая платформа теперь позволяет мгновенно скачать PDF-брошюру с ключевыми характеристиками архитектуры, инфраструктуры и контактами.',
    coverImage: infinitySpaImg,
    publishedLabel: '19 Oktyabr 2025 (Nümunə)',
    author: 'Avenue Residence',
  },
];

export interface FaqItem {
  id: string;
  qAz: string;
  qEn: string;
  qRu: string;
  aAz: string;
  aEn: string;
  aRu: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq_1',
    qAz: 'Avenue Residence harada yerləşir?',
    qEn: 'Where is Avenue Residence located?',
    qRu: 'Где расположен комплекс Avenue Residence?',
    aAz: 'Avenue Residence Bakı şəhərinin əsas işgüzar və mədəni mərkəzlərinə rahat çıxışı olan prestijli şəhər kvartalında layihələndirilib. Dəqiq ünvan və satış ofisi koordinatları təsdiqləndikcə Məkan bölməsində və admin paneldə yenilənir.',
    aEn: 'Avenue Residence is planned within a prestigious central Baku urban quarter with effortless access to business and cultural districts. Verified street address and parcel coordinates are maintained in the Location section.',
    aRu: 'Avenue Residence спроектирован в престижном городском квартале Баку с удобным доступом к деловым и культурным центрам. Точный адрес и координаты обновляются в разделе «Локация».',
  },
  {
    id: 'faq_2',
    qAz: 'Hansı mənzil növləri mövcuddur?',
    qEn: 'What apartment types are available?',
    qRu: 'Какие типы квартир представлены в комплексе?',
    aAz: 'Kompleksdə funksional 1 otaqlı studiyalar, 2, 3 və 4 otaqlı geniş rezidensiyalar, ikiqat hündürlüklü duplekslər və yaşıl dam terraslı penthauslar nəzərdə tutulub. Saytdakı nümunə siyahı əsasında otaq sayı, sahə və mərtəbəyə görə filtrasiya edə bilərsiniz.',
    aEn: 'The development encompasses functional 1-room studios, spacious 2- to 4-room residences, double-height duplexes, and sky penthouses with landscaped terraces. Explore our filterable Residences catalog for sample layouts.',
    aRu: 'В проекте предусмотрены функциональные студии, просторные 2–4-комнатные резиденции, двухуровневые дуплексы и пентхаусы с озеленёнными террасами.',
  },
  {
    id: 'faq_3',
    qAz: 'Kompleksdə hansı infrastruktur mövcuddur?',
    qEn: 'What amenities and infrastructure are included?',
    qRu: 'Какая инфраструктура предусмотрена в комплексе?',
    aAz: 'Sakinlər üçün 24/7 konsyerj xidməti, qapalı infinity hovuz, panoramik fitness mərkəzi, SPA & Wellness zonası, avtomobilsiz mərkəzi landşaft bağları, 24/7 təhlükəsizlik və elektrikli avtomobil şarjlı yeraltı parkinq nəzərdə tutulub.',
    aEn: 'Residents enjoy 24/7 concierge service, an indoor infinity pool, panoramic fitness center, SPA & Wellness sanctuary, car-free landscaped gardens, 24/7 security, and EV-ready underground parking.',
    aRu: 'Для резидентов предусмотрены консьерж-сервис 24/7, закрытый бассейн infinity, фитнес-центр, SPA & Wellness, внутренний парк без автомобилей, круглосуточная охрана и подземный паркинг.',
  },
  {
    id: 'faq_4',
    qAz: 'İnvestisiya imkanları varmı?',
    qEn: 'Are there investment opportunities available?',
    qRu: 'Доступны ли инвестиционные предложения?',
    aAz: 'Bəli. Fərdi investisiya, çoxmənzilli portfel, strateji biznes tərəfdaşlığı və korporativ təkliflər üzrə 4 fərqli əməkdaşlıq formatı mövcuddur. İnvestisiya bölməsindəki şəffaf kalkulyatorla öz ssenarinizi hesablaya və fərdi təklif sorğusu göndərə bilərsiniz.',
    aEn: 'Yes. We offer four tailored tracks: Individual Investment, Multi-Unit Portfolio, Strategic Partnership, and Corporate Offerings. Use our transparent Investment Calculator to model your own assumptions and request a consultation.',
    aRu: 'Да. Предусмотрены четыре формата: индивидуальные инвестиции, портфель из нескольких квартир, стратегическое партнёрство и корпоративные предложения. В разделе «Инвестиции» доступен интерактивный калькулятор.',
  },
  {
    id: 'faq_5',
    qAz: 'Satış ofisi ilə necə əlaqə saxlamaq olar?',
    qEn: 'How can I contact the sales office?',
    qRu: 'Как связаться с офисом продаж?',
    aAz: 'Əlaqə səhifəsindəki müraciət forması, sağ aşağı küncdəki WhatsApp düyməsi, telefon və ya e-mail vasitəsilə satış komandamızla birbaşa əlaqə saxlaya və ya geri zəng sifariş edə bilərsiniz.',
    aEn: 'You can reach our sales gallery via the Contact page inquiry form, the discreet WhatsApp button, telephone, email, or by requesting a callback directly from any apartment listing.',
    aRu: 'Вы можете связаться с отделом продаж через форму на странице «Контакты», кнопку WhatsApp, по телефону или заказать обратный звонок с любой карточки квартиры.',
  },
  {
    id: 'faq_6',
    qAz: 'Mənzil baxışı necə təşkil olunur?',
    qEn: 'How is a private viewing arranged?',
    qRu: 'Как организовать индивидуальный просмотр?',
    aAz: 'Əlaqə bölməsindən və ya bəyəndiyiniz mənzil kartından tarix seçərək fərdi görüş sifariş edə bilərsiniz. Satış məsləhətçimiz sizinlə əlaqə saxlayaraq uyğun vaxtda şəxsi təqdimat təşkil edəcək.',
    aEn: 'Select your preferred date through the Contact page or directly from any residence card. A private advisor will confirm your appointment for a tailored gallery presentation.',
    aRu: 'Выберите удобную дату на странице «Контакты» или прямо в карточке выбранной квартиры — персональный консультант подтвердит время индивидуальной презентации.',
  },
];
