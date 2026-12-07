import type {Language} from '../types/site';

export interface UiTranslations {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    locations: string;
    contact: string;
    admin: string;
  };
  actions: {
    whatsapp: string;
    callNow: string;
    contactUs: string;
    viewLocation: string;
    getDirections: string;
    exploreServices: string;
    viewProjects: string;
    shareWebsite: string;
    copyLink: string;
    linkCopied: string;
    shareViaWhatsapp: string;
    sendInquiry: string;
    sending: string;
    close: string;
    uploadPhoto: string;
    openAdmin: string;
  };
  hero: {
    regionLabel: string;
    serviceScope: string;
  };
  about: {
    kicker: string;
    title: string;
    photoMissingTitle: string;
    photoMissingHint: string;
    kuwaitBaseLabel: string;
    directSupervisionLabel: string;
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    inquireService: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterBathroom: string;
    filterMarble: string;
    filterStone: string;
    filterFlooring: string;
    videoBadge: string;
    emptyState: string;
  };
  locations: {
    kicker: string;
    title: string;
    subtitle: string;
    kuwaitCardTitle: string;
    kuwaitCardLabel: string;
    kuwaitCountryField: string;
    kuwaitMapsField: string;
    pakistanCardTitle: string;
    pakistanCardLabel: string;
    countryField: string;
    regionField: string;
    areaField: string;
    addressField: string;
    separateNotice: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    directChannelsTitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    locationLabel: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneInputLabel: string;
    phonePlaceholder: string;
    serviceLabel: string;
    serviceSelectDefault: string;
    messageLabel: string;
    messagePlaceholder: string;
    validationError: string;
    submitSuccessTitle: string;
    submitSuccessBody: string;
    sendAlsoWhatsapp: string;
    submitAnother: string;
  };
  footer: {
    rights: string;
    shareLabel: string;
    ownerDashboard: string;
  };
  admin: {
    title: string;
    subtitle: string;
    backToSite: string;
    saveChanges: string;
    saving: string;
    savedSuccess: string;
    saveError: string;
    tabBusiness: string;
    tabOwner: string;
    tabServices: string;
    tabProjects: string;
    tabInquiries: string;
    tabSecurity: string;
    pinPromptTitle: string;
    pinPromptDesc: string;
    pinPlaceholder: string;
    pinSubmit: string;
    pinWrong: string;
  };
}

