import { Translation, CategoryItem } from './types';

export const COLORS = {
  primary: '#1DBF73',
  secondary: '#00A8E8',
  dark: '#323232',
};

export const CATEGORIES_DATA: CategoryItem[] = [
  {
    id: '1',
    name: 'Paints',
    nameAr: 'دهانات',
    slug: 'paints',
    description: 'Discover our diverse collection of high-quality paints for interior and exterior walls. We offer all colors and types from the best brands.',
    descriptionAr: 'اكتشف مجموعتنا المتنوعة من الدهانات عالية الجودة للجدران الداخلية والخارجية. نوفر جميع الألوان والأنواع من أفضل العلامات التجارية.',
    shortDesc: 'Wide selection of paints and colors',
    shortDescAr: 'تشكيلة واسعة من الدهانات والألوان',
    icon: 'Paintbrush',
    heroImage: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1200&h=400&fit=crop',
    color: '#E74C3C',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    id: '2',
    name: 'Cars',
    nameAr: 'سيارات',
    slug: 'cars',
    description: 'We offer a variety of cars and automotive services. Browse our options and get the best deals.',
    descriptionAr: 'نقدم مجموعة متنوعة من السيارات والخدمات المتعلقة بالسيارات. تصفح خياراتنا واحصل على أفضل العروض.',
    shortDesc: 'Cars and automotive services',
    shortDescAr: 'سيارات وخدمات متعلقة بالسيارات',
    icon: 'Car',
    heroImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&h=400&fit=crop',
    color: '#3498DB',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    id: '3',
    name: 'Bedding',
    nameAr: 'مفروشات',
    slug: 'bedding',
    description: 'Shop our premium collection of home bedding, including sheets, blankets, and pillows made from the finest materials.',
    descriptionAr: 'تسوق مجموعتنا الراقية من المفروشات المنزلية، بما في ذلك الشراشف والبطانيات والوسائد من أجود الخامات.',
    shortDesc: 'Luxurious and comfortable home bedding',
    shortDescAr: 'مفروشات منزلية فاخرة ومريحة',
    icon: 'Bed',
    heroImage: 'https://images.unsplash.com/photo-1615800098779-1be32e60cca3?w=1200&h=400&fit=crop',
    color: '#9B59B6',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    id: '4',
    name: 'Restaurants',
    nameAr: 'مطاعم',
    slug: 'restaurants',
    description: 'Explore the best restaurants in the area. Browse menus, ratings, and book your table now.',
    descriptionAr: 'استكشف أفضل المطاعم في المنطقة. تصفح القوائم والتقييمات واحجز طاولتك الآن.',
    shortDesc: 'Best restaurants with distinctive menus',
    shortDescAr: 'أفضل المطاعم والقوائم المميزة',
    icon: 'UtensilsCrossed',
    heroImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop',
    color: '#F39C12',
    gradient: 'from-orange-500 to-yellow-500',
  },
  {
    id: '5',
    name: 'Clothes',
    nameAr: 'ملابس',
    slug: 'clothes',
    description: 'Discover the latest fashion trends. Wide selection of clothes for men, women, and kids at the best prices.',
    descriptionAr: 'اكتشف أحدث صيحات الموضة. تشكيلة واسعة من الملابس للرجال والنساء والأطفال بأفضل الأسعار.',
    shortDesc: 'Trendy fashion for all ages',
    shortDescAr: 'أزياء عصرية لجميع الأعمار',
    icon: 'Shirt',
    heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop',
    color: '#1ABC9C',
    gradient: 'from-teal-500 to-green-500',
  },
  {
    id: '6',
    name: 'Shoes',
    nameAr: 'أحذية',
    slug: 'shoes',
    description: 'Shop from our diverse collection of shoes. Sports, formal, and casual shoes in all sizes and types.',
    descriptionAr: 'تسوق من مجموعتنا المتنوعة من الأحذية. أحذية رياضية، رسمية وكاجوال بجميع المقاسات والأنواع.',
    shortDesc: 'Comfortable and stylish shoes for every occasion',
    shortDescAr: 'أحذية مريحة وأنيقة لكل مناسبة',
    icon: 'Footprints',
    heroImage: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=1200&h=400&fit=crop',
    color: '#34495E',
    gradient: 'from-gray-600 to-gray-800',
  },
];

