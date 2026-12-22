import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'sunstate-v1',
  updatedAt: '2026-12-22T12:00:00.000Z',
  theme: {
    primaryColor: '#A9B7A0',
    primaryDarkColor: '#8D9E83',
    accentColor: '#B5C2AD',
    lightGreenColor: '#A9B7A0',
    darkSurfaceColor: '#232824',
    darkCardColor: '#2D342E',
  },
  business: {
    businessName: 'Florida SunState Land Clearing & Services LLC',
    shortName: 'Florida SunState',
    brandMonogram: 'FSS',
    ownerName: 'Maykel Lopez Mazaira',
    assistantName: 'Claire',
    primaryKeyword: {
      en: 'Forestry Mulching & Land Clearing',
      es: 'Triturado Forestal y Desmonte',
    },
    cityState: 'Hudson, FL',
    serviceArea:
      'Pasco, Hernando, Hillsborough & surrounding Florida areas (Hudson, Spring Hill, Brooksville, New Port Richey, Port Richey, Land O’ Lakes, Wesley Chapel & Tampa)',
    serviceCities: [
      'Hudson, FL',
      'Spring Hill, FL',
      'Brooksville, FL',
      'New Port Richey, FL',
      'Wesley Chapel, FL',
      'Tampa, FL',
      'Land O’ Lakes, FL',
    ],
    phone: '(813) 527-5076',
    phoneHref: 'tel:+18135275076',
    email: '',
    operatingHours: {
      en: 'Mon–Sun by Appointment · Free Estimates',
      es: 'Lun–Dom con Cita · Estimados Gratis',
    },
    googleRating: 5.0,
    googleReviewCount: 0,
    googleRatingLabel: {
      en: 'Free Estimates · Residential & Commercial',
      es: 'Estimados Gratis · Residencial y Comercial',
    },
    logoUrl: '/assets/sunstate/logo.jpg',
    heroImageUrl: '/assets/sunstate/work-01.jpg',
    assistantAvatarUrl: '/assets/sunstate/claire-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, yard or fence-line clearing',
        subtitleEs: 'Lote residencial, patio o línea de cerca',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Half-acre forestry mulching or brush removal',
        subtitleEs: 'Triturado forestal o desmonte de maleza (1/2 acre)',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre mulching, clearing or cleanup',
        subtitleEs: 'Triturado o limpieza completa de 1 acre',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Ranch, homestead or commercial parcel clearing',
        subtitleEs: 'Rancho, finca o parcela comercial',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Acreage & large tracts',
        subtitleEs: 'Descuento multi-acre · Fincas y terrenos extensos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Tall Weeds',
        labelEs: 'Maleza Ligera y Hierba Alta',
        descriptionEn: 'Overgrown grass, briars, small saplings & fence-line regrowth',
        descriptionEs: 'Pasto crecido, zarzas, brotes pequeños y cercas cubiertas',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Palmetto & Scrub',
        labelEs: 'Palmetto y Matorral Medio',
        descriptionEn: 'Saw palmetto, dense scrub, vines & saplings up to 4"–5" trunk',
        descriptionEs: 'Palmetto, matorral espeso, enredaderas y árboles hasta 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Brush & Small/Large Trees',
        labelEs: 'Maleza Pesada y Árboles',
        descriptionEn: 'Thick oak & pine understory, heavy brush & overgrown wooded lots',
        descriptionEs: 'Robles y pinos densos, maleza pesada y lotes muy cubiertos',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'demolition',
        icon: 'wrench',
        price: 750,
        labelEn: 'Light Demolition & Structure Removal',
        labelEs: 'Demolición Ligera y Retiro de Estructuras',
        descriptionEn: 'Residential or commercial sheds, old fencing & debris breakdown',
        descriptionEs: 'Cobertizos residenciales o comerciales, cercas viejas y escombros',
      },
      {
        id: 'fence',
        icon: 'shovel',
        price: 450,
        labelEn: 'Perimeter & Fence-Line Clearing',
        labelEs: 'Limpieza de Perímetro y Cercas',
        descriptionEn: 'Clean boundary corridors along property lines, privacy fences & gates',
        descriptionEs: 'Corredores limpios junto a linderos, cercas de privacidad y portones',
      },
      {
        id: 'trails',
        icon: 'disc',
        price: 500,
        labelEn: 'Access Paths & Trail Cutting',
        labelEs: 'Apertura de Caminos y Senderos',
        descriptionEn: 'Cut wide, drivable paths through thick palmetto and wooded acreage',
        descriptionEs: 'Abre caminos amplios y transitables entre palmettos y bosque',
      },
      {
        id: 'cleanup',
        icon: 'truck',
        price: 600,
        labelEn: 'Debris Cleanup & Final Site Prep',
        labelEs: 'Limpieza de Escombros y Preparación Final',
        descriptionEn: 'Leave your lot neat, accessible & ready for your next project',
        descriptionEs: 'Deja tu lote limpio, accesible y listo para tu próximo proyecto',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Residential & Commercial · Hudson, FL',
        es: 'Residencial y Comercial · Hudson, FL',
      },
      licensedLabel: {
        en: 'Active FL LLC · #L26000042397',
        es: 'FL LLC Activa · #L26000042397',
      },
      spanishBadge: {
        en: 'Se Habla Español · Free Estimates',
        es: 'Hablamos Español · Estimados Gratis',
      },
      subheadline: {
        en: 'High-powered forestry mulching, land clearing, brush removal, and demolition based in Hudson, FL—transforming overgrown residential and commercial properties across Pasco, Hernando, and Hillsborough Counties into clean, usable land.',
        es: 'Triturado forestal de alta potencia, desmonte, limpieza de maleza y demolición desde Hudson, FL. Transformamos propiedades residenciales y comerciales en Pasco, Hernando y Hillsborough en tierra limpia y lista para usar.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call or Text',
        es: 'Llamar o Texto',
      },
      serviceAreaPrefix: {
        en: 'Serving Florida’s Nature Coast & Tampa Bay',
        es: 'Sirviendo a Pasco, Hernando y Hillsborough',
      },
      formTitle: {
        en: 'Get Your Free Estimate',
        es: 'Obtén Tu Estimado Gratis',
      },
      formSubtitle: {
        en: 'Tell Florida SunState Land Clearing & Services about your property and request a fast, free on-site quote.',
        es: 'Cuéntanos sobre tu terreno y recibe una cotización rápida y gratis con Florida SunState Land Clearing & Services.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Budgeting · Free Estimates',
        es: 'Presupuesto Transparente · Estimados Gratis',
      },
      title: {
        en: 'SunState Lot Clearing Estimator',
        es: 'Calculadora de Desmonte y Mulching',
      },
      subtitle: {
        en: 'Get a preliminary ballpark range for forestry mulching, land clearing, brush removal, or demolition across Pasco, Hernando, and Hillsborough Counties.',
        es: 'Obtén un rango preliminar para triturado forestal, desmonte, limpieza de maleza o demolición en Pasco, Hernando y Hillsborough.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Final pricing is confirmed after evaluating your property on-site.',
        es: 'Valores preliminares de referencia. El precio final se confirma tras evaluar tu propiedad en sitio.',
      },
      lockFormTitle: {
        en: 'Save Your Estimate',
        es: 'Guarda Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Send this preliminary range to Florida SunState Land Clearing & Services LLC to schedule your free walkthrough.',
        es: 'Envía este estimado preliminar a Florida SunState Land Clearing & Services LLC para agendar tu visita gratis.',
      },
    },
    calendar: {
      kicker: {
        en: 'Property Walkthroughs',
        es: 'Visitas al Terreno',
      },
      title: {
        en: 'Schedule a Free On-Site Estimate',
        es: 'Agenda Tu Estimado Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a preferred window below so our crew can walk your lot in Hudson, Spring Hill, Pasco, Hernando, or Hillsborough and give you a clear quote.',
        es: 'Elige un horario para que nuestro equipo visite tu propiedad en Hudson, Spring Hill, Pasco, Hernando o Hillsborough y te entregue una cotización clara.',
      },
    },
    services: {
      kicker: {
        en: 'Residential & Commercial · Hudson, FL',
        es: 'Residencial y Comercial · Hudson, FL',
      },
      title: {
        en: 'Mulching, Land Clearing & Demolition',
        es: 'Mulching, Desmonte y Demolición',
      },
      subtitle: {
        en: 'Powered by our John Deere compact track loader and heavy-duty MK76 forestry mulcher—delivering fast, reliable results that keep your topsoil intact.',
        es: 'Con nuestro cargador John Deere sobre orugas y cabezal triturador MK76 de alta potencia, logramos resultados rápidos e inmediatos sin remover la tierra.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Field Work · 9 Project Photos',
        es: 'Trabajos Reales · 9 Fotos de Proyectos',
      },
      title: {
        en: 'Florida SunState in Action',
        es: 'Florida SunState en Acción',
      },
      subtitle: {
        en: 'Actual forestry mulching, brush clearing, palmetto removal, trail cutting, and before-and-after lot transformations completed by our crew.',
        es: 'Proyectos reales de triturado forestal, limpieza de maleza, palmettos, apertura de caminos y transformaciones antes y después realizadas por nuestro equipo.',
      },
    },
    reviews: {
      kicker: {
        en: 'Google & Facebook Profile · Hudson, FL',
        es: 'Perfil de Google y Facebook · Hudson, FL',
      },
      title: {
        en: 'Trusted Local Clearing Crew',
        es: 'Equipo Local de Confianza',
      },
      subtitle: {
        en: 'Connect with Florida SunState Land Clearing & Services LLC on Google and Facebook or share feedback after your project.',
        es: 'Conéctate con Florida SunState Land Clearing & Services LLC en Google y Facebook o comparte tu opinión tras tu proyecto.',
      },
      leaveReviewNote: {
        en: 'Florida SunState Land Clearing & Services LLC · 9026 Denton Ave, Hudson, FL 34667 · FL LLC #L26000042397 (Est. 2026).',
        es: 'Florida SunState Land Clearing & Services LLC · 9026 Denton Ave, Hudson, FL 34667 · FL LLC #L26000042397 (Desde 2026).',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Mulching & Demolition FAQ',
        es: 'Preguntas Frecuentes Sobre Nuestros Servicios',
      },
      subtitle: {
        en: 'Clear answers about our Hudson, FL service area, equipment, residential & commercial capabilities, and free estimates.',
        es: 'Respuestas claras sobre nuestra zona de servicio en Hudson, FL, equipo, proyectos residenciales y comerciales y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'Florida SunState Land Clearing & Services LLC — Reliable forestry mulching, land clearing, brush clearing & demolition for residential and commercial properties in Hudson, FL and surrounding counties.',
        es: 'Florida SunState Land Clearing & Services LLC — Triturado forestal, desmonte, limpieza de maleza y demolición confiable para propiedades residenciales y comerciales en Hudson, FL y alrededores.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Claire with Florida SunState Land Clearing & Services LLC in Hudson, FL. Ask me about forestry mulching, land clearing, brush removal, demolition, or schedule your free on-site estimate!",
      welcomeEs:
        '¡Hola! Soy Claire de Florida SunState Land Clearing & Services LLC en Hudson, FL. Pregúntame por triturado forestal, desmonte, limpieza de maleza, demolición o agenda tu estimado gratis.',
      extraInstructions:
        'You are Claire, the friendly bilingual virtual assistant for Florida SunState Land Clearing & Services LLC — an active Florida LLC (Sunbiz #L26000042397, filed January 15, 2026) based at 9026 Denton Ave, Hudson, FL 34667 (Pasco County). Manager / Authorized Person: Maykel Lopez Mazaira. Primary Call/Text Phone: (813) 527-5076. WhatsApp / Secondary Phone: (352) 701-8686. Google Profile: https://share.google/LFOh9vesyZHaT6hum. Facebook Page: https://www.facebook.com/p/Florida-SunState-Land-Clearing-Services--61587091002766/. Equipment: John Deere compact track loader equipped with a heavy-duty MK76 forestry mulcher head. Core Services: Forestry Mulching (no soil removal, instant clean results), Land Clearing (residential & commercial lots/ranches), Brush & Saw Palmetto Clearing, Demolition Services, Trail & Fence-Line Clearing, and Site Cleanup. Service Area: Pasco, Hernando, Hillsborough & surrounding Florida areas (Hudson, Spring Hill, Brooksville, New Port Richey, Port Richey, Land O\' Lakes, Wesley Chapel & Tampa). Free estimates are always offered. We serve both English and Spanish speakers fluently. Preliminary estimator ballpark figures: Minimum mobilization is $1,100; 1/4 acre ~$1,100–$1,650, 1/2 acre ~$1,250–$2,250, 1 acre ~$1,650–$3,400, 2 acres ~$3,000–$6,400, 5+ acres get a 12% bulk discount ($1,450–$3,100/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of sending one long block of text.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'disc',
      titleEn: 'Forestry Mulching',
      titleEs: 'Triturado Forestal (Mulching)',
      summaryEn:
        'High-powered forestry mulching with our John Deere track loader and MK76 head that turns thick brush, palmetto, and small-to-large trees into a clean mulch blanket—without disturbing topsoil.',
      summaryEs:
        'Triturado forestal de alta potencia con nuestro cargador John Deere y cabezal MK76. Convertimos maleza, palmettos y árboles en una capa limpia de mulch sin remover la tierra.',
      highlightsEn: [
        'Preserves healthy topsoil & mature oaks/pines',
        'No burn piles or expensive hauling',
        'Immediate, clean, usable results',
      ],
      highlightsEs: [
        'No removemos la tierra fértil ni árboles sanos',
        'Sin quemas ni costos de acarreo',
        'Resultados limpios e inmediatos',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'trees',
      titleEn: 'Land Clearing',
      titleEs: 'Desmonte y Limpieza de Terrenos',
      summaryEn:
        'Residential and commercial land clearing tailored for empty lots, ranches, home sites, and future development across Hudson, Spring Hill, Pasco, Hernando, and Hillsborough.',
      summaryEs:
        'Desmonte residencial y comercial ideal para lotes vacíos, ranchos, construcción de viviendas y proyectos futuros en Hudson, Spring Hill, Pasco, Hernando y Hillsborough.',
      highlightsEn: [
        'Residential & commercial projects welcome',
        'Ideal for lots, ranches & acreage',
        'Ready for your next building project',
      ],
      highlightsEs: [
        'Proyectos residenciales y comerciales',
        'Ideal para lotes, ranchos y propiedades',
        'Tierra lista para tu próximo proyecto',
      ],
    },
    {
      id: 'brush-clearing',
      number: '03',
      icon: 'wheat',
      titleEn: 'Brush & Overgrowth Clearing',
      titleEs: 'Limpieza de Maleza y Vegetación Densa',
      summaryEn:
        'Reclaim lost property buried under Florida saw palmetto, briars, vines, saplings, and heavy undergrowth—opening clear views and full property access quickly.',
      summaryEs:
        'Recupera terrenos perdidos bajo palmettos, enredaderas, maleza espesa y árboles pequeños, abriendo visibilidad y acceso total en poco tiempo.',
      highlightsEn: [
        'Clears saw palmetto & thick Florida scrub',
        'Protects irrigation lines & existing fences',
        'Fast turnaround with reliable equipment',
      ],
      highlightsEs: [
        'Elimina palmetto y matorral denso',
        'Protege líneas de riego y cercas existentes',
        'Ejecución rápida con equipo confiable',
      ],
    },
    {
      id: 'demolition',
      number: '04',
      icon: 'wrench',
      titleEn: 'Demolition Services',
      titleEs: 'Servicios de Demolición',
      summaryEn:
        'Safe, efficient residential and commercial demolition for unwanted sheds, barns, old fences, and site structures—clearing the way cleanly for renovations or new builds.',
      summaryEs:
        'Demolición residencial y comercial segura y eficiente de cobertizos, estructuras viejas y cercas para despejar el terreno antes de tu nueva obra.',
      highlightsEn: [
        'Residential & commercial teardowns',
        'Clean site clearing after removal',
        'Honest quotes & free walkthroughs',
      ],
      highlightsEs: [
        'Demoliciones residenciales y comerciales',
        'Área despejada y lista al finalizar',
        'Cotizaciones claras y visitas gratis',
      ],
    },
    {
      id: 'trails-fencelines',
      number: '05',
      icon: 'layers',
      titleEn: 'Fence-Lines & Trail Cutting',
      titleEs: 'Líneas de Cerca y Senderos',
      summaryEn:
        'Cut straight, wide access trails, shooting lanes, driveways, and clean boundary corridors along property fences without damaging surrounding shade canopy.',
      summaryEs:
        'Apertura de senderos transitables, accesos, líneas de cerca y corredores limpios en linderos conservando la sombra de los árboles maduros.',
      highlightsEn: [
        'Wide corridors for vehicles & equipment',
        'Privacy & chain-link fence clearance',
        'Selective underbrush thinning',
      ],
      highlightsEs: [
        'Caminos amplios para vehículos y equipos',
        'Despeje junto a cercas y linderos',
        'Raleo selectivo bajo dosel de robles',
      ],
    },
    {
      id: 'site-cleanup',
      number: '06',
      icon: 'shovel',
      titleEn: 'Lot Cleanup & Free Estimates',
      titleEs: 'Limpieza de Lotes y Estimados Gratis',
      summaryEn:
        'From storm debris and downed branches to neglected acreage, Florida SunState leaves every property clean, safe, and ready for what comes next—always starting with a free estimate.',
      summaryEs:
        'Desde escombros de tormenta y ramas caídas hasta terrenos descuidados, dejamos tu propiedad limpia, segura y lista para usar, siempre con estimado gratis.',
      highlightsEn: [
        'Bilingual crew (English & Español)',
        'Serving Pasco, Hernando & Hillsborough',
        'Call/text (813) 527-5076 anytime',
      ],
      highlightsEs: [
        'Equipo bilingüe (Español e Inglés)',
        'Servicio en Pasco, Hernando y Hillsborough',
        'Llama o escribe al (813) 527-5076',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'sunstate-work-01',
      url: '/assets/sunstate/work-01.jpg',
      titleEn: 'Wide Residential Lot — Mulched Clean',
      titleEs: 'Lote Residencial Amplio — Triturado Limpio',
      locationEn: 'Hudson, FL',
      locationEs: 'Hudson, FL',
      captionEn:
        'Expansive Florida lot freshly cleared and mulched down to an even, walkable bed while preserving tall perimeter pines and shade trees.',
      captionEs:
        'Amplio lote en Florida recién desmontado y triturado en una capa uniforme y transitable, conservando los pinos y robles del perímetro.',
    },
    {
      id: 'sunstate-work-02',
      url: '/assets/sunstate/work-02.jpg',
      titleEn: 'Finished Clearing Along Fence & Irrigation',
      titleEs: 'Acabado Limpio Junto a Cerca y Riego',
      locationEn: 'Pasco County, FL',
      locationEs: 'Condado de Pasco, FL',
      captionEn:
        'Clean mulched ground extending straight back to the privacy fence with existing irrigation lines carefully preserved untouched.',
      captionEs:
        'Terreno limpio con mulch hasta la cerca de privacidad, protegiendo cuidadosamente las líneas de riego existentes.',
    },
    {
      id: 'sunstate-work-03',
      url: '/assets/sunstate/work-03.jpg',
      titleEn: 'MK76 Heavy-Duty Forestry Mulcher in Action',
      titleEs: 'Trituradora Forestal MK76 en Acción',
      locationEn: 'Hudson / Spring Hill, FL',
      locationEs: 'Hudson / Spring Hill, FL',
      captionEn:
        'Our John Deere compact track loader with MK76 forestry mulcher carving a clean, wide corridor through dense Florida woods.',
      captionEs:
        'Nuestro cargador John Deere sobre orugas con cabezal triturador MK76 abriendo un corredor amplio entre vegetación densa.',
    },
    {
      id: 'sunstate-work-04',
      url: '/assets/sunstate/work-04.jpg',
      titleEn: 'Saw Palmetto & Dense Undergrowth Opening',
      titleEs: 'Apertura en Palmetto y Maleza Densa',
      locationEn: 'Hernando County, FL',
      locationEs: 'Condado de Hernando, FL',
      captionEn:
        'Working straight through thick Florida saw palmetto, tangled vines, and brush to establish new property access paths.',
      captionEs:
        'Trabajando a través de palmetto espeso, enredaderas y maleza para abrir nuevos caminos de acceso en la propiedad.',
    },
    {
      id: 'sunstate-work-05',
      url: '/assets/sunstate/work-05.jpg',
      titleEn: 'John Deere Track Loader & Freshly Cut Lane',
      titleEs: 'Cargador John Deere y Corredor Recién Abierto',
      locationEn: 'Spring Hill, FL',
      locationEs: 'Spring Hill, FL',
      captionEn:
        'Side view of our John Deere forestry mulching setup beside a freshly cleared woodland corridor ready for fencing or vehicles.',
      captionEs:
        'Vista lateral de nuestro equipo John Deere de triturado forestal junto a un corredor recién despejado y listo para usar.',
    },
    {
      id: 'sunstate-work-06',
      url: '/assets/sunstate/work-06.jpg',
      titleEn: 'Selective Clearing Under Mature Live Oaks',
      titleEs: 'Limpieza Selectiva Bajo Robles Maduros',
      locationEn: 'Pasco County, FL',
      locationEs: 'Condado de Pasco, FL',
      captionEn:
        'Thick understory brush mulched clean beneath sprawling live oaks—keeping beautiful canopy shade intact across the yard.',
      captionEs:
        'Maleza baja triturada bajo robles centenarios, manteniendo intacta la sombra natural y el atractivo de la propiedad.',
    },
    {
      id: 'sunstate-work-07',
      url: '/assets/sunstate/work-07.jpg',
      titleEn: 'Heavy Scrub & Palmetto Trail Cut',
      titleEs: 'Corte de Sendero en Matorral y Palmetto',
      locationEn: 'Hudson, FL',
      locationEs: 'Hudson, FL',
      captionEn:
        'Dense natural Florida scrub opened up cleanly for inspection, boundary access, and future lot clearing expansion.',
      captionEs:
        'Matorral denso típico de Florida despejado con precisión para inspección, acceso a linderos y expansión futura.',
    },
    {
      id: 'sunstate-work-08',
      url: '/assets/sunstate/work-08.jpg',
      titleEn: 'Before: Overgrown Wooded Property',
      titleEs: 'Antes: Terreno Cubierto de Maleza',
      locationEn: 'Hudson, FL',
      locationEs: 'Hudson, FL',
      captionEn:
        'Before forestry mulching: heavily overgrown trees, tangled vines, and impassable brush blocking the entire lot.',
      captionEs:
        'Antes del triturado forestal: árboles cerrados, enredaderas y maleza impenetrable cubriendo todo el terreno.',
    },
    {
      id: 'sunstate-work-09',
      url: '/assets/sunstate/work-09.jpg',
      titleEn: 'After: Clean, Open & Usable Land',
      titleEs: 'Después: Tierra Limpia y Lista para Usar',
      locationEn: 'Hudson, FL',
      locationEs: 'Hudson, FL',
      captionEn:
        'After forestry mulching: wide-open, clean ground stretching all the way to the fence line—ready for the homeowner’s next project.',
      captionEs:
        'Después del triturado forestal: terreno completamente abierto y limpio hasta la cerca, listo para el siguiente proyecto.',
    },
  ],
  reviews: [],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas does Florida SunState Land Clearing & Services serve?',
      questionEs: '¿Qué zonas atiende Florida SunState Land Clearing & Services?',
      answerEn:
        'We are based in Hudson, FL (9026 Denton Ave, 34667) and serve residential and commercial properties across Pasco, Hernando, Hillsborough, and surrounding areas—including Spring Hill, Brooksville, New Port Richey, Wesley Chapel, Land O’ Lakes, and Tampa.',
      answerEs:
        'Estamos ubicados en Hudson, FL (9026 Denton Ave, 34667) y atendemos propiedades residenciales y comerciales en los condados de Pasco, Hernando, Hillsborough y alrededores, incluyendo Spring Hill, Brooksville, New Port Richey, Wesley Chapel, Land O’ Lakes y Tampa.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'Does forestry mulching remove my topsoil or damage mature trees?',
      questionEs: '¿El triturado forestal remueve la tierra o daña árboles grandes?',
      answerEn:
        'No! Our high-powered forestry mulching grinds overgrown brush, saw palmetto, and small trees right at ground level without stripping your topsoil. We work selectively around mature oaks, pines, fences, and irrigation lines.',
      answerEs:
        '¡No! Nuestro triturado forestal de alta potencia muele la maleza, palmetto y árboles pequeños a nivel del suelo sin remover tu tierra. Trabajamos de forma selectiva cuidando robles, pinos, cercas y líneas de riego.',
    },
    {
      id: 'faq-services',
      questionEn: 'Do you handle both residential and commercial jobs, including demolition?',
      questionEs: '¿Realizan trabajos residenciales y comerciales, incluyendo demolición?',
      answerEn:
        'Yes! We handle residential lots, ranches, acreage, and commercial jobs—covering forestry mulching, land clearing, brush clearing, fence-line & trail cutting, and demolition services.',
      answerEs:
        '¡Sí! Realizamos trabajos en lotes residenciales, ranchos, terrenos extensos y proyectos comerciales: triturado forestal, desmonte, limpieza de maleza, líneas de cerca, caminos y demolición.',
    },
    {
      id: 'faq-equipment',
      questionEn: 'What equipment does your crew run?',
      questionEs: '¿Qué equipo utiliza su equipo de trabajo?',
      answerEn:
        'We operate a reliable John Deere compact track loader paired with a heavy-duty MK76 forestry mulcher head—built to handle thick Florida brush, saw palmetto, and dense overgrowth efficiently.',
      answerEs:
        'Operamos un cargador sobre orugas John Deere equipado con una trituradora forestal MK76 de alta potencia, ideal para maleza pesada, palmetto y vegetación densa de Florida.',
    },
    {
      id: 'faq-contact',
      questionEn: 'How do I get a free estimate?',
      questionEs: '¿Cómo solicito un estimado gratis?',
      answerEn:
        'Call or text us at (813) 527-5076, message us on WhatsApp at (352) 701-8686, submit the form or booking calendar on this page, or message us directly on Facebook.',
      answerEs:
        'Llámanos o envía texto al (813) 527-5076, escríbenos por WhatsApp al (352) 701-8686, envía el formulario o agenda en esta página, o contáctanos por Facebook.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