export const UI_TRANSLATIONS: Record<Language, UiTranslations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      projects: 'Projects',
      locations: 'Locations',
      contact: 'Contact Us',
      admin: 'Owner Admin',
    },
    actions: {
      whatsapp: 'WhatsApp',
      callNow: 'Call Now',
      contactUs: 'Contact Us',
      viewLocation: 'View Location',
      getDirections: 'Get Directions',
      exploreServices: 'Our Services',
      viewProjects: 'View Projects',
      shareWebsite: 'Share Link',
      copyLink: 'Copy Public Link',
      linkCopied: 'Link Copied',
      shareViaWhatsapp: 'Share on WhatsApp',
      sendInquiry: 'Send Request',
      sending: 'Sending...',
      close: 'Close',
      uploadPhoto: 'Upload Owner Photo',
      openAdmin: 'Owner Dashboard',
    },
    hero: {
      regionLabel: 'Kuwait',
      serviceScope: 'Marble · Natural Stone · Tiles · Bathroom Finishing',
    },
    about: {
      kicker: 'About the Owner',
      title: 'Leadership & Craftsmanship',
      photoMissingTitle: 'Owner Portrait',
      photoMissingHint: 'Upload the owner photograph in the Owner Dashboard to display it here.',
      kuwaitBaseLabel: 'Operations Base: Kuwait',
      directSupervisionLabel: 'Direct On-Site Supervision',
    },
    services: {
      kicker: 'Our Services',
      title: 'Specialized Marble, Stone & Tile Installation',
      subtitle: 'Focused architectural surface installation and bathroom finishing across Kuwait with clean alignment and durable materials.',
      inquireService: 'Ask on WhatsApp',
    },
    projects: {
      kicker: 'Our Projects',
      title: 'Installed Works & Surface Finishing',
      subtitle: 'Selected bathroom marble, stone cladding, and flooring installations.',
      filterAll: 'All Works',
      filterBathroom: 'Bathrooms',
      filterMarble: 'Marble',
      filterStone: 'Natural Stone',
      filterFlooring: 'Flooring',
      videoBadge: 'Video',
      emptyState: 'No projects in this category yet.',
    },
    locations: {
      kicker: 'Our Locations',
      title: 'Kuwait Operations & Pakistan Residence',
      subtitle: 'Clear separation between our Kuwait business location and the owner residence in Pakistan.',
      kuwaitCardTitle: 'Kuwait Business Location',
      kuwaitCardLabel: 'Active Service Location',
      kuwaitCountryField: 'Country',
      kuwaitMapsField: 'Google Maps',
      pakistanCardTitle: 'Pakistan Home Address',
      pakistanCardLabel: 'Owner Residence',
      countryField: 'Country',
      regionField: 'Region',
      areaField: 'Area',
      addressField: 'Address',
      separateNotice: 'This is the owner residence in Pakistan, kept separate from our Kuwait service location.',
    },
    contact: {
      kicker: 'Contact Us',
      title: 'Discuss Your Marble or Bathroom Project',
      subtitle: 'Reach out directly by phone or WhatsApp in Kuwait, or leave your project details below.',
      directChannelsTitle: 'Direct Kuwait Contact',
      phoneLabel: 'Kuwait Phone',
      whatsappLabel: 'WhatsApp Chat',
      locationLabel: 'Kuwait Location',
      formTitle: 'Project Inquiry Form',
      nameLabel: 'Your Name',
      namePlaceholder: 'Enter your name',
      phoneInputLabel: 'Phone / WhatsApp Number',
      phonePlaceholder: '+965 ...',
      serviceLabel: 'Required Service',
      serviceSelectDefault: 'Select a service',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Describe room dimensions, marble/tile work, or location in Kuwait...',
      validationError: 'Please enter your name, phone number, and project details.',
      submitSuccessTitle: 'Request Received',
      submitSuccessBody: 'Thank you. Your inquiry has been saved. For an immediate reply, you can also send it via WhatsApp.',
      sendAlsoWhatsapp: 'Send on WhatsApp',
      submitAnother: 'Send Another Request',
    },
    footer: {
      rights: 'Kuwait Marble & Tiles. All rights reserved.',
      shareLabel: 'Share Public Website',
      ownerDashboard: 'Owner Admin',
    },
    admin: {
      title: 'Owner Admin Dashboard',
      subtitle: 'Manage profile photo, Kuwait contact & Maps link, Pakistan address, services, and project gallery.',
      backToSite: 'Back to Website',
      saveChanges: 'Save Changes',
      saving: 'Saving...',
      savedSuccess: 'Changes saved and published to the public website.',
      saveError: 'Unable to save changes. Please verify your connection or PIN.',
      tabBusiness: 'Business & Locations',
      tabOwner: 'Owner Profile',
      tabServices: 'Services',
      tabProjects: 'Projects & Videos',
      tabInquiries: 'Customer Inquiries',
      tabSecurity: 'Admin PIN',
      pinPromptTitle: 'Owner Dashboard Locked',
      pinPromptDesc: 'Enter the owner PIN to edit website content.',
      pinPlaceholder: 'Enter PIN',
      pinSubmit: 'Unlock Dashboard',
      pinWrong: 'Incorrect PIN. Please try again.',
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عن المالك',
      services: 'خدماتنا',
      projects: 'أعمالنا',
      locations: 'مواقعنا',
      contact: 'اتصل بنا',
      admin: 'لوحة التحكم',
    },
    actions: {
      whatsapp: 'واتساب',
      callNow: 'اتصل الآن',
      contactUs: 'اتصل بنا',
      viewLocation: 'عرض الموقع',
      getDirections: 'الحصول على الاتجاهات',
      exploreServices: 'استكشف خدماتنا',
      viewProjects: 'معرض الأعمال',
      shareWebsite: 'مشاركة الرابط',
      copyLink: 'نسخ الرابط العام',
      linkCopied: 'تم نسخ الرابط',
      shareViaWhatsapp: 'مشاركة عبر واتساب',
      sendInquiry: 'إرسال الطلب',
      sending: 'جاري الإرسال...',
      close: 'إغلاق',
      uploadPhoto: 'رفع صورة المالك',
      openAdmin: 'لوحة تحكم المالك',
    },
    hero: {
      regionLabel: 'الكويت',
      serviceScope: 'رخام · حجر طبيعي · بلاط · تشطيب حمامات',
    },
    about: {
      kicker: 'عن المالك',
      title: 'الإدارة والإشراف المباشر',
      photoMissingTitle: 'صورة المالك',
      photoMissingHint: 'يرجى رفع صورة المالك الحقيقية من لوحة التحكم لتظهر هنا.',
      kuwaitBaseLabel: 'مقر العمل: دولة الكويت',
      directSupervisionLabel: 'إشراف ميداني مباشر',
    },
    services: {
      kicker: 'خدماتنا',
      title: 'تركيب الرخام والحجر الطبيعي والبلاط',
      subtitle: 'تنفيذ متخصص لتكسيات الرخام والبلاط وتشطيبات الحمامات في الكويت بدقة عالية وجودة متقنة.',
      inquireService: 'استفسر عبر واتساب',
    },
    projects: {
      kicker: 'أعمالنا',
      title: 'نماذج من المشاريع والتشطيبات',
      subtitle: 'مجموعة من أعمال تركيب رخام الحمامات والحجر الطبيعي والأرضيات.',
      filterAll: 'جميع الأعمال',
      filterBathroom: 'الحمامات',
      filterMarble: 'الرخام',
      filterStone: 'الحجر الطبيعي',
      filterFlooring: 'الأرضيات',
      videoBadge: 'فيديو',
      emptyState: 'لا توجد مشاريع في هذا القسم حالياً.',
    },
    locations: {
      kicker: 'مواقعنا',
      title: 'موقع العمل في الكويت وعنوان السكن في باكستان',
      subtitle: 'فصل تام وواضح بين موقع العمل في دولة الكويت وعنوان سكن المالك في باكستان.',
      kuwaitCardTitle: 'موقع العمل — الكويت',
      kuwaitCardLabel: 'موقع النشاط التجاري',
      kuwaitCountryField: 'الدولة',
      kuwaitMapsField: 'خرائط جوجل',
      pakistanCardTitle: 'عنوان السكن — باكستان',
      pakistanCardLabel: 'سكن المالك الشخصي',
      countryField: 'الدولة',
      regionField: 'المنطقة',
      areaField: 'الناحية',
      addressField: 'العنوان',
      separateNotice: 'هذا عنوان سكن المالك في باكستان وهو منفصل تماماً عن موقع العمل في الكويت.',
    },
    contact: {
      kicker: 'اتصل بنا',
      title: 'تواصل معنا لمشروعك القادم',
      subtitle: 'تواصل مباشرة عبر الهاتف أو واتساب في الكويت، أو أرسل تفاصيل مشروعك عبر النموذج أدناه.',
      directChannelsTitle: 'التواصل المباشر في الكويت',
      phoneLabel: 'هاتف الكويت',
      whatsappLabel: 'محادثة واتساب',
      locationLabel: 'الموقع في الكويت',
      formTitle: 'نموذج طلب خدمة',
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'أدخل اسمك',
      phoneInputLabel: 'رقم الهاتف / واتساب',
      phonePlaceholder: '+965 ...',
      serviceLabel: 'الخدمة المطلوبة',
      serviceSelectDefault: 'اختر الخدمة',
      messageLabel: 'تفاصيل المشروع',
      messagePlaceholder: 'اكتب تفاصيل العمل المطلوب أو المنطقة في الكويت...',
      validationError: 'يرجى إدخال الاسم ورقم الهاتف وتفاصيل المشروع.',
      submitSuccessTitle: 'تم استلام طلبك',
      submitSuccessBody: 'شكراً لك، تم حفظ طلبك بنجاح. للرد السريع يمكنك إرساله مباشرة عبر واتساب أيضاً.',
      sendAlsoWhatsapp: 'إرسال عبر واتساب',
      submitAnother: 'إرسال طلب آخر',
    },
    footer: {
      rights: 'رخام وبلاط الكويت. جميع الحقوق محفوظة.',
      shareLabel: 'مشاركة الموقع العام',
      ownerDashboard: 'لوحة تحكم المالك',
    },
    admin: {
      title: 'لوحة تحكم المالك',
      subtitle: 'تعديل صورة المالك، رقم الهاتف، رابط خرائط الكويت، عنوان باكستان، الخدمات، ومعرض المشاريع.',
      backToSite: 'العودة للموقع',
      saveChanges: 'حفظ التغييرات',
      saving: 'جاري الحفظ...',
      savedSuccess: 'تم حفظ التعديلات وتحديث الموقع العام بنجاح.',
      saveError: 'تعذر حفظ التغييرات. تحقق من الاتصال أو رمز الحماية.',
      tabBusiness: 'البيانات والمواقع',
      tabOwner: 'ملف المالك',
      tabServices: 'الخدمات',
      tabProjects: 'المشاريع والفيديو',
      tabInquiries: 'طلبات العملاء',
      tabSecurity: 'رمز الحماية',
      pinPromptTitle: 'لوحة التحكم محمية برمز',
      pinPromptDesc: 'أدخل رمز المالك لتعديل بيانات الموقع.',
      pinPlaceholder: 'أدخل الرمز',
      pinSubmit: 'فتح اللوحة',
      pinWrong: 'الرمز غير صحيح، حاول مرة أخرى.',
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      about: 'مالک کا تعارف',
      services: 'ہماری خدمات',
      projects: 'پروجیکٹس',
      locations: 'پتہ اور لوکیشن',
      contact: 'رابطہ کریں',
      admin: 'ایڈمن ڈیش بورڈ',
    },
    actions: {
      whatsapp: 'واٹس ایپ',
      callNow: 'ابھی کال کریں',
      contactUs: 'رابطہ کریں',
      viewLocation: 'لوکیشن دیکھیں',
      getDirections: 'راستہ دیکھیں',
      exploreServices: 'ہماری خدمات',
      viewProjects: 'پروجیکٹس دیکھیں',
      shareWebsite: 'لنک شیئر کریں',
      copyLink: 'پبلک لنک کاپی کریں',
      linkCopied: 'لنک کاپی ہو گیا',
      shareViaWhatsapp: 'واٹس ایپ پر شیئر کریں',
      sendInquiry: 'درخواست بھیجیں',
      sending: 'بھیجا جا رہا ہے...',
      close: 'بند کریں',
      uploadPhoto: 'مالک کی تصویر اپ لوڈ کریں',
      openAdmin: 'ایڈمن ڈیش بورڈ',
    },
    hero: {
      regionLabel: 'کویت',
      serviceScope: 'ماربل · قدرتی پتھر · ٹائلز · باتھ روم فنشنگ',
    },
    about: {
      kicker: 'مالک کا تعارف',
      title: 'ذاتی نگرانی اور معیاری کاریگری',
      photoMissingTitle: 'مالک کی تصویر',
      photoMissingHint: 'اپنی اصل تصویر یہاں دکھانے کے لیے ایڈمن ڈیش بورڈ سے اپ لوڈ کریں۔',
      kuwaitBaseLabel: 'کاروباری مرکز: کویت',
      directSupervisionLabel: 'سائٹ پر براہ راست نگرانی',
    },
    services: {
      kicker: 'ہماری خدمات',
      title: 'ماربل، قدرتی پتھر اور ٹائلز کی ماہرانہ تنصیب',
      subtitle: 'کویت بھر میں باتھ روم ماربل، ٹائلز، قدرتی پتھر اور مکمل فنشنگ کی معیاری خدمات۔',
      inquireService: 'واٹس ایپ پر رابطہ',
    },
    projects: {
      kicker: 'ہمارے پروجیکٹس',
      title: 'مکمل کیے گئے کام اور فنشنگ',
      subtitle: 'باتھ روم ماربل، قدرتی پتھر اور فرش کی تنصیب کے منتخب نمونے۔',
      filterAll: 'تمام کام',
      filterBathroom: 'باتھ رومز',
      filterMarble: 'ماربل',
      filterStone: 'قدرتی پتھر',
      filterFlooring: 'فرش',
      videoBadge: 'ویڈیو',
      emptyState: 'اس کیٹیگری میں ابھی کوئی پروجیکٹ شامل نہیں ہے۔',
    },
    locations: {
      kicker: 'ہماری لوکیشنز',
      title: 'کویت کی کاروباری لوکیشن اور پاکستان کا رہائشی پتہ',
      subtitle: 'کویت میں کام کی لوکیشن اور پاکستان میں رہائشی پتہ الگ الگ درج ہیں۔',
      kuwaitCardTitle: 'کویت کی کاروباری لوکیشن',
      kuwaitCardLabel: 'کام کی اصل جگہ',
      kuwaitCountryField: 'ملک',
      kuwaitMapsField: 'گوگل میپس',
      pakistanCardTitle: 'پاکستان کا رہائشی پتہ',
      pakistanCardLabel: 'مالک کی رہائش گاہ',
      countryField: 'ملک',
      regionField: 'ضلع / علاقہ',
      areaField: 'سائیڈ / تحصیل',
      addressField: 'مکمل پتہ',
      separateNotice: 'یہ مالک کی پاکستان میں ذاتی رہائش کا پتہ ہے، جو کویت کی لوکیشن سے بالکل الگ ہے۔',
    },
    contact: {
      kicker: 'رابطہ کریں',
      title: 'اپنے ماربل یا باتھ روم پروجیکٹ کے لیے رابطہ کریں',
      subtitle: 'کویت میں فون یا واٹس ایپ پر براہ راست بات کریں، یا نیچے فارم پُر کریں۔',
      directChannelsTitle: 'کویت میں براہ راست رابطہ',
      phoneLabel: 'کویت فون نمبر',
      whatsappLabel: 'واٹس ایپ چیٹ',
      locationLabel: 'کویت لوکیشن',
      formTitle: 'پروجیکٹ انکوائری فارم',
      nameLabel: 'آپ کا نام',
      namePlaceholder: 'اپنا نام لکھیں',
      phoneInputLabel: 'فون / واٹس ایپ نمبر',
      phonePlaceholder: '+965 ...',
      serviceLabel: 'مطلوبہ سروس',
      serviceSelectDefault: 'سروس منتخب کریں',
      messageLabel: 'کام کی تفصیل',
      messagePlaceholder: 'باتھ روم، ماربل یا ٹائل ورک اور کویت میں علاقے کی تفصیل لکھیں...',
      validationError: 'براہ کرم اپنا نام، فون نمبر اور کام کی تفصیل درج کریں۔',
      submitSuccessTitle: 'درخواست موصول ہو گئی',
      submitSuccessBody: 'شکریہ! آپ کی درخواست محفوظ کر لی گئی ہے۔ فوری جواب کے لیے آپ اسے واٹس ایپ پر بھی بھیج سکتے ہیں۔',
      sendAlsoWhatsapp: 'واٹس ایپ پر بھیجیں',
      submitAnother: 'نئی درخواست بھیجیں',
    },
    footer: {
      rights: 'کویت ماربل اینڈ ٹائلز۔ جملہ حقوق محفوظ ہیں۔',
      shareLabel: 'پبلک ویب سائٹ شیئر کریں',
      ownerDashboard: 'ایڈمن ڈیش بورڈ',
    },
    admin: {
      title: 'مالک کا ایڈمن ڈیش بورڈ',
      subtitle: 'پروفائل تصویر، فون نمبر، کویت میپس لنک، پاکستان کا پتہ، خدمات اور پروجیکٹس اپ ڈیٹ کریں۔',
      backToSite: 'ویب سائٹ پر واپس جائیں',
      saveChanges: 'تبدیلیاں محفوظ کریں',
      saving: 'محفوظ ہو رہا ہے...',
      savedSuccess: 'تبدیلیاں محفوظ ہو گئیں اور پبلک ویب سائٹ پر اپ ڈیٹ ہو گئیں۔',
      saveError: 'تبدیلیاں محفوظ نہ ہو سکیں۔ براہ کرم انٹرنیٹ یا پن چیک کریں۔',
      tabBusiness: 'کاروبار اور پتے',
      tabOwner: 'مالک کا پروفائل',
      tabServices: 'خدمات',
      tabProjects: 'پروجیکٹس اور ویڈیوز',
      tabInquiries: 'کسٹمر پیغامات',
      tabSecurity: 'ایڈمن پن',
      pinPromptTitle: 'ایڈمن ڈیش بورڈ مقفل ہے',
      pinPromptDesc: 'ویب سائٹ میں تبدیلی کے لیے مالک کا پن درج کریں۔',
      pinPlaceholder: 'پن درج کریں',
      pinSubmit: 'ڈیش بورڈ کھولیں',
      pinWrong: 'غلط پن۔ براہ کرم دوبارہ کوشش کریں۔',
    },
  },
};
