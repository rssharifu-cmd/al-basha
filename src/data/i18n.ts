import { Locale } from '../types/restaurant';

export interface Translations {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    menu: string;
    gallery: string;
    location: string;
    contact: string;
    openMenuAria: string;
    closeMenuAria: string;
    langToggleAria: string;
    langLabel: string;
    skipToContent: string;
  };
  hero: {
    branchTag: string;
    title: string;
    subtitle: string;
    viewMenu: string;
    getDirections: string;
    callBranch: string;
    coverAlt: string;
    logoAlt: string;
  };
  featured: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreAll: string;
    categoriesTitle: string;
    categoriesSubtitle: string;
    itemsCount: string;
    familyKicker: string;
    familyTitle: string;
    familySubtitle: string;
    viewInMenu: string;
  };
  menu: {
    kicker: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchLabel: string;
    clearSearch: string;
    allCategories: string;
    resultsCount: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    availableLabel: string;
    unavailableLabel: string;
    priceOnConfirmation: string;
    referencePriceNote: string;
    sarCurrency: string;
    ownerPreviewLabel: string;
    ownerPreviewActive: string;
    ownerPreviewInactive: string;
    dishDetailsAria: string;
    closeModal: string;
    categoryLabel: string;
    availabilityLabel: string;
    sourceReference: string;
  };
  gallery: {
    kicker: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterInterior: string;
    filterFood: string;
    viewExternalGallery: string;
    previousPhoto: string;
    nextPhoto: string;
    closeLightbox: string;
    photoCounter: string;
    fallbackTitle: string;
    viewSource: string;
  };
  location: {
    kicker: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    hoursLabel: string;
    servicesLabel: string;
    pendingBadge: string;
    openGoogleMaps: string;
    openWaze: string;
    callNow: string;
    mapTitle: string;
    mapDescription: string;
  };
  ownerChecklist: {
    toggleButton: string;
    title: string;
    subtitle: string;
    items: string[];
    close: string;
  };
  footer: {
    rights: string;
    branchScope: string;
    quickLinks: string;
    contactHeading: string;
  };
  mobileBar: {
    menu: string;
    call: string;
    directions: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  ar: {
    meta: {
      title: 'مطعم الباشا — فرع مروج الأمير، تبوك',
      description:
        'مطعم الباشا في حي مروج الأمير بتبوك: مشويات على الفحم، مأكولات بحرية، طواجن، شاورما، سلطات وعصائر طازجة. تصفح القائمة وساعات العمل والاتجاهات.',
    },
    nav: {
      home: 'الرئيسية',
      menu: 'القائمة',
      gallery: 'المعرض',
      location: 'الموقع',
      contact: 'تواصل معنا',
      openMenuAria: 'فتح قائمة التنقل',
      closeMenuAria: 'إغلاق قائمة التنقل',
      langToggleAria: 'تبديل اللغة إلى الإنجليزية',
      langLabel: 'EN',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    },
    hero: {
      branchTag: 'تبوك · شارع البازعي · حي مروج الأمير',
      title: 'مطعم الباشا',
      subtitle:
        'مشويات على الفحم، مأكولات بحرية طازجة، طواجن، شاورما وسلطات محضّرة يومياً في قلب مروج الأمير.',
      viewMenu: 'تصفح القائمة',
      getDirections: 'احصل على الاتجاهات',
      callBranch: 'اتصل بالفرع',
      coverAlt: 'تشكيلة مشويات مطعم الباشا مع الخبز والسلطات والمقبلات',
      logoAlt: 'شعار مطعم الباشا الرسمي',
    },
    featured: {
      kicker: 'أبرز المختارات',
      title: 'أطباق الباشا المميزة',
      subtitle:
        'تشكيلة مختارة من المشويات والأسماك والشاورما والسلطات والعصائر الطازجة في فرع مروج الأمير.',
      exploreAll: 'عرض القائمة الكاملة',
      categoriesTitle: 'أقسام القائمة',
      categoriesSubtitle: 'عشرة أقسام متنوعة تناسب الغداء والعشاء والولائم العائلية.',
      itemsCount: 'أصناف',
      familyKicker: 'للجمعـات والعائلات',
      familyTitle: 'الوجبات العائلية',
      familySubtitle:
        'صحون مشاركة سخية من المشويات المشكلة والمأكولات البحرية المتكاملة للمائدة العائلية.',
      viewInMenu: 'عرض في القائمة',
    },
    menu: {
      kicker: 'قائمة الطعام الكاملة',
      title: 'تصفح جميع الأصناف',
      subtitle:
        'ابحث بالعربية أو الإنجليزية في جميع أقسام القائمة العشرة لفرع مروج الأمير.',
      searchPlaceholder: 'ابحث عن طبق بالعربية أو الإنجليزية (مثال: كباب، سمك، شاورما)...',
      searchLabel: 'البحث في قائمة الطعام',
      clearSearch: 'مسح البحث',
      allCategories: 'الكل',
      resultsCount: 'صنفاً',
      emptyTitle: 'لا توجد أطباق مطابقة',
      emptyDescription: 'جرّب البحث بكلمة أخرى أو اختر قسماً آخر من القائمة.',
      resetFilters: 'إعادة ضبط البحث',
      availableLabel: 'متوفر في الفرع',
      unavailableLabel: 'غير متوفر حالياً',
      priceOnConfirmation: 'السعر يُؤكد من الفرع',
      referencePriceNote:
        'ملاحظة للمراجعة الداخلية: الأسعار المعروضة مرجعية من قائمة التوصيل (ريال سعودي) وتخضع لتأكيد أسعار الصالة مع الإدارة.',
      sarCurrency: 'ريال',
      ownerPreviewLabel: 'معاينة المالك للأسعار المرجعية',
      ownerPreviewActive: 'إخفاء الأسعار المرجعية',
      ownerPreviewInactive: 'عرض الأسعار المرجعية (وضع المراجعة)',
      dishDetailsAria: 'عرض تفاصيل الطبق',
      closeModal: 'إغلاق',
      categoryLabel: 'القسم',
      availabilityLabel: 'الحالة',
      sourceReference: 'مرجع الصورة',
    },
    gallery: {
      kicker: 'صور من الفرع',
      title: 'معرض مروج الأمير',
      subtitle:
        'لقطات حقيقية لصالة الجلوس الداخلية وأطباق الضيافة من فرع مروج الأمير في تبوك.',
      filterAll: 'جميع الصور',
      filterInterior: 'الصالة والداخل',
      filterFood: 'الأطباق والمشروبات',
      viewExternalGallery: 'عرض المعرض الكامل على Restaurant Guru',
      previousPhoto: 'الصورة السابقة',
      nextPhoto: 'الصورة التالية',
      closeLightbox: 'إغلاق العارض',
      photoCounter: 'من',
      fallbackTitle: 'مرجع الصورة متاح عبر المصدر',
      viewSource: 'فتح رابط المصدر',
    },
    location: {
      kicker: 'الزيارة والتواصل',
      title: 'موقع فرع مروج الأمير وساعات العمل',
      subtitle: 'نستقبلكم يومياً للطلبات الداخلية والاستلام من الفرع في تبوك.',
      addressLabel: 'العنوان',
      phoneLabel: 'هاتف الفرع',
      hoursLabel: 'ساعات العمل',
      servicesLabel: 'الخدمات المتاحة',
      pendingBadge: 'قيد التأكيد مع الإدارة',
      openGoogleMaps: 'فتح الاتجاهات في خرائط جوجل',
      openWaze: 'الاتجاهات عبر Waze',
      callNow: 'اتصال مباشر',
      mapTitle: 'موقع مطعم الباشا — حي مروج الأمير، تبوك',
      mapDescription: 'خريطة تفاعلية وموقع الفرع على شارع البازعي في تبوك 47311',
    },
    ownerChecklist: {
      toggleButton: 'قائمة مراجعة المالك',
      title: 'قائمة التأكيد قبل الإطلاق العام',
      subtitle:
        'نسخة عرض خاصة لفرع مروج الأمير. البنود التالية بانتظار اعتماد الإدارة قبل النشر النهائي:',
      items: [
        'اعتماد أسعار الصالة الحالية وتوفر الأصناف في القائمة',
        'تأكيد ساعات العمل يوم الجمعة (13:15 – 01:00)',
        'توفير الشعار الرسمي عالي الدقة وصورة واجهة الفرع الخارجية',
        'تأكيد حسابات التواصل الرسمية (إنستغرام، سناب شات، تيك توك، فيسبوك) إن وُجدت',
        'اعتماد مقاطع الفيديو ورابط التوصيل الرسمي قبل الإطلاق',
      ],
      close: 'إغلاق',
    },
    footer: {
      rights: 'مطعم الباشا — فرع مروج الأمير، تبوك.',
      branchScope: 'نسخة العرض الأولى مخصصة لفرع مروج الأمير.',
      quickLinks: 'روابط سريعة',
      contactHeading: 'التواصل والموقع',
    },
    mobileBar: {
      menu: 'القائمة',
      call: 'اتصال',
      directions: 'الاتجاهات',
    },
  },
  en: {
    meta: {
      title: 'Al Basha Restaurant — Muruj Al Amir, Tabuk',
      description:
        'Al Basha Restaurant in Muruj Al Amir, Tabuk: charcoal grills, fresh seafood, clay tagines, shawarma, salads, and fresh juices. View menu, hours, and directions.',
    },
    nav: {
      home: 'Home',
      menu: 'Menu',
      gallery: 'Gallery',
      location: 'Location',
      contact: 'Contact',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      langToggleAria: 'Switch language to Arabic',
      langLabel: 'عربي',
      skipToContent: 'Skip to main content',
    },
    hero: {
      branchTag: 'Tabuk · Al Bazaei Street · Muruj Al Amir',
      title: 'Al Basha Restaurant',
      subtitle:
        'Charcoal grills, fresh seafood, clay pot tagines, shawarma, and crisp salads prepared daily in Muruj Al Amir.',
      viewMenu: 'View Menu',
      getDirections: 'Get Directions',
      callBranch: 'Call Branch',
      coverAlt: 'Al Basha Restaurant charcoal mixed grill platter with bread and dips',
      logoAlt: 'Al Basha Restaurant official logo',
    },
    featured: {
      kicker: 'Signature Selections',
      title: 'Featured from the Kitchen',
      subtitle:
        'A curated look at our charcoal grills, fresh seafood, shawarma, salads, and seasonal juices at Muruj Al Amir.',
      exploreAll: 'Explore Full Menu',
      categoriesTitle: 'Menu Categories',
      categoriesSubtitle: 'Ten distinct categories for lunch, dinner, and family gatherings.',
      itemsCount: 'items',
      familyKicker: 'For Sharing',
      familyTitle: 'Family Meals',
      familySubtitle:
        'Generous shared platters of mixed grills and seafood tailored for family dining.',
      viewInMenu: 'View in Menu',
    },
    menu: {
      kicker: 'Full Menu',
      title: 'Browse Every Dish',
      subtitle:
        'Search in Arabic or English across all ten categories at the Muruj Al Amir branch.',
      searchPlaceholder: 'Search in Arabic or English (e.g. kebab, fish, شاورما)...',
      searchLabel: 'Search menu items',
      clearSearch: 'Clear search',
      allCategories: 'All',
      resultsCount: 'items',
      emptyTitle: 'No matching dishes found',
      emptyDescription: 'Try another search term or switch to a different category.',
      resetFilters: 'Reset filters',
      availableLabel: 'Available at branch',
      unavailableLabel: 'Currently unavailable',
      priceOnConfirmation: 'Branch price confirmed in-store',
      referencePriceNote:
        'Internal review note: Displayed SAR values are delivery listing references and remain pending dine-in confirmation with management.',
      sarCurrency: 'SAR',
      ownerPreviewLabel: 'Owner Reference Pricing',
      ownerPreviewActive: 'Hide Reference Prices',
      ownerPreviewInactive: 'Show Reference Prices (Demo)',
      dishDetailsAria: 'View dish details',
      closeModal: 'Close',
      categoryLabel: 'Category',
      availabilityLabel: 'Status',
      sourceReference: 'Image reference',
    },
    gallery: {
      kicker: 'Inside the Branch',
      title: 'Muruj Al Amir Gallery',
      subtitle:
        'Authentic dining hall interiors and dishes from the Muruj Al Amir branch in Tabuk.',
      filterAll: 'All Photos',
      filterInterior: 'Interior',
      filterFood: 'Food & Drinks',
      viewExternalGallery: 'View full listing on Restaurant Guru',
      previousPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      closeLightbox: 'Close viewer',
      photoCounter: 'of',
      fallbackTitle: 'Reference photo available at source',
      viewSource: 'Open source link',
    },
    location: {
      kicker: 'Visit & Contact',
      title: 'Location & Opening Hours',
      subtitle: 'Welcoming guests daily for dine-in and takeaway in Tabuk.',
      addressLabel: 'Address',
      phoneLabel: 'Branch Telephone',
      hoursLabel: 'Opening Hours',
      servicesLabel: 'Services',
      pendingBadge: 'Pending confirmation',
      openGoogleMaps: 'Get Directions on Google Maps',
      openWaze: 'Open in Waze',
      callNow: 'Call Now',
      mapTitle: 'Al Basha Restaurant — Muruj Al Amir, Tabuk',
      mapDescription: 'Branch location on Al Bazaei Street, Tabuk 47311',
    },
    ownerChecklist: {
      toggleButton: 'Owner Review Checklist',
      title: 'Pre-Launch Confirmation Checklist',
      subtitle:
        'Private demonstration release for Muruj Al Amir. Please confirm the following with branch management before public launch:',
      items: [
        'Current dine-in prices, final menu selection, and item availability',
        'Friday opening hours (13:15 – 01:00)',
        'Official high-resolution logo and branch storefront photograph',
        'Official Instagram, Snapchat, TikTok, or Facebook URLs (if applicable)',
        'Approved video clips and official delivery ordering link',
      ],
      close: 'Close',
    },
    footer: {
      rights: 'Al Basha Restaurant — Muruj Al Amir, Tabuk.',
      branchScope: 'Initial private release dedicated to the Muruj Al Amir branch.',
      quickLinks: 'Quick Links',
      contactHeading: 'Contact & Location',
    },
    mobileBar: {
      menu: 'Menu',
      call: 'Call',
      directions: 'Directions',
    },
  },
};
