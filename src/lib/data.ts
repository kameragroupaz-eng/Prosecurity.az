import { Product, Category, BlogPost, SiteSettings } from '../types';

export const initialCategories: Category[] = [
  {
    id: 'cctv',
    name: {
      az: 'Kamera Nəzarət Sistemləri',
      en: 'CCTV & Surveillance',
      ru: 'Системы видеонаблюдения'
    },
    description: {
      az: 'Professional IP və Analoq təhlükəsizlik kameraları, NVR və DVR cihazları.',
      en: 'Professional IP and Analog security cameras, NVR and DVR recording units.',
      ru: 'Профессиональные IP и аналоговые камеры, видеорегистраторы NVR и DVR.'
    },
    icon: 'Camera'
  },
  {
    id: 'access-control',
    name: {
      az: 'Keçid İdarəetmə Sistemləri',
      en: 'Access Control Systems',
      ru: 'Системы контроля доступа'
    },
    description: {
      az: 'Biometrik keçid, turniketlər, şlaqbaumlar və kart oxuyucular.',
      en: 'Biometric access control, turnstiles, barriers, and card readers.',
      ru: 'Биометрический контроль доступа, турникеты, шлагбаумы и считыватели карт.'
    },
    icon: 'ShieldAlert'
  },
  {
    id: 'fire-alarm',
    name: {
      az: 'Yanğın Təhlükəsizlik Sistemləri',
      en: 'Fire Alarm Systems',
      ru: 'Пожарные сигнализации'
    },
    description: {
      az: 'Yanğın sensorları, xəbərdarlıq panelləri və avtomatik söndürmə sistemləri.',
      en: 'Fire sensors, indicator panels, and automated suppression systems.',
      ru: 'Пожарные датчики, контрольные панели и автоматические системы тушения.'
    },
    icon: 'Flame'
  },
  {
    id: 'network-security',
    name: {
      az: 'Şəbəkə Təhlükəsizliyi',
      en: 'Network Security',
      ru: 'Сетевая безопасность'
    },
    description: {
      az: 'Sənaye səviyyəli şəbəkə avadanlığı, marşrutlaşdırıcılar, switchlər və təhlükəsizlik divarları.',
      en: 'Enterprise network hardware, routers, switches, and firewalls.',
      ru: 'Промышленное сетевое оборудование, маршрутизаторы, коммутаторы и файрволы.'
    },
    icon: 'Cpu'
  }
];

