import type { Lang } from '../types/cms';

export interface TranslationSchema {
  brandSlogan: string;
  nav: {
    home: string;
    about: string;
    apartments: string;
    infrastructure: string;
    gallery: string;
    location: string;
    investment: string;
    progress: string;
    news: string;
    contact: string;
    ctaContact: string;
    admin: string;
  };
  hero: {
    eyebrow: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scrollLabel: string;
    camFacade: string;
    camAerial: string;
    camPodium: string;
    camCourtyard: string;
    camReset: string;
    hideControls: string;
    showControls: string;
    dragHint: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    storyP1: string;
    storyP2: string;
    valuesTitle: string;
    values: Array<{ title: string; desc: string }>;
    logoPhilosophyEyebrow: string;
    logoPhilosophyTitle: string;
    logoPillars: Array<{ title: string; desc: string }>;
    ctaProgress: string;
    ctaBrochure: string;
  };
  infrastructure: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    expandDetails: string;
    collapseDetails: string;
    exploreAll: string;
  };
  apartments: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    demoBanner: string;
    allCategories: string;
    categories: Record<'studio' | 'residence' | 'duplex' | 'penthouse', string>;
    statuses: Record<'available' | 'reserved' | 'sold', string>;
    filterRooms: string;
    filterArea: string;
    filterFloor: string;
    filterPrice: string;
    filterStatus: string;
    any: string;
    resetFilters: string;
    showingCount: string;
    roomsUnit: string;
    floorLabel: string;
    areaLabel: string;
    balconyLabel: string;
    ceilingLabel: string;
    towerLabel: string;
    exposureLabel: string;
    priceLabel: string;
    viewDetails: string;
    compareAdd: string;
    compareAdded: string;
    compareOpen: string;
    compareTitle: string;
    compareClear: string;
    floorPlanTab: string;
    interiorTab: string;
    inquireThis: string;
    requestQuote: string;
    requestCallback: string;
    noMatches: string;
    demoTag: string;
  };
  investment: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    whyHeading: string;
    whyItems: Array<{ title: string; desc: string }>;
    proposalsHeading: string;
    selectProposal: string;
    calcHeading: string;
    calcSubtitle: string;
    calcDisclaimer: string;
    inputInitial: string;
    inputArea: string;
    inputPrice: string;
    inputMonthlyRent: string;
    inputYears: string;
    outAnnualRent: string;
    outAnnualYield: string;
    outTotalRent: string;
    outPricePerSqm: string;
    outScenarioLabel: string;
    formHeading: string;
    formSubtitle: string;
    fieldName: string;
    fieldPhone: string;
    fieldEmail: string;
    fieldBudget: string;
    fieldProposal: string;
    fieldNotes: string;
    ctaSubmit: string;
    submittedSuccess: string;
  };
  location: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    demoCoordNotice: string;
    exploreNearbyTitle: string;
    exploreNearbyHint: string;
    categories: {
      landmarks: string;
      shopping: string;
      education: string;
      healthcare: string;
      transit: string;
      dining: string;
    };
    loadingPlaces: string;
    selectCategoryPrompt: string;
    noPlacesFound: string;
    straightDistance: string;
    computeRoute: string;
    computingRoute: string;
    driveTime: string;
    routeDistance: string;
    openInGoogleMaps: string;
    routeDisclaimer: string;
    mapsUnavailable: string;
  };
  gallery: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    all: string;
    categories: Record<'exterior' | 'details' | 'territory' | 'landscape' | 'interior' | 'aerial', string>;
    zoomIn: string;
    zoomOut: string;
    close: string;
  };
  progress: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    overallProgress: string;
    demoNotice: string;
    statuses: Record<'completed' | 'in_progress' | 'upcoming', string>;
  };
  news: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    all: string;
    categories: Record<'project' | 'architecture' | 'investment' | 'events' | 'announcements', string>;
    readArticle: string;
    backToNews: string;
    shareLink: string;
    copied: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    quickTitle: string;
    quickApartment: string;
    quickQuote: string;
    quickInvestment: string;
    quickCallback: string;
    fieldName: string;
    fieldPhone: string;
    fieldEmail: string;
    fieldSubject: string;
    fieldDate: string;
    fieldMessage: string;
    ctaSubmit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    sendAnother: string;
    contextBanner: string;
    clearContext: string;
    infoPhone: string;
    infoEmail: string;
    infoOffice: string;
    infoHours: string;
    whatsappCta: string;
    brochureCta: string;
  };
  virtualTour: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    dragHint: string;
    resetView: string;
    scenes: {
      suite: string;
      podium: string;
      courtyard: string;
      spa: string;
    };
  };
  faq: {
    eyebrow: string;
    heading: string;
    subtitle: string;
  };
  footer: {
    navigation: string;
    explore: string;
    contactTitle: string;
    privacy: string;
    terms: string;
    rights: string;
    brochure: string;
    close: string;
    privacyBody: string;
    termsBody: string;
  };
  admin: {
    title: string;
    subtitle: string;
    signInGoogle: string;
    signOut: string;
    unauthorizedTitle: string;
    unauthorizedBody: string;
    tabs: {
      inquiries: string;
      apartments: string;
      gallery: string;
      progress: string;
      news: string;
      investments: string;
      settings: string;
    };
    seedDefaults: string;
    exportCsv: string;
    save: string;
    add: string;
    delete: string;
    saved: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationSchema> = {
  az: {
    brandSlogan: 'Şəhərin yeni imzası',
    nav: {
      home: 'Ana səhifə',
      about: 'Layihə haqqında',
      apartments: 'Mənzillər',
      infrastructure: 'İnfrastruktur',
      gallery: 'Qalereya',
      location: 'Məkan',
      investment: 'İnvestisiya',
      progress: 'Tikinti prosesi',
      news: 'Xəbərlər',
      contact: 'Əlaqə',
      ctaContact: 'Əlaqə saxla',
      admin: 'İdarəetmə',
    },
    hero: {
      eyebrow: 'AVENUE RESIDENCE',
      ctaPrimary: 'Mənzilləri kəşf et',
      ctaSecondary: 'Layihə haqqında',
      scrollLabel: 'Aşağı sürüşdürün',
      camFacade: 'Fasad',
      camAerial: 'Hava baxışı',
      camPodium: 'Podium',
      camCourtyard: 'Həyət',
      camReset: 'Sıfırla',
      hideControls: 'Gizlət',
      showControls: '3D Baxış',
      dragHint: '3D modeli fırlatmaq üçün sürüşdürün',
    },
    about: {
      eyebrow: 'LAYİHƏ HAQQINDA',
      heading: 'Sadəcə yaşayış deyil, yeni həyat tərzi.',
      lead: 'AVENUE RESIDENCE müasir memarlıq plastikası, qapalı yaşıllıq parkı və beşulduzlu xidmət mədəniyyətini bir ünvanda birləşdirir.',
      storyP1:
        'Kompleksin memarlığı isti travertin sütunların ritmi, bütün mərtəbələri qucaqlayan qövsvari ağ eyvan lentləri və ikiqat hündürlüklü qövsvari şüşə podium üzərində qurulub. Hər bir detal gün işığını, panoramik mənzərəni və sakinlərin məxfiliyini maksimum səviyyədə qorumaq üçün hesablanıb.',
      storyP2:
        'Perimetral planlama daxilində salınmış avtomobilsiz mərkəzi park, yaşıl dam terrasları və yeraltı parkinq həlli şəhər mərkəzində nadir sakitlik və uzunmüddətli yaşayış dəyəri yaradır.',
      valuesTitle: 'Brend dəyərlərimiz',
      values: [
        {
          title: 'Müasir memarlıq',
          desc: 'Şəhərin siluetinə yeni baxış gətirən estetik və funksional memarlıq.',
        },
        {
          title: 'Prestij',
          desc: 'Hər detalında zövq və keyfiyyət hiss olunan yaşayış mühiti.',
        },
        {
          title: 'Güvən',
          desc: 'Rahatlıq və təhlükəsizliyi ön planda saxlayan yaşayış konsepsiyası.',
        },
        {
          title: 'Keyfiyyət',
          desc: 'Uzunmüddətli dəyər və gündəlik komfort üçün düşünülmüş yanaşma.',
        },
      ],
      logoPhilosophyEyebrow: 'LOQONUN MƏNASI',
      logoPhilosophyTitle: 'Memarlıq yüksəlişinin qrafik imzası',
      logoPillars: [
        {
          title: 'Şaquli xətlər',
          desc: 'Yüksəliş, inkişaf və müasir memarlıq siluetini təmsil edir.',
        },
        {
          title: 'Hərf birləşməsi',
          desc: '“A” və “R” hərflərinin müasir qrafik monoqram interpretasiyasıdır.',
        },
        {
          title: 'Minimalist dizayn',
          desc: 'Sadəlik, zəriflik və dəyişməz zamansızlıq yaradır.',
        },
        {
          title: 'Şampan qızılı rəng',
          desc: 'Prestij, lüks, keyfiyyət və eksklüzivliyi ifadə edir.',
        },
      ],
      ctaProgress: 'Tikinti prosesinə bax',
      ctaBrochure: 'PDF Broşürü yüklə',
    },
    infrastructure: {
      eyebrow: 'LAYİHƏ İNFRASTRUKTURU',
      heading: 'Gündəlik həyatı zövqə çevirən imkanlar.',
      subtitle:
        'Sakinlərin rahatlığı, sağlamlığı və məxfiliyi üçün vahid konsepsiyada layihələndirilmiş eksklüziv məkanlar.',
      expandDetails: 'Ətraflı bax',
      collapseDetails: 'Bağla',
      exploreAll: 'Bütün infrastrukturu kəşf et',
    },
    apartments: {
      eyebrow: 'MƏNZİLLƏR VƏ PLANLAMALAR',
      heading: 'Mənzillər',
      subtitle:
        'Zərif nisbətlər, panoramik pəncərələr və qövsvari eyvanlarla layihələndirilmiş rezidensiya kolleksiyasını kəşf edin.',
      demoBanner:
        'Nümunə məlumatlar: Aşağıdakı qiymət, mərtəbə və mövcudluq göstəriciləri təqdimat xarakterlidir və yekun təsdiqlənmiş satış cədvəli admin paneldən yeniləndikdən sonra əks olunacaq.',
      allCategories: 'Hamısı',
      categories: {
        studio: 'Studiya',
        residence: 'Rezidensiya',
        duplex: 'Dupleks',
        penthouse: 'Penthaus',
      },
      statuses: {
        available: 'Mövcuddur',
        reserved: 'Rezerv edilib',
        sold: 'Satılıb',
      },
      filterRooms: 'Otaq sayı',
      filterArea: 'Sahə (m²)',
      filterFloor: 'Mərtəbə',
      filterPrice: 'Maks. qiymət (AZN)',
      filterStatus: 'Mövcudluq',
      any: 'Hamısı',
      resetFilters: 'Filtrləri sıfırla',
      showingCount: 'mənzil göstərilir',
      roomsUnit: 'otaq',
      floorLabel: 'Mərtəbə',
      areaLabel: 'Ümumi sahə',
      balconyLabel: 'Eyvan',
      ceilingLabel: 'Tavan hündürlüyü',
      towerLabel: 'Korpus',
      exposureLabel: 'İstiqamət',
      priceLabel: 'Təxmini qiymət',
      viewDetails: 'Ətraflı və planlama',
      compareAdd: 'Müqayisə et',
      compareAdded: 'Müqayisədə',
      compareOpen: 'Mənzilləri müqayisə et',
      compareTitle: 'Mənzil müqayisəsi',
      compareClear: 'Təmizlə',
      floorPlanTab: 'Mərtəbə planlaması (Nümunə)',
      interiorTab: 'İnteryer vizualizasiyası',
      inquireThis: 'Bu mənzillə maraqlanıram',
      requestQuote: 'Qiymət təklifi al',
      requestCallback: 'Geri zəng sifariş et',
      noMatches: 'Seçilmiş filtrlərə uyğun mənzil tapılmadı.',
      demoTag: 'Nümunə məlumat',
    },
    investment: {
      eyebrow: 'İNVESTİSİYA İMKANLARI',
      heading: 'İnvestisiya imkanları',
      subtitle:
        'AVENUE RESIDENCE güclü memarlıq kimliyi, seçilmiş yaşayış infrastrukturu və şəhər mərkəzinə yaxınlığı ilə uzunmüddətli daşınmaz əmlak mülkiyyəti üçün cəlbedici əsas yaradır.',
      whyHeading: 'Niyə Avenue Residence?',
      whyItems: [
        {
          title: 'Premium yaşayış mövqelənməsi',
          desc: 'Yüksək seqment alıcı və kirayəçi profilinə yönəlmiş vahid yaşayış standartı.',
        },
        {
          title: 'Seçilən memarlıq kimliyi',
          desc: 'Qövsvari eyvanlar, travertin fasad və yaşıl damlarla tanınan və zamana davamlı estetik imza.',
        },
        {
          title: 'Lokasiya üstünlükləri',
          desc: 'Şəhərin işgüzar, təhsil və mədəni mərkəzlərinə rahat əlçatanlıq.',
        },
        {
          title: 'Davamlı yaşayış tələbatı',
          desc: 'Keyfiyyətli yeni tikililərə və təhlükəsiz qapalı komplekslərə artan bazar marağı.',
        },
        {
          title: 'Tam həyat infrastrukturu',
          desc: 'Konsyerj, infinity hovuz, SPA, fitness və avtomobilsiz park əmlakın cazibədarlığını artırır.',
        },
        {
          title: 'Uzunmüddətli mülkiyyət dəyəri',
          desc: 'Keyfiyyətli tikinti materialları və peşəkar idarəetmə əmlak dəyərinin qorunmasını dəstəkləyir.',
        },
      ],
      proposalsHeading: 'İnvestisiya təklifləri',
      selectProposal: 'Bu təklif üzrə müraciət et',
      calcHeading: 'İnvestisiya kalkulyatoru',
      calcSubtitle:
        'Öz fərziyyələrinizi daxil edərək şəffaf icarə və mülkiyyət ssenarisini qiymətləndirin.',
      calcDisclaimer:
        'Vacib qeyd: Bütün nəticələr yalnız istifadəçinin daxil etdiyi təxmini parametrlər əsasında riyazi hesablamadır. Gələcək icarə gəliri, əmlak qiyməti və ya gəlirlilik üzrə heç bir maliyyə zəmanəti verilmir.',
      inputInitial: 'İlkin investisiya məbləği (AZN)',
      inputArea: 'Mənzilin sahəsi (m²)',
      inputPrice: 'Alış qiyməti (AZN)',
      inputMonthlyRent: 'Təxmini aylıq icarə gəliri (AZN)',
      inputYears: 'İnvestisiya müddəti (il)',
      outAnnualRent: 'Təxmini illik icarə gəliri',
      outAnnualYield: 'Təxmini illik ümumi gəlirlilik',
      outTotalRent: 'Müddət üzrə cəmi təxmini icarə',
      outPricePerSqm: '1 m² üzrə hesablanan dəyər',
      outScenarioLabel: 'Sadə investisiya ssenarisi (zəmanətsiz təxmini)',
      formHeading: 'İnvestisiya imkanlarını müzakirə edək.',
      formSubtitle:
        'Məlumatlarınızı daxil edin — investisiya məsləhətçimiz sizinlə əlaqə saxlayaraq fərdi materialları təqdim etsin.',
      fieldName: 'Ad və soyad',
      fieldPhone: 'Telefon',
      fieldEmail: 'E-mail',
      fieldBudget: 'İnvestisiya büdcəsi (AZN / USD)',
      fieldProposal: 'Maraqlanılan təklif',
      fieldNotes: 'Əlavə məlumat',
      ctaSubmit: 'İnvestisiya təklifi al',
      submittedSuccess:
        'İnvestisiya sorğunuz qeydə alındı. Mütəxəssisimiz qısa zamanda sizinlə əlaqə saxlayacaq.',
    },
    location: {
      eyebrow: 'MƏKAN VƏ ƏTRAF MÜHİT',
      heading: 'Məkan',
      subtitle:
        'İnteraktiv Google Maps xəritəsi vasitəsilə ətraf infrastrukturu və real obyektləri kateqoriyalara görə araşdırın.',
      demoCoordNotice:
        'Qeyd: Xəritə hazırda Bakı mərkəzi üzrə nümunə istinad koordinatında göstərilir. Layihənin yekun təsdiqlənmiş ünvanı və koordinatları admin paneldən dəyişdirilə bilər.',
      exploreNearbyTitle: 'Ətraf infrastruktur bələdçisi',
      exploreNearbyHint:
        'Canlı Google Maps Places məlumatları ilə yaxınlıqdakı obyektləri kəşf etmək üçün kateqoriya seçin.',
      categories: {
        landmarks: 'Görməli yerlər və parklar',
        shopping: 'Ticarət mərkəzləri',
        education: 'Təhsil müəssisələri',
        healthcare: 'Səhiyyə mərkəzləri',
        transit: 'İctimai nəqliyyat',
        dining: 'Restoran və kafelər',
      },
      loadingPlaces: 'Yaxınlıqdakı obyektlər yüklənir...',
      selectCategoryPrompt: 'Xəritədə qızılı markerlərlə görmək üçün yuxarıdan bir kateqoriya seçin.',
      noPlacesFound: 'Bu kateqoriya üzrə yaxınlıqda obyekt tapılmadı.',
      straightDistance: 'Təxmini düz xətt məsafəsi',
      computeRoute: 'Marşrutu hesabla',
      computingRoute: 'Marşrut hesablanır...',
      driveTime: 'Avtomobillə təxmini vaxt',
      routeDistance: 'Yol məsafəsi',
      openInGoogleMaps: 'Google Maps-də aç',
      routeDisclaimer: 'Məsafə və vaxt göstəriciləri canlı Google Maps Routes API nəticələrinə əsaslanır.',
      mapsUnavailable: 'Google Maps hazırda yüklənmədi. Zəhmət olmasa sonra yenidən yoxlayın.',
    },
    gallery: {
      eyebrow: 'MEMARLIQ QALEREYASI',
      heading: 'Qalereya',
      subtitle:
        'Avenue Residence-in xarici memarlıq plastikası, podium detalları, mərkəzi parkı və interyer atmosferi.',
      all: 'Hamısı',
      categories: {
        exterior: 'Xarici görünüş',
        details: 'Memarlıq detalları',
        territory: 'Kompleksin ərazisi',
        landscape: 'Landşaft',
        interior: 'İnteryer',
        aerial: 'Hava görüntüləri',
      },
      zoomIn: 'Yaxınlaşdır',
      zoomOut: 'Uzaqlaşdır',
      close: 'Bağla',
    },
    progress: {
      eyebrow: 'İNKİŞAF MƏRHƏLƏLƏRİ',
      heading: 'Tikinti prosesi',
      subtitle:
        'Layihənin mərhələlər üzrə icra qrafiki, aylıq yeniliklər və tamamlanma göstəriciləri.',
      overallProgress: 'Ümumi nümunə irəliləyiş',
      demoNotice:
        'Nümunə məlumatlar: Aşağıdakı tikinti mərhələləri redaktə edilə bilən nümunə qrafikdir və aktual sahə fotoları admin paneldən yenilənir.',
      statuses: {
        completed: 'Tamamlanıb',
        in_progress: 'İcra olunur',
        upcoming: 'Planlaşdırılır',
      },
    },
    news: {
      eyebrow: 'XƏBƏRLƏR VƏ YENİLİKLƏR',
      heading: 'Xəbərlər',
      subtitle: 'Layihə yenilikləri, memarlıq baxışları, investisiya şərhləri və rəsmi elanlar.',
      all: 'Hamısı',
      categories: {
        project: 'Layihə yenilikləri',
        architecture: 'Memarlıq',
        investment: 'İnvestisiya',
        events: 'Tədbirlər',
        announcements: 'Elanlar',
      },
      readArticle: 'Məqaləni oxu',
      backToNews: 'Bütün xəbərlərə qayıt',
      shareLink: 'Keçidi paylaş',
      copied: 'Keçid kopyalandı',
    },
    contact: {
      eyebrow: 'BİZİMLƏ ƏLAQƏ',
      heading: 'Bizimlə əlaqə',
      subtitle:
        'Fərdi mənzil seçimi, qiymət təklifi, investisiya görüşü və ya satış qalereyasına ziyarət üçün müraciət edin.',
      quickTitle: 'Sürətli müraciət seçimi',
      quickApartment: 'Mənzillərlə maraqlanıram',
      quickQuote: 'Qiymət təklifi al',
      quickInvestment: 'İnvestisiya təklifi al',
      quickCallback: 'Geri zəng sifariş et',
      fieldName: 'Ad və soyad',
      fieldPhone: 'Telefon nömrəsi',
      fieldEmail: 'E-mail',
      fieldSubject: 'Müraciətin mövzusu',
      fieldDate: 'Görüş üçün üstünlük verilən tarix (istəyə bağlı)',
      fieldMessage: 'Mesaj',
      ctaSubmit: 'Müraciət göndər',
      submitting: 'Göndərilir...',
      successTitle: 'Müraciətiniz qəbul olundu',
      successBody:
        'Avenue Residence satış komandası məlumatlarınızı aldı və ən qısa zamanda sizinlə əlaqə saxlayacaq.',
      sendAnother: 'Yeni müraciət göndər',
      contextBanner: 'Seçilmiş müraciət mövzusu',
      clearContext: 'Təmizlə',
      infoPhone: 'Telefon',
      infoEmail: 'E-mail',
      infoOffice: 'Satış ofisi',
      infoHours: 'İş saatları',
      whatsappCta: 'WhatsApp ilə yaz',
      brochureCta: 'Rəsmi PDF Broşürü yüklə',
    },
    virtualTour: {
      eyebrow: 'İNTERAKTİV PANORAMA',
      heading: '360° Memarlıq Təcrübəsi',
      subtitle:
        'Məkanı hər tərəfdən araşdırmaq üçün panoramanı üfüqi istiqamətdə sürüşdürün və ya aşağıdan zona seçin.',
      dragHint: 'Baxış bucağını dəyişmək üçün sürüşdürün',
      resetView: 'Mərkəzə qaytar',
      scenes: {
        suite: 'Künc Salonu',
        podium: 'Podium & Kolonnada',
        courtyard: 'Mərkəzi Park',
        spa: 'Infinity SPA',
      },
    },
    faq: {
      eyebrow: 'TEZ-TEZ VERİLƏN SUALLAR',
      heading: 'Suallar və cavablar',
      subtitle: 'Avenue Residence haqqında ən çox soruşulan məqamlar.',
    },
    footer: {
      navigation: 'Naviqasiya',
      explore: 'Kəşf et',
      contactTitle: 'Əlaqə',
      privacy: 'Məxfilik siyasəti',
      terms: 'İstifadə şərtləri',
      rights: 'Bütün hüquqlar qorunur.',
      brochure: 'PDF Broşür',
      close: 'Bağla',
      privacyBody:
        'AVENUE RESIDENCE veb-saytı vasitəsilə göndərilən əlaqə və investisiya müraciətləri (ad, telefon, e-mail) yalnız sizin sorğunuzu cavablandırmaq və fərdi məsləhət xidməti göstərmək məqsədilə qorunan bazada saxlanılır. Məlumatlar üçüncü tərəflərə ötürülmür. Məkan bölməsində Google Maps Platform xidmətlərindən istifadə olunur və Google Məxfilik Siyasəti tətbiq edilir.',
      termsBody:
        'Bu veb-saytda təqdim olunan memarlıq vizualizasiyaları, nümunə mənzil qiymətləri, planlamalar, tikinti qrafiki və investisiya kalkulyatoru nəticələri məlumatlandırma xarakterlidir və rəsmi satış müqaviləsi əvəzi deyildir. Google Maps xəritə funksiyalarının istifadəsi Google Maps Son İstifadəçi Şərtlərinə tabedir.',
    },
    admin: {
      title: 'AVENUE RESIDENCE — İdarəetmə Paneli',
      subtitle: 'Mənzillər, xəbərlər, tikinti mərhələləri, qalereya, investisiya təklifləri və müraciətlərin idarə olunması.',
      signInGoogle: 'Google hesabı ilə daxil ol',
      signOut: 'Çıxış',
      unauthorizedTitle: 'Giriş icazəsi təsdiqlənmədi',
      unauthorizedBody:
        'Bu bölmə yalnız səlahiyyətli Avenue Residence administratorları üçün əlçatandır.',
      tabs: {
        inquiries: 'Müraciətlər',
        apartments: 'Mənzillər',
        gallery: 'Qalereya',
        progress: 'Tikinti prosesi',
        news: 'Xəbərlər',
        investments: 'İnvestisiya',
        settings: 'Sayt tənzimləmələri',
      },
      seedDefaults: 'Nümunə məlumatları bazaya yaz',
      exportCsv: 'CSV yüklə',
      save: 'Yadda saxla',
      add: 'Yeni əlavə et',
      delete: 'Sil',
      saved: 'Yadda saxlanıldı',
    },
  },
  en: {
    brandSlogan: 'The city’s new signature',
    nav: {
      home: 'Home',
      about: 'About',
      apartments: 'Residences',
      infrastructure: 'Amenities',
      gallery: 'Gallery',
      location: 'Location',
      investment: 'Investment',
      progress: 'Progress',
      news: 'News',
      contact: 'Contact',
      ctaContact: 'Inquire',
      admin: 'Admin',
    },
    hero: {
      eyebrow: 'AVENUE RESIDENCE',
      ctaPrimary: 'Explore Residences',
      ctaSecondary: 'About the Project',
      scrollLabel: 'Scroll to discover',
      camFacade: 'Facade',
      camAerial: 'Aerial',
      camPodium: 'Podium',
      camCourtyard: 'Courtyard',
      camReset: 'Reset',
      hideControls: 'Hide',
      showControls: '3D Views',
      dragHint: 'Drag to orbit the 3D architecture',
    },
    about: {
      eyebrow: 'ABOUT THE PROJECT',
      heading: 'Not merely a residence, a new way of living.',
      lead: 'AVENUE RESIDENCE brings together sculptural contemporary architecture, a car-free botanical courtyard, and five-star hospitality in one address.',
      storyP1:
        'Defined by warm travertine piers, continuous curved ivory balcony ribbons wrapping every elevation, and a double-height curved glass retail podium, each proportion is crafted to maximize daylight, horizon views, and acoustic serenity.',
      storyP2:
        'Within its perimeter-block masterplan, a tranquil central park, planted green rooftops, and full subterranean parking preserve quiet urban exclusivity and enduring long-term value.',
      valuesTitle: 'Our Brand Pillars',
      values: [
        {
          title: 'Contemporary Architecture',
          desc: 'Aesthetic and functional architecture bringing a refined new silhouette to the city.',
        },
        {
          title: 'Prestige',
          desc: 'A residential environment where taste, craft, and distinction are felt in every detail.',
        },
        {
          title: 'Trust',
          desc: 'A living concept that places comfort, privacy, and resident security first.',
        },
        {
          title: 'Quality',
          desc: 'A deliberate commitment to enduring value and effortless daily comfort.',
        },
      ],
      logoPhilosophyEyebrow: 'EMBLEM PHILOSOPHY',
      logoPhilosophyTitle: 'The architectural signature of elevation',
      logoPillars: [
        {
          title: 'Vertical Lines',
          desc: 'Symbolize ascent, progress, and contemporary architectural form.',
        },
        {
          title: 'Monogram Fusion',
          desc: 'A refined graphic synthesis of the letters “A” and “R”.',
        },
        {
          title: 'Minimalist Craft',
          desc: 'Creates clarity, restraint, and timeless visual presence.',
        },
        {
          title: 'Champagne Gold',
          desc: 'Expresses prestige, quiet luxury, quality, and exclusivity.',
        },
      ],
      ctaProgress: 'View Construction Progress',
      ctaBrochure: 'Download PDF Brochure',
    },
    infrastructure: {
      eyebrow: 'RESIDENTIAL AMENITIES',
      heading: 'Curated infrastructure for effortless living.',
      subtitle:
        'Private wellness, hospitality, and landscape spaces designed exclusively for Avenue Residence owners.',
      expandDetails: 'Explore details',
      collapseDetails: 'Close',
      exploreAll: 'Explore All Amenities',
    },
    apartments: {
      eyebrow: 'RESIDENCES & FLOOR PLANS',
      heading: 'Residences',
      subtitle:
        'Discover luminous apartments framed by floor-to-ceiling glazing and signature curved corner terraces.',
      demoBanner:
        'Demonstration data: Listed prices, floor levels, and availability are editable sample figures until verified release schedules are published via the Admin Panel.',
      allCategories: 'All',
      categories: {
        studio: 'Studio',
        residence: 'Residence',
        duplex: 'Duplex',
        penthouse: 'Penthouse',
      },
      statuses: {
        available: 'Available',
        reserved: 'Reserved',
        sold: 'Sold',
      },
      filterRooms: 'Rooms',
      filterArea: 'Area (m²)',
      filterFloor: 'Floor',
      filterPrice: 'Max Price (AZN)',
      filterStatus: 'Availability',
      any: 'Any',
      resetFilters: 'Reset filters',
      showingCount: 'residences shown',
      roomsUnit: 'rooms',
      floorLabel: 'Floor',
      areaLabel: 'Total Area',
      balconyLabel: 'Balcony',
      ceilingLabel: 'Ceiling Height',
      towerLabel: 'Block',
      exposureLabel: 'Exposure',
      priceLabel: 'Sample Price',
      viewDetails: 'Details & Plan',
      compareAdd: 'Compare',
      compareAdded: 'Comparing',
      compareOpen: 'Compare Selected',
      compareTitle: 'Residence Comparison',
      compareClear: 'Clear',
      floorPlanTab: 'Floor Plan (Sample)',
      interiorTab: 'Interior Visualization',
      inquireThis: 'Inquire About This Unit',
      requestQuote: 'Request Price Offer',
      requestCallback: 'Request Callback',
      noMatches: 'No residences match the selected filters.',
      demoTag: 'Sample data',
    },
    investment: {
      eyebrow: 'INVESTMENT OPPORTUNITIES',
      heading: 'Investment Opportunities',
      subtitle:
        'AVENUE RESIDENCE combines architectural distinction, private amenities, and prime positioning as a compelling long-term real estate holding.',
      whyHeading: 'Why Avenue Residence?',
      whyItems: [
        {
          title: 'Prime Positioning',
          desc: 'Cohesive upper-tier residential standards aligned with discerning buyers and tenants.',
        },
        {
          title: 'Architectural Identity',
          desc: 'Recognizable curved terraces, warm stone facades, and green roofs built for permanence.',
        },
        {
          title: 'Location Advantage',
          desc: 'Seamless access to business, educational, and cultural city destinations.',
        },
        {
          title: 'Residential Demand',
          desc: 'Sustained interest in modern, secure, full-service urban communities.',
        },
        {
          title: 'Lifestyle Infrastructure',
          desc: 'Concierge, infinity pool, SPA, fitness, and private park elevate asset appeal.',
        },
        {
          title: 'Long-Term Ownership',
          desc: 'Material integrity and disciplined property management support enduring value.',
        },
      ],
      proposalsHeading: 'Investment Formats',
      selectProposal: 'Discuss this format',
      calcHeading: 'Investment Calculator',
      calcSubtitle:
        'Enter your own assumptions to explore transparent rental and ownership figures.',
      calcDisclaimer:
        'Important notice: All outputs are simple mathematical illustrations based solely on user-entered assumptions. No rental income, appreciation, or financial return is guaranteed.',
      inputInitial: 'Initial Investment (AZN)',
      inputArea: 'Apartment Area (m²)',
      inputPrice: 'Purchase Price (AZN)',
      inputMonthlyRent: 'Estimated Monthly Rent (AZN)',
      inputYears: 'Holding Horizon (years)',
      outAnnualRent: 'Estimated Annual Rent',
      outAnnualYield: 'Estimated Gross Annual Yield',
      outTotalRent: 'Cumulative Estimated Rent',
      outPricePerSqm: 'Implied Value per m²',
      outScenarioLabel: 'Simple Scenario Illustration (non-guaranteed estimate)',
      formHeading: 'Let’s discuss investment opportunities.',
      formSubtitle:
        'Share your preferences and our private investment desk will prepare tailored materials.',
      fieldName: 'Full Name',
      fieldPhone: 'Phone',
      fieldEmail: 'Email',
      fieldBudget: 'Investment Budget (AZN / USD)',
      fieldProposal: 'Proposal of Interest',
      fieldNotes: 'Additional Notes',
      ctaSubmit: 'Request Investment Proposal',
      submittedSuccess:
        'Your investment inquiry has been registered. Our advisory team will contact you shortly.',
    },
    location: {
      eyebrow: 'LOCATION & SURROUNDINGS',
      heading: 'Location',
      subtitle:
        'Explore the surrounding urban fabric and live nearby amenities via interactive Google Maps.',
      demoCoordNotice:
        'Note: The map currently displays a central Baku reference coordinate. Final verified parcel coordinates and address can be updated in the Admin Panel.',
      exploreNearbyTitle: 'Distance & Surroundings Explorer',
      exploreNearbyHint:
        'Select a category to discover verified nearby places directly from Google Maps Places.',
      categories: {
        landmarks: 'Landmarks & Parks',
        shopping: 'Shopping Centers',
        education: 'Education',
        healthcare: 'Healthcare',
        transit: 'Public Transit',
        dining: 'Dining & Cafes',
      },
      loadingPlaces: 'Loading nearby places...',
      selectCategoryPrompt: 'Choose a category above to inspect nearby destinations with custom gold markers.',
      noPlacesFound: 'No places found nearby in this category.',
      straightDistance: 'Approx. straight-line distance',
      computeRoute: 'Compute Route',
      computingRoute: 'Computing route...',
      driveTime: 'Est. driving time',
      routeDistance: 'Route distance',
      openInGoogleMaps: 'Open in Google Maps',
      routeDisclaimer: 'Travel distance and duration are computed live via Google Maps Routes API.',
      mapsUnavailable: 'Google Maps could not be loaded right now.',
    },
    gallery: {
      eyebrow: 'ARCHITECTURAL GALLERY',
      heading: 'Gallery',
      subtitle:
        'Architectural perspectives, curved facade craft, inner parklands, and bespoke interiors.',
      all: 'All',
      categories: {
        exterior: 'Exterior',
        details: 'Architectural Details',
        territory: 'Complex Grounds',
        landscape: 'Landscape',
        interior: 'Interiors',
        aerial: 'Aerial Views',
      },
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      close: 'Close',
    },
    progress: {
      eyebrow: 'DEVELOPMENT TIMELINE',
      heading: 'Construction Progress',
      subtitle:
        'Stage-by-stage construction milestones, progress updates, and completion roadmap.',
      overallProgress: 'Overall Sample Progress',
      demoNotice:
        'Demonstration timeline: Milestones and percentages below are editable sample data until updated with live site reports via the Admin Panel.',
      statuses: {
        completed: 'Completed',
        in_progress: 'In Progress',
        upcoming: 'Scheduled',
      },
    },
    news: {
      eyebrow: 'JOURNAL & UPDATES',
      heading: 'News & Insights',
      subtitle: 'Project announcements, architectural stories, investment commentary, and private events.',
      all: 'All',
      categories: {
        project: 'Project Updates',
        architecture: 'Architecture',
        investment: 'Investment',
        events: 'Events',
        announcements: 'Announcements',
      },
      readArticle: 'Read article',
      backToNews: 'Back to all news',
      shareLink: 'Share link',
      copied: 'Link copied',
    },
    contact: {
      eyebrow: 'PRIVATE CONSULTATION',
      heading: 'Contact Us',
      subtitle:
        'Connect with our private sales gallery for residence portfolios, pricing proposals, or a personal viewing.',
      quickTitle: 'Quick Inquiry Presets',
      quickApartment: 'Residence Inquiry',
      quickQuote: 'Request Price Quote',
      quickInvestment: 'Investment Proposal',
      quickCallback: 'Request Callback',
      fieldName: 'Full Name',
      fieldPhone: 'Phone Number',
      fieldEmail: 'Email Address',
      fieldSubject: 'Inquiry Subject',
      fieldDate: 'Preferred Viewing Date (optional)',
      fieldMessage: 'Message',
      ctaSubmit: 'Send Inquiry',
      submitting: 'Submitting...',
      successTitle: 'Inquiry Received',
      successBody:
        'Thank you. An Avenue Residence advisor has received your message and will respond promptly.',
      sendAnother: 'Send Another Inquiry',
      contextBanner: 'Selected inquiry context',
      clearContext: 'Clear',
      infoPhone: 'Telephone',
      infoEmail: 'Email',
      infoOffice: 'Sales Gallery',
      infoHours: 'Gallery Hours',
      whatsappCta: 'Message on WhatsApp',
      brochureCta: 'Download Official PDF Brochure',
    },
    virtualTour: {
      eyebrow: 'INTERACTIVE PANORAMA',
      heading: '360° Spatial Preview',
      subtitle:
        'Drag horizontally to explore the panoramic architecture or switch spaces below.',
      dragHint: 'Drag horizontally to pan the space',
      resetView: 'Center View',
      scenes: {
        suite: 'Corner Salon',
        podium: 'Podium & Colonnade',
        courtyard: 'Central Park',
        spa: 'Infinity SPA',
      },
    },
    faq: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      heading: 'Questions & Answers',
      subtitle: 'Key details about Avenue Residence.',
    },
    footer: {
      navigation: 'Navigation',
      explore: 'Discover',
      contactTitle: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      rights: 'All rights reserved.',
      brochure: 'PDF Brochure',
      close: 'Close',
      privacyBody:
        'Personal details submitted through Avenue Residence contact and investment forms are securely stored solely to respond to your inquiry and provide private consultation. We never sell or share visitor data with third parties. Interactive map features utilize Google Maps Platform and are subject to Google’s Privacy Policy.',
      termsBody:
        'Architectural renders, sample apartment pricing, floor plans, progress schedules, and investment calculator figures presented on this website are for informational demonstration purposes and do not constitute a binding offer. Use of Google Maps features is subject to the Google Maps End User Additional Terms of Service.',
    },
    admin: {
      title: 'AVENUE RESIDENCE — Admin CMS',
      subtitle: 'Manage residences, news, construction milestones, gallery visuals, investment tiers, and incoming leads.',
      signInGoogle: 'Sign in with Google',
      signOut: 'Sign Out',
      unauthorizedTitle: 'Administrator Access Required',
      unauthorizedBody:
        'This management portal is restricted to verified Avenue Residence administrators.',
      tabs: {
        inquiries: 'Leads',
        apartments: 'Residences',
        gallery: 'Gallery',
        progress: 'Progress',
        news: 'News',
        investments: 'Investment',
        settings: 'Site Settings',
      },
      seedDefaults: 'Seed Sample Data to Firestore',
      exportCsv: 'Export CSV',
      save: 'Save',
      add: 'Add New',
      delete: 'Delete',
      saved: 'Saved',
    },
  },
  ru: {
    brandSlogan: 'Новая подпись города',
    nav: {
      home: 'Главная',
      about: 'О проекте',
      apartments: 'Квартиры',
      infrastructure: 'Инфраструктура',
      gallery: 'Галерея',
      location: 'Локация',
      investment: 'Инвестиции',
      progress: 'Ход строительства',
      news: 'Новости',
      contact: 'Контакты',
      ctaContact: 'Связаться',
      admin: 'Админ',
    },
    hero: {
      eyebrow: 'AVENUE RESIDENCE',
      ctaPrimary: 'Выбрать квартиру',
      ctaSecondary: 'О проекте',
      scrollLabel: 'Листайте вниз',
      camFacade: 'Фасад',
      camAerial: 'С высоты',
      camPodium: 'Подиум',
      camCourtyard: 'Двор-парк',
      camReset: 'Сброс',
      hideControls: 'Скрыть',
      showControls: '3D Ракурсы',
      dragHint: 'Перетащите для обзора 3D-модели',
    },
    about: {
      eyebrow: 'О ПРОЕКТЕ',
      heading: 'Не просто жильё, а новый образ жизни.',
      lead: 'AVENUE RESIDENCE объединяет выразительную современную архитектуру, приватный внутренний парк и сервис уровня пятизвёздочного отеля.',
      storyP1:
        'Архитектурный образ комплекса формируют пилоны из тёплого травертина, непрерывные скруглённые ленты светлых балконов и двусветный стеклянный подиум. Каждая пропорция продумана для максимальной инсоляции, панорамных видов и приватности резидентов.',
      storyP2:
        'Закрытый пешеходный двор-парк, озеленённые кровли и подземный паркинг формируют редкое сочетание городской динамики, тишины и долгосрочной ценности.',
      valuesTitle: 'Ценности бренда',
      values: [
        {
          title: 'Современная архитектура',
          desc: 'Эстетичная и функциональная архитектура, формирующая новый силуэт города.',
        },
        {
          title: 'Престиж',
          desc: 'Жилая среда, в каждой детали которой ощущаются вкус и безупречное качество.',
        },
        {
          title: 'Доверие',
          desc: 'Концепция жизни, ставящая комфорт, приватность и безопасность на первый план.',
        },
        {
          title: 'Качество',
          desc: 'Продуманный подход к долговечной ценности и ежедневному комфорту.',
        },
      ],
      logoPhilosophyEyebrow: 'ФИЛОСОФИЯ ЛОГОТИПА',
      logoPhilosophyTitle: 'Графическая подпись архитектурного восхождения',
      logoPillars: [
        {
          title: 'Вертикальные линии',
          desc: 'Олицетворяют стремление вверх, развитие и современную архитектуру.',
        },
        {
          title: 'Монограмма A и R',
          desc: 'Современная графическая интерпретация инициалов Avenue Residence.',
        },
        {
          title: 'Минимализм',
          desc: 'Создаёт чистоту линий, элегантность и вневременной характер.',
        },
        {
          title: 'Золото шампань',
          desc: 'Подчёркивает престиж, статус, качество и исключительность.',
        },
      ],
      ctaProgress: 'Смотреть ход строительства',
      ctaBrochure: 'Скачать PDF-брошюру',
    },
    infrastructure: {
      eyebrow: 'ИНФРАСТРУКТУРА КОМПЛЕКСА',
      heading: 'Пространство исключительного комфорта.',
      subtitle:
        'Приватные сервисы, велнес-зоны и зелёная территория, созданные исключительно для резидентов.',
      expandDetails: 'Подробнее',
      collapseDetails: 'Свернуть',
      exploreAll: 'Вся инфраструктура',
    },
    apartments: {
      eyebrow: 'КВАРТИРЫ И ПЛАНИРОВКИ',
      heading: 'Квартиры',
      subtitle:
        'Изучите коллекцию резиденций с панорамным остеклением и фирменными скруглёнными балконами.',
      demoBanner:
        'Демонстрационные данные: указанные цены, этажи и статусы носят ознакомительный характер и обновляются из админ-панели после утверждения прайс-листа.',
      allCategories: 'Все',
      categories: {
        studio: 'Студия',
        residence: 'Резиденция',
        duplex: 'Дуплекс',
        penthouse: 'Пентхаус',
      },
      statuses: {
        available: 'Свободна',
        reserved: 'Бронь',
        sold: 'Продана',
      },
      filterRooms: 'Комнаты',
      filterArea: 'Площадь (м²)',
      filterFloor: 'Этаж',
      filterPrice: 'Макс. цена (AZN)',
      filterStatus: 'Статус',
      any: 'Все',
      resetFilters: 'Сбросить фильтры',
      showingCount: 'квартир найдено',
      roomsUnit: 'комн.',
      floorLabel: 'Этаж',
      areaLabel: 'Общая площадь',
      balconyLabel: 'Балкон',
      ceilingLabel: 'Высота потолков',
      towerLabel: 'Корпус',
      exposureLabel: 'Ориентация',
      priceLabel: 'Ориентировочная цена',
      viewDetails: 'Подробнее и план',
      compareAdd: 'Сравнить',
      compareAdded: 'В сравнении',
      compareOpen: 'Сравнить выбранные',
      compareTitle: 'Сравнение квартир',
      compareClear: 'Очистить',
      floorPlanTab: 'Планировка (образец)',
      interiorTab: 'Визуализация интерьера',
      inquireThis: 'Запросить эту квартиру',
      requestQuote: 'Получить прайс-предложение',
      requestCallback: 'Заказать обратный звонок',
      noMatches: 'По выбранным параметрам квартиры не найдены.',
      demoTag: 'Демо-данные',
    },
    investment: {
      eyebrow: 'ИНВЕСТИЦИОННЫЕ ВОЗМОЖНОСТИ',
      heading: 'Инвестиционные возможности',
      subtitle:
        'AVENUE RESIDENCE сочетает выразительную архитектуру, приватную инфраструктуру и сильное позиционирование для долгосрочного владения недвижимостью.',
      whyHeading: 'Почему Avenue Residence?',
      whyItems: [
        {
          title: 'Премиальное позиционирование',
          desc: 'Единая однородная среда, ориентированная на взыскательных покупателей и арендаторов.',
        },
        {
          title: 'Архитектурная идентичность',
          desc: 'Узнаваемые скруглённые балконы, натуральный камень и зелёные кровли вне времени.',
        },
        {
          title: 'Преимущества локации',
          desc: 'Удобная транспортная и деловая связность с ключевыми точками города.',
        },
        {
          title: 'Устойчивый спрос',
          desc: 'Высокий интерес к современным закрытым комплексам с полным сервисом.',
        },
        {
          title: 'Инфраструктура жизни',
          desc: 'Консьерж, бассейн infinity, SPA, фитнес и парк усиливают привлекательность актива.',
        },
        {
          title: 'Долгосрочная ценность',
          desc: 'Качественные материалы и профессиональное управление поддерживают стоимость объекта.',
        },
      ],
      proposalsHeading: 'Форматы инвестиций',
      selectProposal: 'Обсудить этот формат',
      calcHeading: 'Инвестиционный калькулятор',
      calcSubtitle:
        'Введите собственные параметры, чтобы оценить прозрачный расчёт аренды и владения.',
      calcDisclaimer:
        'Важное примечание: все показатели являются математическим расчётом на основе введённых пользователем предположений и не представляют собой гарантированную доходность.',
      inputInitial: 'Первоначальный взнос (AZN)',
      inputArea: 'Площадь квартиры (м²)',
      inputPrice: 'Стоимость покупки (AZN)',
      inputMonthlyRent: 'Ожидаемая аренда в месяц (AZN)',
      inputYears: 'Горизонт инвестиций (лет)',
      outAnnualRent: 'Ориентировочный годовой доход от аренды',
      outAnnualYield: 'Ориентировочная годовая доходность',
      outTotalRent: 'Суммарная аренда за период',
      outPricePerSqm: 'Стоимость за 1 м²',
      outScenarioLabel: 'Базовый сценарий (ориентировочный расчёт без гарантий)',
      formHeading: 'Обсудим инвестиционные возможности.',
      formSubtitle:
        'Оставьте контакты — наш инвестиционный консультант подготовит персональную презентацию.',
      fieldName: 'Имя и фамилия',
      fieldPhone: 'Телефон',
      fieldEmail: 'E-mail',
      fieldBudget: 'Инвестиционный бюджет (AZN / USD)',
      fieldProposal: 'Интересующий формат',
      fieldNotes: 'Дополнительная информация',
      ctaSubmit: 'Получить инвест-предложение',
      submittedSuccess:
        'Ваш инвестиционный запрос получен. Консультант свяжется с вами в ближайшее время.',
    },
    location: {
      eyebrow: 'ЛОКАЦИЯ И ОКРУЖЕНИЕ',
      heading: 'Локация',
      subtitle:
        'Изучите городское окружение и ближайшие объекты на интерактивной карте Google Maps.',
      demoCoordNotice:
        'Примечание: на карте указана ориентировочная точка в центре Баку. Точные координаты и адрес участка обновляются в админ-панели.',
      exploreNearbyTitle: 'Исследователь окружения',
      exploreNearbyHint:
        'Выберите категорию, чтобы загрузить реальные ближайшие объекты через Google Maps Places.',
      categories: {
        landmarks: 'Парки и достопримечательности',
        shopping: 'Торговые центры',
        education: 'Образование',
        healthcare: 'Медицина',
        transit: 'Общественный транспорт',
        dining: 'Рестораны и кафе',
      },
      loadingPlaces: 'Загрузка ближайших объектов...',
      selectCategoryPrompt: 'Выберите категорию выше, чтобы увидеть объекты на карте с золотыми маркерами.',
      noPlacesFound: 'В этой категории поблизости объекты не найдены.',
      straightDistance: 'Расстояние по прямой',
      computeRoute: 'Построить маршрут',
      computingRoute: 'Расчёт маршрута...',
      driveTime: 'Ориентировочное время в пути',
      routeDistance: 'Длина маршрута',
      openInGoogleMaps: 'Открыть в Google Maps',
      routeDisclaimer: 'Расстояние и время в пути рассчитываются в реальном времени через Google Maps Routes API.',
      mapsUnavailable: 'Карта Google Maps временно недоступна.',
    },
    gallery: {
      eyebrow: 'АРХИТЕКТУРНАЯ ГАЛЕРЕЯ',
      heading: 'Галерея',
      subtitle:
        'Фасадная пластика, детали подиума, внутренний парк и атмосфера интерьеров Avenue Residence.',
      all: 'Все',
      categories: {
        exterior: 'Экстерьер',
        details: 'Детали архитектуры',
        territory: 'Территория комплекса',
        landscape: 'Ландшафт',
        interior: 'Интерьеры',
        aerial: 'Аэросъёмка',
      },
      zoomIn: 'Увеличить',
      zoomOut: 'Уменьшить',
      close: 'Закрыть',
    },
    progress: {
      eyebrow: 'ЭТАПЫ РЕАЛИЗАЦИИ',
      heading: 'Ход строительства',
      subtitle:
        'График строительных этапов, ежемесячные обновления и прогресс реализации.',
      overallProgress: 'Общий демо-прогресс',
      demoNotice:
        'Демонстрационные данные: этапы и проценты ниже являются редактируемым образцом и обновляются из админ-панели.',
      statuses: {
        completed: 'Завершён',
        in_progress: 'В работе',
        upcoming: 'Запланирован',
      },
    },
    news: {
      eyebrow: 'НОВОСТИ И СОБЫТИЯ',
      heading: 'Новости',
      subtitle: 'Новости проекта, архитектурные обзоры, инвестиционная аналитика и анонсы.',
      all: 'Все',
      categories: {
        project: 'Новости проекта',
        architecture: 'Архитектура',
        investment: 'Инвестиции',
        events: 'События',
        announcements: 'Объявления',
      },
      readArticle: 'Читать статью',
      backToNews: 'Ко всем новостям',
      shareLink: 'Поделиться ссылкой',
      copied: 'Ссылка скопирована',
    },
    contact: {
      eyebrow: 'СВЯЗАТЬСЯ С НАМИ',
      heading: 'Контакты',
      subtitle:
        'Свяжитесь с нашей галереей продаж для подбора квартиры, получения прайса или записи на персональный просмотр.',
      quickTitle: 'Быстрый выбор темы',
      quickApartment: 'Интересуюсь квартирами',
      quickQuote: 'Получить прайс-предложение',
      quickInvestment: 'Инвестиционное предложение',
      quickCallback: 'Заказать обратный звонок',
      fieldName: 'Имя и фамилия',
      fieldPhone: 'Номер телефона',
      fieldEmail: 'E-mail',
      fieldSubject: 'Тема обращения',
      fieldDate: 'Предпочитаемая дата просмотра (необязательно)',
      fieldMessage: 'Сообщение',
      ctaSubmit: 'Отправить запрос',
      submitting: 'Отправка...',
      successTitle: 'Обращение принято',
      successBody:
        'Спасибо! Консультант Avenue Residence получил ваш запрос и свяжется с вами в ближайшее время.',
      sendAnother: 'Отправить ещё запрос',
      contextBanner: 'Выбранный контекст обращения',
      clearContext: 'Сбросить',
      infoPhone: 'Телефон',
      infoEmail: 'E-mail',
      infoOffice: 'Офис продаж',
      infoHours: 'Часы работы',
      whatsappCta: 'Написать в WhatsApp',
      brochureCta: 'Скачать PDF-брошюру',
    },
    virtualTour: {
      eyebrow: 'ИНТЕРАКТИВНАЯ ПАНОРАМА',
      heading: '360° Архитектурный обзор',
      subtitle:
        'Перетаскивайте изображение по горизонтали, чтобы осмотреть пространство, или переключайте локации ниже.',
      dragHint: 'Перетащите изображение для панорамного обзора',
      resetView: 'По центру',
      scenes: {
        suite: 'Угловая гостиная',
        podium: 'Подиум и колоннада',
        courtyard: 'Центральный парк',
        spa: 'Infinity SPA',
      },
    },
    faq: {
      eyebrow: 'ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ',
      heading: 'Вопросы и ответы',
      subtitle: 'Ключевая информация о проекте Avenue Residence.',
    },
    footer: {
      navigation: 'Навигация',
      explore: 'Разделы',
      contactTitle: 'Контакты',
      privacy: 'Политика конфиденциальности',
      terms: 'Условия использования',
      rights: 'Все права защищены.',
      brochure: 'PDF-брошюра',
      close: 'Закрыть',
      privacyBody:
        'Персональные данные, отправленные через формы Avenue Residence, хранятся в защищённой базе исключительно для обработки вашего обращения и консультации. Интерактивная карта использует Google Maps Platform в соответствии с Политикой конфиденциальности Google.',
      termsBody:
        'Визуализации, демонстрационные цены, планировки, график строительства и расчёты калькулятора на сайте носят информационный характер и не являются публичной офертой. Использование функций Google Maps регулируется Дополнительными условиями использования Google Maps.',
    },
    admin: {
      title: 'AVENUE RESIDENCE — Панель управления',
      subtitle: 'Управление квартирами, новостями, ходом строительства, галереей, инвестициями и заявками.',
      signInGoogle: 'Войти через Google',
      signOut: 'Выйти',
      unauthorizedTitle: 'Требуются права администратора',
      unauthorizedBody:
        'Данный раздел доступен только авторизованным администраторам Avenue Residence.',
      tabs: {
        inquiries: 'Заявки',
        apartments: 'Квартиры',
        gallery: 'Галерея',
        progress: 'Строительство',
        news: 'Новости',
        investments: 'Инвестиции',
        settings: 'Настройки сайта',
      },
      seedDefaults: 'Загрузить демо-данные в базу',
      exportCsv: 'Скачать CSV',
      save: 'Сохранить',
      add: 'Добавить',
      delete: 'Удалить',
      saved: 'Сохранено',
    },
  },
};