export const CONTACT_INFO = {
  phone: '01144003490',
  email: 'mustafaradyialy@gmail.com',
  address: 'Al-Arbaeen Street - Gesr El Suez',
  addressEn: 'Al-Arbaeen St - Gesr El Suez',
  upworkUrl: 'https://www.upwork.com/', // Placeholder as requested
  social: {
    facebook: 'https://www.facebook.com/esteemmedia88',
    instagram: 'https://www.instagram.com/mustafarady.official?igsh=MWxmejE1aXd5dWxkdg==',
    tiktok: '#',
  }
};

export const TRANSLATIONS: Record<'en' | 'ar', Translation> = {
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'الخدمات',
      contact: 'تواصل معنا',
      categories: 'الفئات',
      cta: 'ابدأ الآن',
    },
    hero: {
      title: 'مرحبًا بك في شركة Esteem Media لخدمات السوشيال ميديا والإعلانات الممولة',
      subtitle: 'نساعدك في تطوير حضورك الرقمي وزيادة مبيعاتك من خلال إدارة احترافية لحسابات التواصل الاجتماعي، وإنشاء حملات إعلانية مدروسة تحقق أفضل النتائج بأقل تكلفة.',
      cta: 'اطلب استشارتك الآن مجانًا',
      tagline: 'نحول أهدافك إلى نتائج',
    },
    whyUs: {
      title: 'لماذا نحن؟',
      items: [
        'دقة وإتقان في كل تفاصيل العمل',
        'تواصل ودعم فني 24 ساعة',
        'أسعار تنافسية هي الأفضل في السوق',
        'فريق محترف في التسويق وإدارة الحملات',
      ],
    },
    about: {
      title: 'من نحن',
      description: 'نحن شركة متخصصة في إدارة السوشيال ميديا والإعلانات الممولة، نعمل بخبرة كبيرة في صناعة المحتوى، والتحليل، وتحقيق أفضل عائد من الإعلانات. نعتمد على استراتيجيات مبنية على دراسة السوق والجمهور، لنقدم نتائج ملموسة تساعد العلامات التجارية على النمو والانتشار.',
      vision: { title: 'الرؤية', text: 'أن نكون الشريك التسويقي الأول والمفضل لأصحاب العلامات التجارية في الوطن العربي.' },
      mission: { title: 'الرسالة', text: 'تقديم خدمات تسويقية عالية الجودة بأسعار مناسبة تعتمد على الإبداع والدقة.' },
      values: { title: 'القيم', text: 'الالتزام – الإبداع – الشفافية – الجودة' },
    },
    services: {
      title: 'خدماتنا',
      subtitle: 'حلول متكاملة لنمو أعمالك',
      items: [
        {
          title: 'إدارة حسابات السوشيال ميديا',
          features: ['وضع استراتيجية محتوى', 'تصميم بوستات جذابة', 'كتابة محتوى احترافي', 'الرد على العملاء', 'تطوير الهوية البصرية']
        },
        {
          title: 'إدارة الحملات الإعلانية (Media Buying)',
          features: ['إعداد حملات فيسبوك وإنستغرام وتيك توك', 'استهداف الجمهور المناسب', 'تحليل النتائج يوميًا', 'تحسين الأداء وتقليل التكلفة']
        },
        {
          title: 'تصميمات احترافية',
          features: ['تصميم بوستات وإعلانات', 'تصميم لوجو وهوية بصرية', 'مونتاج فيديوهات قصيرة (Reels / TikTok)']
        },
        {
          title: 'تقارير وتحليلات',
          features: ['تقارير شهرية', 'تحليل أداء المحتوى والحملات', 'توصيات للتحسين']
        }
      ]
    },
    contact: {
      title: 'تواصل معنا',
      subtitle: 'يسعدنا تواصلك معنا — فريق الدعم متاح 24 ساعة.',
      form: {
        name: 'الاسم',
        email: 'البريد الإلكتروني',
        phone: 'رقم الهاتف',
        message: 'الرسالة',
        submit: 'إرسال الرسالة',
      },
      info: {
        phone: 'رقم الهاتف',
        email: 'البريد الإلكتروني',
        address: 'العنوان',
        whatsapp: 'واتساب',
      }
    },
    footer: {
      rights: 'جميع الحقوق محفوظة © 2024 Esteem Media',
    },
    categories: {
      title: 'فئاتنا',
      subtitle: 'استكشف مجموعة واسعة من المنتجات والخدمات',
      viewAll: 'عرض جميع الفئات',
      explore: 'استكشف',
      backToCategories: 'العودة إلى الفئات',
      filterBy: 'تصفية حسب',
      sortBy: 'ترتيب حسب',
      allItems: 'جميع العناصر',
      contactTitle: 'تواصل معنا بخصوص',
      selectCategory: 'اختر الفئة',
      paints: {
        name: 'دهانات',
        shortDesc: 'تشكيلة واسعة من الدهانات والألوان',
        description: 'اكتشف مجموعتنا المتنوعة من الدهانات عالية الجودة للجدران الداخلية والخارجية. نوفر جميع الألوان والأنواع من أفضل العلامات التجارية.',
        filterColor: 'حسب اللون',
        filterType: 'حسب النوع',
        filterBrand: 'حسب العلامة التجارية',
      },
      cars: {
        name: 'سيارات',
        shortDesc: 'سيارات وخدمات متعلقة بالسيارات',
        description: 'نقدم مجموعة متنوعة من السيارات والخدمات المتعلقة بالسيارات. تصفح خياراتنا واحصل على أفضل العروض.',
        filterType: 'حسب النوع',
        filterBrand: 'حسب العلامة التجارية',
        specifications: 'المواصفات',
      },
      bedding: {
        name: 'مفروشات',
        shortDesc: 'مفروشات منزلية فاخرة ومريحة',
        description: 'تسوق مجموعتنا الراقية من المفروشات المنزلية، بما في ذلك الشراشف والبطانيات والوسائد من أجود الخامات.',
        filterType: 'حسب النوع',
        filterSize: 'حسب الحجم',
        filterMaterial: 'حسب الخامة',
      },
      restaurants: {
        name: 'مطاعم',
        shortDesc: 'أفضل المطاعم والقوائم المميزة',
        description: 'استكشف أفضل المطاعم في المنطقة. تصفح القوائم والتقييمات واحجز طاولتك الآن.',
        filterCuisine: 'نوع المطبخ',
        filterLocation: 'الموقع',
        menu: 'القائمة',
        rating: 'التقييم',
      },
      clothes: {
        name: 'ملابس',
        shortDesc: 'أزياء عصرية لجميع الأعمار',
        description: 'اكتشف أحدث صيحات الموضة. تشكيلة واسعة من الملابس للرجال والنساء والأطفال بأفضل الأسعار.',
        filterGender: 'حسب الجنس',
        filterType: 'حسب النوع',
        filterSize: 'حسب المقاس',
      },
      shoes: {
        name: 'أحذية',
        shortDesc: 'أحذية مريحة وأنيقة لكل مناسبة',
        description: 'تسوق من مجموعتنا المتنوعة من الأحذية. أحذية رياضية، رسمية وكاجوال بجميع المقاسات والأنواع.',
        filterType: 'حسب النوع',
        filterSize: 'حسب المقاس',
        filterBrand: 'حسب العلامة التجارية',
      },
    }
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      contact: 'Contact',
      categories: 'Categories',
      cta: 'Start Now',
    },
    hero: {
      title: 'Welcome to Esteem Media – Social Media & Paid Ads Experts',
      subtitle: 'We help you grow your digital presence and increase your sales through professional social media management and optimized ad campaigns.',
      cta: 'Get Your Free Consultation',
      tagline: 'Turn Goals Into Results',
    },
    whyUs: {
      title: 'Why Choose Us?',
      items: [
        'High accuracy and attention to detail',
        '24/7 Support',
        'Competitive pricing',
        'Professional marketing team',
      ],
    },
    about: {
      title: 'About Us',
      description: 'We are a specialized digital marketing company focused on social media management and paid advertising. We rely on strategic planning, audience analysis, and creative content to deliver measurable growth and strong brand presence.',
      vision: { title: 'Vision', text: 'To be the leading marketing partner in the Arab world.' },
      mission: { title: 'Mission', text: 'Deliver high-quality marketing services at fair prices with creativity and precision.' },
      values: { title: 'Values', text: 'Commitment – Creativity – Transparency – Quality' },
    },
    services: {
      title: 'Our Services',
      subtitle: 'Comprehensive solutions for your business growth',
      items: [
        {
          title: 'Social Media Management',
          features: ['Content strategy development', 'Attractive post design', 'Professional copywriting', 'Community management', 'Visual identity development']
        },
        {
          title: 'Media Buying (Ads Management)',
          features: ['Facebook, Instagram & TikTok campaigns', 'Target audience optimization', 'Daily result analysis', 'Performance optimization & Cost reduction']
        },
        {
          title: 'Professional Design',
          features: ['Social media posts & ads', 'Logo & brand identity design', 'Short video editing (Reels / TikTok)']
        },
        {
          title: 'Reports & Analytics',
          features: ['Monthly reports', 'Content & campaign performance analysis', 'Recommendations for improvement']
        }
      ]
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'We’d love to hear from you — Support team available 24/7.',
      form: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone Number',
        message: 'Message',
        submit: 'Send Message',
      },
      info: {
        phone: 'Phone',
        email: 'Email',
        address: 'Address',
        whatsapp: 'WhatsApp',
      }
    },
    footer: {
      rights: 'All rights reserved © 2024 Esteem Media',
    },
    categories: {
      title: 'Our Categories',
      subtitle: 'Explore a wide range of products and services',
      viewAll: 'View All Categories',
      explore: 'Explore',
      backToCategories: 'Back to Categories',
      filterBy: 'Filter By',
      sortBy: 'Sort By',
      allItems: 'All Items',
      contactTitle: 'Contact Us About',
      selectCategory: 'Select Category',
      paints: {
        name: 'Paints',
        shortDesc: 'Wide selection of paints and colors',
        description: 'Discover our diverse collection of high-quality paints for interior and exterior walls. We offer all colors and types from the best brands.',
        filterColor: 'By Color',
        filterType: 'By Type',
        filterBrand: 'By Brand',
      },
      cars: {
        name: 'Cars',
        shortDesc: 'Cars and automotive services',
        description: 'We offer a variety of cars and automotive services. Browse our options and get the best deals.',
        filterType: 'By Type',
        filterBrand: 'By Brand',
        specifications: 'Specifications',
      },
      bedding: {
        name: 'Bedding',
        shortDesc: 'Luxurious and comfortable home bedding',
        description: 'Shop our premium collection of home bedding, including sheets, blankets, and pillows made from the finest materials.',
        filterType: 'By Type',
        filterSize: 'By Size',
        filterMaterial: 'By Material',
      },
      restaurants: {
        name: 'Restaurants',
        shortDesc: 'Best restaurants with distinctive menus',
        description: 'Explore the best restaurants in the area. Browse menus, ratings, and book your table now.',
        filterCuisine: 'Cuisine Type',
        filterLocation: 'Location',
        menu: 'Menu',
        rating: 'Rating',
      },
      clothes: {
        name: 'Clothes',
        shortDesc: 'Trendy fashion for all ages',
        description: 'Discover the latest fashion trends. Wide selection of clothes for men, women, and kids at the best prices.',
        filterGender: 'By Gender',
        filterType: 'By Type',
        filterSize: 'By Size',
      },
      shoes: {
        name: 'Shoes',
        shortDesc: 'Comfortable and stylish shoes for every occasion',
        description: 'Shop from our diverse collection of shoes. Sports, formal, and casual shoes in all sizes and types.',
        filterType: 'By Type',
        filterSize: 'By Size',
        filterBrand: 'By Brand',
      },
    }
  }
};