export const initialProducts: Product[] = [
  {
    id: 'hik-dome-4mp',
    name: {
      az: 'Hikvision DS-2CD2143G0-I 4MP IP Dome Kamera',
      en: 'Hikvision DS-2CD2143G0-I 4MP IP Dome Camera',
      ru: 'IP-купольная камера Hikvision DS-2CD2143G0-I 4MP'
    },
    code: 'HIK-D2143',
    brand: 'Hikvision',
    category: 'cctv',
    retailPrice: 175,
    dealerPrice: 130,
    stock: 45,
    badge: 'new',
    images: [
      'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=600&q=80'
    ],
    description: {
      az: 'Hikvision DS-2CD2143G0-I professional istifadə üçün yüksək keyfiyyətli 4 meqapiksellik IP dome kameradır. Gecəgörmə (EXIR IR 30m), su/toz keçirməz (IP67) və vandalizmə qarşı möhkəm (IK10) korpusa malikdir.',
      en: 'The Hikvision DS-2CD2143G0-I is a premium 4 megapixel dome IP camera for professional security. Features night vision (EXIR IR 30m), dust/waterproof (IP67), and vandal-resistant casing (IK10).',
      ru: 'Hikvision DS-2CD2143G0-I — купольная IP-камера 4 Мп премиум-класса для профессиональной безопасности. Поддерживает ночное видение (EXIR IR 30м), пыле/влагозащиту (IP67) и антивандальный корпус (IK10).'
    },
    specifications: [
      { name: { az: 'Matris', en: 'Sensor', ru: 'Матрица' }, value: { az: '1/3" Progressive Scan CMOS', en: '1/3" Progressive Scan CMOS', ru: '1/3" Progressive Scan CMOS' } },
      { name: { az: 'Görüntü imkanı', en: 'Resolution', ru: 'Разрешение' }, value: { az: '2688 x 1520 (4MP)', en: '2688 x 1520 (4MP)', ru: '2688 x 1520 (4MP)' } },
      { name: { az: 'Gecəgörmə məsafəsi', en: 'IR Distance', ru: 'Дальность ИК' }, value: { az: '30 metr', en: '30 meters', ru: '30 метров' } },
      { name: { az: 'Müdafiə səviyyəsi', en: 'Protection Rating', ru: 'Класс защиты' }, value: { az: 'IP67, IK10', en: 'IP67, IK10', ru: 'IP67, IK10' } },
      { name: { az: 'Video sıxılma', en: 'Video Compression', ru: 'Сжатие видео' }, value: { az: 'H.265+ / H.265 / H.264+ / H.264', en: 'H.265+ / H.265 / H.264+ / H.264', ru: 'H.265+ / H.265 / H.264+ / H.264' } }
    ],
    variants: [
      { name: { az: 'Linza ölçüsü', en: 'Lens Size', ru: 'Размер линзы' }, options: ['2.8mm', '4mm'] }
    ]
  },
  {
    id: 'dahua-bullet-4mp',
    name: {
      az: 'Dahua DH-IPC-HFW1431S 4MP Entry Bullet Kamera',
      en: 'Dahua DH-IPC-HFW1431S 4MP Entry Bullet Camera',
      ru: 'IP-камера Dahua DH-IPC-HFW1431S 4MP цилиндрическая'
    },
    code: 'DAH-HFW1431',
    brand: 'Dahua',
    category: 'cctv',
    retailPrice: 140,
    dealerPrice: 95,
    stock: 60,
    badge: 'sale',
    images: [
      'https://images.unsplash.com/photo-1563206767-5b18f218e8de?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?auto=format&fit=crop&w=600&q=80'
    ],
    description: {
      az: 'Dahua DH-IPC-HFW1431S-S4, daxili və xarici mühit üçün dizayn olunmuş 4MP-lik kompakt IP silindrik kameradır. Smart IR işıqlandırması gecə şəraitində 30 metrlik dürüst görüntü təmin edir.',
      en: 'The Dahua DH-IPC-HFW1431S-S4 is a compact 4MP bullet IP camera designed for indoor and outdoor monitoring. Smart IR lighting guarantees crystal-clear images up to 30 meters in the dark.',
      ru: 'Dahua DH-IPC-HFW1431S-S4 — компактная цилиндрическая IP-камера 4 Мп для внутреннего и внешнего наблюдения. Умная ИК-подсветка гарантирует четкое изображение до 30 метров в темноте.'
    },
    specifications: [
      { name: { az: 'Görüntü imkanı', en: 'Resolution', ru: 'Разрешение' }, value: { az: '2560 x 1440 (4MP)', en: '2560 x 1440 (4MP)', ru: '2560 x 1440 (4MP)' } },
      { name: { az: 'IR Məsafəsi', en: 'IR Range', ru: 'Дальность ИК' }, value: { az: '30 m (Smart IR)', en: '30 m (Smart IR)', ru: '30 м (Умная ИК)' } },
      { name: { az: 'Baxış bucağı', en: 'Viewing Angle', ru: 'Угол обзора' }, value: { az: '93°', en: '93°', ru: '93°' } },
      { name: { az: 'Temperatur aralığı', en: 'Operating Temp', ru: 'Рабочая темп.' }, value: { az: '-40°C ilə +60°C', en: '-40°C to +60°C', ru: '-40°C до +60°C' } }
    ]
  },
  {
    id: 'dahua-biometric',
    name: {
      az: 'Dahua DHI-ASI1212D Biometrik Keçid Terminalı',
      en: 'Dahua DHI-ASI1212D Biometric Access Controller',
      ru: 'Биометрический терминал Dahua DHI-ASI1212D'
    },
    code: 'DAH-ASI1212',
    brand: 'Dahua',
    category: 'access-control',
    retailPrice: 280,
    dealerPrice: 215,
    stock: 15,
    badge: 'hot',
    images: [
      'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=600&q=80'
    ],
    description: {
      az: 'Professional biometrik barmaq izi, kart və şifrə keçid idarəetmə terminalı. 3000 barmaq izi və 30,000 kart tutumuna malikdir. LCD rəngli ekranı ilə asan idarəolunandır.',
      en: 'Professional biometric fingerprint, RFID card, and password access control terminal. Stores 3,000 fingerprints and 30,000 cards. Built with a responsive LCD color display.',
      ru: 'Профессиональный терминал контроля доступа по отпечатку пальца, карте и паролю. Вмещает 3000 отпечатков и 30000 карт. Оснащен цветным ЖК-экраном.'
    },
    specifications: [
      { name: { az: 'Barmaq izi tutumu', en: 'Fingerprint Capacity', ru: 'Емкость отпечатков' }, value: { az: '3,000', en: '3,000', ru: '3,000' } },
      { name: { az: 'Kart tutumu', en: 'Card Capacity', ru: 'Емкость карт' }, value: { az: '30,000 (Mifare)', en: '30,000 (Mifare)', ru: '30,000 (Mifare)' } },
      { name: { az: 'İnterfeyslər', en: 'Interfaces', ru: 'Интерфейсы' }, value: { az: 'TCP/IP, RS485, Wiegand', en: 'TCP/IP, RS485, Wiegand', ru: 'TCP/IP, RS485, Wiegand' } }
    ]
  },
  {
    id: 'honeywell-fire-panel',
    name: {
      az: 'Honeywell Morley-IAS Lite Yanğın Xəbərdarlıq Paneli',
      en: 'Honeywell Morley-IAS Lite Fire Alarm Control Panel',
      ru: 'Пожарная панель Honeywell Morley-IAS Lite'
    },
    code: 'HON-MORLEY-L',
    brand: 'Honeywell',
    category: 'fire-alarm',
    retailPrice: 950,
    dealerPrice: 780,
    stock: 8,
    badge: 'featured',
    images: [
      'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=600&q=80'
    ],
    description: {
      az: 'Honeywell Morley-IAS Lite yanğın xəbərdarlığı paneli kiçik və orta ölçülü binalar üçün ideal ünvanlı yanğın söndürmə və siqnal idarəetmə stansiyasıdır. Son dərəcə etibarlıdır.',
      en: 'The Honeywell Morley-IAS Lite is a high-reliability addressable fire alarm control panel, perfectly suited for small-to-medium installations and system safety routing.',
      ru: 'Honeywell Morley-IAS Lite — адресная панель пожарной сигнализации высокой надежности, идеально подходящая для малых и средних объектов.'
    },
    specifications: [
      { name: { az: 'Dövrə (Loop)', en: 'Loops', ru: 'Шлейфы' }, value: { az: '1 Ünvanlı Dövrə (32 Ünvan)', en: '1 Addressable Loop (32 Address)', ru: '1 адресный шлейф (32 адреса)' } },
      { name: { az: 'Gərginlik', en: 'Voltage', ru: 'Напряжение' }, value: { az: '230V AC, 50/60 Hz', en: '230V AC, 50/60 Hz', ru: '230V AC, 50/60 Гц' } },
      { name: { az: 'Ekran', en: 'Display', ru: 'Дисплей' }, value: { az: '40x2 simvol arxa işıqlı LCD', en: '40x2 characters backlit LCD', ru: '40x2 символьный ЖК-дисплей с подсветкой' } }
    ]
  },
  {
    id: 'cisco-switch-24p',
    name: {
      az: 'Cisco CBS250-24T-4G 24-Port Smart Gigabit Switch',
      en: 'Cisco CBS250-24T-4G 24-Port Smart Gigabit Switch',
      ru: 'Коммутатор Cisco CBS250-24T-4G 24-Port Smart Gigabit'
    },
    code: 'CIS-CBS250',
    brand: 'Cisco',
    category: 'network-security',
    retailPrice: 420,
    dealerPrice: 345,
    stock: 12,
    badge: 'new',
    images: [
      'https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&w=600&q=80'
    ],
    description: {
      az: 'Cisco Business 250 seriyalı idarəolunabilən gigabit smart switch. Təhlükəsiz və sürətli biznes şəbəkələri, korporativ cctv şəbəkələri qurmaq üçün idealdır.',
      en: 'Cisco Business 250 series managed smart gigabit switch. Perfect for crafting highly secure corporate network frameworks and high-bandwidth IP security infrastructure.',
      ru: 'Управляемый гигабитный коммутатор Cisco Business серии 250. Идеально подходит для создания высокобезопасных корпоративных сетей и IP-видеонаблюдения.'
    },
    specifications: [
      { name: { az: 'Portlar', en: 'Ports', ru: 'Порты' }, value: { az: '24 x 10/100/1000 + 4 x SFP Uplink', en: '24 x 10/100/1000 + 4 x SFP Uplink', ru: '24 x 10/100/1000 + 4 x SFP Uplink' } },
      { name: { az: 'Ötürmə qabiliyyəti', en: 'Switching Capacity', ru: 'Коммутационная способность' }, value: { az: '56 Gbps', en: '56 Gbps', ru: '56 Гбит/с' } },
      { name: { az: 'Təhlükəsizlik', en: 'Security features', ru: 'Функции безопасности' }, value: { az: 'Access Control List (ACL), 802.1X, Port Security', en: 'Access Control List (ACL), 802.1X, Port Security', ru: 'Access Control List (ACL), 802.1X, Port Security' } }
    ]
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'blog-cctv-trends-2026',
    title: {
      az: '2026-cı ildə Kamera Nəzarət Sistemlərində Süni İntellekt (AI) Trendləri',
      en: 'AI CCTV Trends Shaping Surveillance in 2026',
      ru: 'Тренды ИИ в системах видеонаблюдения в 2026 году'
    },
    content: {
      az: 'Müasir kamera sistemləri yalnız qeyd aparmaqla qalmır, həm də hadisələri real vaxtda təhlil edir. Süni intellekt alqoritmləri sayəsində, üz tanıma, avtomobil nömrələrinin oxunması (LPR), perimetr pozulması və şübhəli davranışların müəyyənləşdirilməsi artıq standart xidmətlərə çevrilmişdir. PROSECURITY.AZ olaraq, müştərilərimizə ən son Hikvision AcuSense və Dahua WizSense həllərini təqdim edirik. Bu texnologiyalar yalançı həyəcan siqnallarını 95% azaldaraq yalnız real təhlükələrə reaksiya verməyə kömək edir.',
      en: 'Modern video surveillance is no longer just about passive recording; it is about active, real-time context parsing. Powered by advanced edge AI, systems now support facial recognition, license plate recognition (LPR), smart perimeter guarding, and behavioral biometrics. PROSECURITY.AZ brings you state-of-the-art Hikvision AcuSense and Dahua WizSense configurations that suppress false alarms by up to 95% and highlight real-time intrusions.',
      ru: 'Современное видеонаблюдение больше не является просто пассивной записью; речь идет об активном анализе контекста в реальном времени. Благодаря продвинутому ИИ системы теперь поддерживают распознавание лиц, номеров автомобилей (LPR), умную охрану периметра и биометрию поведения. PROSECURITY.AZ предлагает вам современные решения Hikvision AcuSense и Dahua WizSense, которые снижают количество ложных тревог на 95%.'
    },
    excerpt: {
      az: 'Süni intellekt dəstəkli kameralar yalançı həyəcan siqnallarını necə azaldır və təhlükəsizliyi necə artırır?',
      en: 'How edge-based artificial intelligence reduces false alarms and bolsters security efficiency.',
      ru: 'Как искусственный интеллект снижает ложные тревоги и повышает эффективность безопасности.'
    },
    category: 'CCTV',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=600&q=80',
    author: 'Tebriz Ibrahimov',
    createdAt: '2026-06-25T10:00:00Z'
  },
  {
    id: 'blog-access-control-importance',
    title: {
      az: 'Şirkətlər üçün Biometrik Keçid Sistemlərinin Əhəmiyyəti',
      en: 'Why Biometric Access Control is Vital for Modern Enterprise',
      ru: 'Почему биометрический контроль доступа жизненно важен для предприятий'
    },
    content: {
      az: 'Köhnəlmiş mexaniki açarlar və ya asanlıqla itirilə bilən plastik kartlar artıq müasir biznesin təhlükəsizlik tələblərinə cavab vermir. Barmaq izi, üz tanıma və ya ovuc içi damar biometrikası kimi üsullar həm daxilolma təhlükəsizliyini artırır, həm də işçilərin davamiyyətinin dürüst uçotunu təmin edir. Şirkətinizdə tətbiq olunacaq biometrik turniket və qapı kilid sistemləri icazəsiz girişlərin qarşısını 100% alacaqdır.',
      en: 'Legacy mechanical keys and physical magnetic cards present inherent security leaks. Biometric integrations including fingerprint readers, facial scanners, and palm vein metrics guarantee robust entry permissions and provide absolute precision in Employee Attendance Logging. Implementing biometric turnstiles and smart doors stops unauthorized trespassing with absolute certainty.',
      ru: 'Устаревшие механические ключи и физические карты несут в себе риски утечки безопасности. Биометрическая интеграция, включая сканеры отпечатков пальцев и распознавание лиц, гарантирует надежные права доступа и обеспечивает абсолютную точность учета рабочего времени.'
    },
    excerpt: {
      az: 'Plastik kartları biometrik keçidlərlə əvəz etməyin vaxtı çatdı. Üstünlüklər barədə oxuyun.',
      en: 'Ditch plastic cards for foolproof physical identity. Learn the top benefits of biometric locks.',
      ru: 'Пора заменить пластиковые карты биометрией. Читайте о ключевых преимуществах.'
    },
    category: 'Access Control',
    image: 'https://images.unsplash.com/photo-1507925921958-8a62f3d1a50d?auto=format&fit=crop&w=600&q=80',
    author: 'Tebriz Ibrahimov',
    createdAt: '2026-06-18T12:30:00Z'
  }
];

