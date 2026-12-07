import type {SiteConfig} from '../types/site';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  businessName: {
    en: 'Kuwait Marble & Tiles',
    ar: 'رخام وبلاط الكويت',
    ur: 'کویت ماربل اینڈ ٹائلز',
  },
  tagline: {
    en: 'Architectural Marble, Natural Stone & Bathroom Finishing in Kuwait',
    ar: 'تركيب الرخام والحجر الطبيعي وتشطيبات الحمامات الفاخرة في الكويت',
    ur: 'کویت میں لگژری ماربل، قدرتی پتھر اور باتھ روم فنشنگ کی خدمات',
  },
  heroHeadline: {
    en: 'Precision Marble, Stone & Luxury Bathroom Craftsmanship',
    ar: 'إتقان تركيب الرخام والحجر الطبيعي وتنفيذ الحمامات الفاخرة',
    ur: 'معیاری ماربل، قدرتی پتھر اور جدید باتھ روم فنشنگ کا ماہرانہ کام',
  },
  heroSubheadline: {
    en: 'Dedicated marble installation, porcelain tiling, natural stone cladding, and complete bathroom finishing across Kuwait.',
    ar: 'خدمات متخصصة في تركيب رخام وبلاط الحمامات، الأحجار الطبيعية، الأرضيات، وتشطيبات الحمامات المتكاملة في الكويت.',
    ur: 'کویت بھر میں باتھ روم ماربل، ٹائلز، قدرتی پتھر، فرش اور مکمل باتھ روم رینویشن و فنشنگ کی معیاری خدمات۔',
  },
  heroImageUrl: '/src/assets/images/hero_marble_bathroom_1796656473390.jpg',
  ownerName: {
    en: 'Akmal Javed & Mohammad Tufail',
    ar: 'أكمل جاويد ومحمد طفيل',
    ur: 'اکمل جاوید اور محمد طفیل',
  },
  ownerRole: {
    en: 'Kuwait Marble & Tiles — On-Site Craftsmanship & Finishing',
    ar: 'رخام وبلاط الكويت — إشراف مباشر وتنفيذ متقن في الموقع',
    ur: 'کویت ماربل اینڈ ٹائلز — براہ راست نگرانی اور معیاری کام',
  },
  ownerIntro: {
    en: 'At Kuwait Marble & Tiles, every surface is measured, leveled, and finished with care. From bookmatched bathroom marble slabs to natural stone walls and seamless floor tiling, we handle residential and villa finishing across Kuwait with direct owner supervision.',
    ar: 'في رخام وبلاط الكويت، يتم قياس وتسوية وتشطيب كل سطح بعناية ودقة متناهية. من ألواح الرخام الفاخرة للحمامات إلى تكسيات الحجر الطبيعي وأرضيات البلاط المتناسقة، ننفذ أعمال الفلل والمنازل في جميع مناطق الكويت بإشراف مباشر لضمان أعلى جودة.',
    ur: 'کویت ماربل اینڈ ٹائلز میں ہر سطح کی پیمائش، لیولنگ اور فنشنگ انتہائی توجہ اور نفاست کے ساتھ کی جاتی ہے۔ باتھ روم کے لگژری ماربل سلیبز سے لے کر قدرتی پتھر کی دیواروں اور بے داغ فرش کی ٹائلنگ تک، کویت میں رہائشی منصوبوں کا کام براہ راست نگرانی میں مکمل کیا جاتا ہے۔',
  },
  ownerPhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_7.40.31_PM_ed240e62.jpeg',
  kuwaitPhone: '+965 554 49634',
  kuwaitCountryLabel: {
    en: 'State of Kuwait',
    ar: 'دولة الكويت',
    ur: 'کویت',
  },
  kuwaitMapsUrl: 'https://maps.app.goo.gl/RvcWAemHZF6g5rkA7',
  kuwaitLocationNote: {
    en: 'Active service base in Kuwait for site visits, measurements, marble & tile installation, and bathroom finishing.',
    ar: 'موقع العمل الأساسي في دولة الكويت للمعاينة، أخذ القياسات، تركيب الرخام والبلاط، وتشطيبات الحمامات.',
    ur: 'کویت میں کام کی اصل لوکیشن جہاں سائٹ وزٹ، پیمائش، ماربل اور ٹائل کی تنصیب اور باتھ روم فنشنگ کی سروس فراہم کی جاتی ہے۔',
  },
  pakistanAddress: {
    country: {
      en: 'Pakistan',
      ar: 'باكستان',
      ur: 'پاکستان',
    },
    region: {
      en: 'Bahawalnagar',
      ar: 'بهاولنغر',
      ur: 'بہاولنگر',
    },
    area: {
      en: 'Haroonabad side',
      ar: 'جهة هارون آباد',
      ur: 'ہارون آباد سائیڈ',
    },
    addressLine: '134-6R',
  },
  pakistanLocationNote: {
    en: "Owner's family residence in Pakistan (separate from Kuwait business operations).",
    ar: 'عنوان السكن العائلي للمالك في باكستان (منفصل عن موقع العمل في الكويت).',
    ur: 'مالک کی پاکستان میں رہائش گاہ (کویت کے کاروباری پتے سے علیحدہ)۔',
  },
  services: [
    {
      id: 'srv-bathroom-marble',
      number: '01',
      title: {
        en: 'Bathroom Marble Installation',
        ar: 'تركيب رخام الحمامات',
        ur: 'باتھ روم ماربل کی تنصیب',
      },
      description: {
        en: 'Custom-cut marble walls, monolithic vanity countertops, shower benches, and precision mitered edges tailored for luxury bathrooms.',
        ar: 'تركيب ألواح الرخام لجدران الحمامات، المغاسل الرخامية المصممة حسب الطلب، وحواف الشطف المتقنة للمساحات الفاخرة.',
        ur: 'جدید باتھ رومز کے لیے کسٹم کٹ ماربل دیواریں، ماربل وینٹی کاؤنٹرز، شاور بینچ اور نفیس جوڑوں کے ساتھ تنصیب۔',
      },
      imageUrl: '/src/assets/images/service_bathroom_marble_1796656473706.jpg',
    },
    {
      id: 'srv-bathroom-tile',
      number: '02',
      title: {
        en: 'Bathroom Tile Installation',
        ar: 'تركيب بلاط الحمامات',
        ur: 'باتھ روم ٹائل کی تنصیب',
      },
      description: {
        en: 'Large-format porcelain and ceramic bathroom tiling with laser-leveled alignment, clean waterproofed niches, and hairline grout joints.',
        ar: 'تركيب بلاط البورسلان والسيراميك للحمامات بمحاذاة ليزرية دقيقة، وتجويفات الشاور المخفية، وفواصل لحام رفيعة ومتقنة.',
        ur: 'لیزر لیولنگ کے ساتھ بڑے پورسلین اور سیرامک ٹائلز، خوبصورت شاور نیش اور باریک صفائی والے جوڑوں کا کام۔',
      },
      imageUrl: '/src/assets/images/service_bathroom_tiles_1796656473584.jpg',
    },
    {
      id: 'srv-natural-stone',
      number: '03',
      title: {
        en: 'Natural Stone Installation',
        ar: 'تركيب الحجر الطبيعي',
        ur: 'قدرتی پتھر کی تنصیب',
      },
      description: {
        en: 'Architectural travertine, limestone, granite, and split-face natural stone cladding for interior feature walls, foyers, and façades.',
        ar: 'تركيب حجر الترافرتين واللايمستون والجرانيت والحجر الطبيعي الميكانيكي واللاصق للواجهات والجدران الديكورية والمداخل.',
        ur: 'اندرونی نمایاں دیواروں، داخلی ہالز اور بیرونی حصوں کے لیے ٹراورٹائن، لائم اسٹون اور قدرتی پتھر کی تنصیب۔',
      },
      imageUrl: '/src/assets/images/service_natural_stone_1796656474979.jpg',
    },
    {
      id: 'srv-floor-marble',
      number: '04',
      title: {
        en: 'Floor Marble & Tile Installation',
        ar: 'تركيب رخام وبلاط الأرضيات',
        ur: 'فرش پر ماربل اور ٹائل کی تنصیب',
      },
      description: {
        en: 'Seamless large-slab marble flooring, geometric stone inlays, brass trim transitions, and porcelain floors across living halls and villas.',
        ar: 'تركيب أرضيات الرخام الكاملة، والتطعيمات الهندسية وشرائح النحاس، وأرضيات البورسلان للمجالس والفلل بمستوى سطح متطابق.',
        ur: 'وسیع ہالز اور ولاز کے لیے ہموار ماربل سلیب فرش، جیومیٹرک ڈیزائن، براس پٹیوں کی جڑائی اور پورسلین فلورنگ۔',
      },
      imageUrl: '/src/assets/images/service_floor_marble_1796656474211.jpg',
    },
    {
      id: 'srv-wall-tile',
      number: '05',
      title: {
        en: 'Wall Tile Installation',
        ar: 'تركيب بلاط الجدران',
        ur: 'دیواروں پر ٹائل کی تنصیب',
      },
      description: {
        en: 'Precision vertical wall tiling in herringbone, stacked, and bookmatched layouts for kitchens, corridors, and feature surfaces.',
        ar: 'تركيب بلاط الجدران بتصاميم متناسقة وأنماط هندسية متعددة للمطابخ والممرات والجدران الديكورية بأعلى دقة.',
        ur: 'کچن، راہداریوں اور نمایاں دیواروں کے لیے ہیرنگ بون، سیدھے اور بک میچڈ پیٹرن میں دیواروں کی ٹائلنگ۔',
      },
      imageUrl: '/src/assets/images/hero_marble_bathroom_1796656473390.jpg',
    },
    {
      id: 'srv-bathroom-renovation',
      number: '06',
      title: {
        en: 'Bathroom Renovation & Finishing',
        ar: 'تجديد وتشطيب الحمامات',
        ur: 'باتھ روم رینویشن اور فنشنگ',
      },
      description: {
        en: 'End-to-end surface renewal, old tile stripping, substrate leveling, marble cladding, glass partition framing, and luxury surface finishing.',
        ar: 'تجديد وتشطيب شامل لأسطح الحمامات، إزالة البلاط القديم، تسوية الجدران والأرضيات، وتكسية الرخام والتشطيبات النهائية الراقية.',
        ur: 'باتھ روم کی سطحوں کی مکمل تجدید، پرانی ٹائل ہٹانا، پلاسٹر اور لیولنگ، نیا ماربل و ٹائل ورک اور لگژری فنشنگ۔',
      },
      imageUrl: '/src/assets/images/service_bathroom_renovation_1796656477469.jpg',
    },
  ],
  projects: [
    {
      id: 'prj-calacatta-suite',
      title: {
        en: 'Bookmatched Calacatta Suite',
        ar: 'جناح حمام رخام كلكتا متناظر',
        ur: 'بک میچڈ کلاکاٹا ماربل باتھ روم',
      },
      caption: {
        en: 'Full-height bookmatched marble walls, chevron shower recess, and dark marble double vanity.',
        ar: 'جدران رخام كلكتا متناظرة بالكامل مع تجويف شاور شيفرون ومغسلة رخام داكنة.',
        ur: 'فرش سے چھت تک بک میچڈ کلاکاٹا ماربل، شیوران شاور دیوار اور سیاہ ماربل کاؤنٹرز۔',
      },
      category: 'bathroom',
      mediaType: 'image',
      mediaUrl: '/src/assets/images/hero_marble_bathroom_1796656473390.jpg',
      locationLabel: {
        en: 'Kuwait',
        ar: 'الكويت',
        ur: 'کویت',
      },
    },
    {
      id: 'prj-nero-vanity',
      title: {
        en: 'Nero Marquina Floating Vanity',
        ar: 'مغسلة رخام نيرو ماركينا معلقة',
        ur: 'نیرو مارکوینا فلوٹنگ ماربل وینٹی',
      },
      caption: {
        en: 'Mitered black marble sink counter paired with Carrara wall cladding and brushed brass fixtures.',
        ar: 'حوض رخام أسود مشطوف بدقة مع تكسية جدران كرارا وإكسسوارات نحاسية.',
        ur: 'کرارا ماربل دیواروں کے ساتھ سیاہ ماربل کا مائٹرڈ سنک کاؤنٹر اور براس فنشنگ۔',
      },
      category: 'marble',
      mediaType: 'image',
      mediaUrl: '/src/assets/images/service_bathroom_marble_1796656473706.jpg',
      locationLabel: {
        en: 'Kuwait',
        ar: 'الكويت',
        ur: 'کویت',
      },
    },
    {
      id: 'prj-limestone-shower',
      title: {
        en: 'Large-Format Limestone Shower',
        ar: 'شاور بورسلان بمقاسات كبيرة',
        ur: 'لارج فارمیٹ لائم اسٹون شاور',
      },
      caption: {
        en: 'Flush linear drain floor slope with recessed illuminated niche and minimal grout joints.',
        ar: 'تصريف خطي مخفي مع تجويف حائط مضاء وبلاط بورسلان بمقاسات كبيرة.',
        ur: 'چھپی ہوئی نالی کی ڈھلوان، روشن شاور نیش اور باریک جوڑوں والی ٹائلنگ۔',
      },
      category: 'bathroom',
      mediaType: 'image',
      mediaUrl: '/src/assets/images/service_bathroom_tiles_1796656473584.jpg',
      locationLabel: {
        en: 'Kuwait',
        ar: 'الكويت',
        ur: 'کویت',
      },
    },
    {
      id: 'prj-travertine-corridor',
      title: {
        en: 'Honed Travertine Feature Wall',
        ar: 'جدار حجر ترافرتين طبيعي',
        ur: 'قدرتی ٹراورٹائن اسٹون دیوار',
      },
      caption: {
        en: 'Alternating smooth-honed and split-face natural travertine blocks along a residential gallery hall.',
        ar: 'دمج ألواح الترافرتين المصقول والمحفور يدوياً في ممر سكني فاخر.',
        ur: 'رہائشی راہداری میں ہموار اور کھردرے قدرتی ٹراورٹائن پتھر کی خوبصورت جڑائی۔',
      },
      category: 'stone',
      mediaType: 'image',
      mediaUrl: '/src/assets/images/service_natural_stone_1796656474979.jpg',
      locationLabel: {
        en: 'Kuwait',
        ar: 'الكويت',
        ur: 'کویت',
      },
    },
    {
      id: 'prj-inlay-floor',
      title: {
        en: 'Marble & Brass Inlay Reception Floor',
        ar: 'أرضيات رخام مطعمة بالنحاس',
        ur: 'ماربل اور براس ان لے ہال فلور',
      },
      caption: {
        en: 'Mirror-polished white and charcoal marble border framing with flush brass strips.',
        ar: 'تطعيمات رخام أبيض وفحمي لامع مع فواصل نحاسية متساوية السطح.',
        ur: 'سفید اور چارکول ماربل کے بارڈرز اور براس پٹیوں کے ساتھ آئینہ دار فرش۔',
      },
      category: 'flooring',
      mediaType: 'image',
      mediaUrl: '/src/assets/images/service_floor_marble_1796656474211.jpg',
      locationLabel: {
        en: 'Kuwait',
        ar: 'الكويت',
        ur: 'کویت',
      },
    },
    {
      id: 'prj-spa-renovation',
      title: {
        en: 'Master Bathroom Full Finishing',
        ar: 'تشطيب متكامل لحمام رئيسي',
        ur: 'ماسٹر باتھ روم مکمل فنشنگ',
      },
      caption: {
        en: 'Complete marble wall and floor transformation with backlit round mirror and frameless shower.',
        ar: 'تحويل متكامل للجدران والأرضيات بالرخام مع كابينة زجاجية وإضاءة مخفية.',
        ur: 'فریم لیس گلاس شاور، بیک لٹ آئینہ اور مکمل ماربل فنشنگ کا شاہکار۔',
      },
      category: 'bathroom',
      mediaType: 'image',
      mediaUrl: '/src/assets/images/service_bathroom_renovation_1796656477469.jpg',
      locationLabel: {
        en: 'Kuwait',
        ar: 'الكويت',
        ur: 'کویت',
      },
    },
  ],
  adminPinEnabled: false,
};