export const initialSiteSettings: SiteSettings = {
  companyName: 'PROSECURITY.AZ',
  phone: '077 611 77 80',
  whatsapp: '0776117780',
  email: 'info@prosecurity.az',
  address: {
    az: 'Bakı şəhəri, Azadlıq prospekti 143, Azərbaycan',
    en: '143 Azadlig Avenue, Baku, Azerbaijan',
    ru: 'Азербайджан, Баку, проспект Азадлыг 143'
  },
  workingHours: {
    az: 'Bazar ertəsi - Şənbə: 09:00 - 18:00 (Bazar: İstirahət)',
    en: 'Monday - Saturday: 09:00 - 18:00 (Sunday: Closed)',
    ru: 'Понедельник - Суббота: 09:00 - 18:00 (Воскресенье: Выходной)'
  },
  instagram: 'https://instagram.com/prosecurity.az',
  tiktok: 'https://tiktok.com/@prosecurity.az'
};

export const softwareDownloads = [
  {
    id: 'sadp-tool',
    name: 'SADP Tool (Hikvision)',
    brand: 'Hikvision',
    version: 'v3.0.4.3',
    description: {
      az: 'Hikvision cihazlarının şəbəkədə axtarışı, aktivləşdirilməsi və IP dəyişdirilməsi proqramı.',
      en: 'Search Active Devices Protocol tool for searching, activating, and configuring Hikvision devices.',
      ru: 'Утилита поиска активных устройств Hikvision в сети, их активации и смены IP-адресов.'
    },
    fileSize: '43.2 MB',
    url: 'https://www.hikvision.com/en/support/tools/hitools/cl04ca4334360e227a/'
  },
  {
    id: 'ivms-4200',
    name: 'iVMS-4200 (Hikvision Windows Client)',
    brand: 'Hikvision',
    version: 'v3.11.0.7',
    description: {
      az: 'Hikvision kameraları və yazıcıları üçün rəsmi mərkəzi nəzarət və idarəetmə proqramı.',
      en: 'Official client software designed for monitoring, playback, and system management of Hikvision hardware.',
      ru: 'Официальное клиентское ПО для управления, мониторинга и воспроизведения записей устройств Hikvision.'
    },
    fileSize: '315 MB',
    url: 'https://www.hikvision.com/en/support/tools/hitools/cl120a1f49fa53c150/'
  },
  {
    id: 'smart-pss',
    name: 'SmartPSS (Dahua client)',
    brand: 'Dahua',
    version: 'v2.003',
    description: {
      az: 'Dahua təhlükəsizlik kameraları üçün rəsmi monitorinq və idarəetmə platforması.',
      en: 'Dahua official security client designed for playback, smart tracking, and multi-screen monitoring.',
      ru: 'Официальная платформа мониторинга и воспроизведения для систем видеонаблюдения Dahua.'
    },
    fileSize: '112 MB',
    url: 'https://www.dahuasecurity.com/support/downloadCenter/tools/SmartPSS'
  },
  {
    id: 'config-tool',
    name: 'ConfigTool (Dahua)',
    brand: 'Dahua',
    version: 'v5.001',
    description: {
      az: 'Dahua IP kameraları və NVR cihazlarını şəbəkədə tapmaq və IP təyin etmək üçün proqram.',
      en: 'Dahua utility for configuring and updating network parameters, upgrading firmware, and initializing cameras.',
      ru: 'Утилита Dahua для конфигурирования сетевых параметров, инициализации камер и обновления прошивок.'
    },
    fileSize: '34 MB',
    url: 'https://www.dahuasecurity.com/support/downloadCenter/tools/ConfigTool'
  }
];
