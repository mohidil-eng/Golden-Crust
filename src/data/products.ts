import { BreadProduct } from '../types';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_sourdough_table_1796395132483.jpg';

export const FREE_DELIVERY_THRESHOLD_UZS = 150000;
export const STANDARD_DELIVERY_FEE_UZS = 18000;

export const PRODUCTS: BreadProduct[] = [
  {
    id: 'classic-country-tartine',
    slug: 'classic-country-tartine',
    category: 'classic',
    name: {
      uz: 'Klassik Qishloq Tartine',
      ru: 'Классический Деревенский Тартин',
      en: 'Classic Country Tartine',
    },
    subtitle: {
      uz: 'Tosh maydalangan bug‘doy va javdar',
      ru: 'Каменный помол пшеницы и ржи',
      en: 'Stone-milled wheat & organic rye',
    },
    description: {
      uz: 'Oltin qarsildoq qobiq, asalari uyasidek havorang ichki tuzilish va yengil qaymoqsimon nordon ta’mga ega asosiy sourdough nonimiz.',
      ru: 'Наш базовый хлеб на закваске с глубокой карамельной корочкой, кружевным мякишем и мягкой сливочной кислинкой.',
      en: 'Our signature hearth boule featuring a blistered mahogany crust, custard-soft honeycomb crumb, and balanced lactic tang.',
    },
    story: {
      uz: 'Har kuni ertalabki birinchi pechda pishiriladi. Sarimsoqli brusketta, sariyog‘li nonushta va sho‘rvalar bilan ayni muddao.',
      ru: 'Выпекается в самой первой утренней партии. Идеален для хрустящих тостов, завтраков со сливочным маслом и супов.',
      en: 'Pulled from the first dawn bake. Ideal for morning buttered toast, tartines, and dinner table sharing.',
    },
    ingredients: {
      uz: ['Tosh tegirmon bug‘doy uni', 'Butun donli javdar uni (12%)', 'Tirik ona xamirturush', 'Toza buloq suvi', 'Orol dengiz tuzi'],
      ru: ['Пшеничная мука каменного помола', 'Цельнозерновая ржаная мука (12%)', 'Живая материнская закваска', 'Родниковая вода', 'Морская соль'],
      en: ['Stone-milled bread flour', 'Whole-grain dark rye (12%)', '12-year wild levain', 'Filtered spring water', 'Flaky sea salt'],
    },
    fermentationHours: 32,
    hydrationPercent: 78,
    flourOrigin: {
      uz: 'Qozog‘iston & Farg‘ona bug‘doyi',
      ru: 'Пшеница каменного помола',
      en: 'High-protein stone-ground wheat',
    },
    bakeShift: {
      uz: 'Ertalab 09:00',
      ru: 'Утро 09:00',
      en: 'Morning 09:00',
    },
    imagePath: '/src/assets/images/bread_classic_country_1796395132497.jpg',
    tag: {
      uz: 'Eng ko‘p sotilgan',
      ru: 'Хит пекарни',
      en: 'Bakery Favorite',
    },
    variants: [
      {
        key: 'whole',
        label: { uz: 'Butun non', ru: 'Целая буханка', en: 'Whole Loaf' },
        weightGrams: 850,
        priceUZS: 44000,
      },
      {
        key: 'sliced',
        label: { uz: 'Kesilgan', ru: 'В нарезке', en: 'Thick Sliced' },
        weightGrams: 850,
        priceUZS: 46000,
      },
      {
        key: 'half',
        label: { uz: 'Yarim non', ru: 'Половина', en: 'Half Loaf' },
        weightGrams: 425,
        priceUZS: 25000,
      },
    ],
  },
  {
    id: 'multigrain-seeded-rye',
    slug: 'multigrain-seeded-rye',
    category: 'seeded',
    name: {
      uz: 'Qovurilgan Urug‘li Javdar',
      ru: 'Зерновой Ржаной на Закваске',
      en: 'Toasted Multigrain Seeded Rye',
    },
    subtitle: {
      uz: 'Kunjut, zig‘ir va qovoq urug‘i',
      ru: 'Кунжут, лён и тыквенные семечки',
      en: 'Sesame, golden flax & pepitas',
    },
    description: {
      uz: 'Qovurilgan oq va qora kunjut, zig‘ir hamda qovoq urug‘lari bilan qoplangan, kletchatkaga boy to‘yimli sourdough noni.',
      ru: 'Насыщенный питательный хлеб, щедро обвалянный в обжаренном кунжуте, семенах льна и тыквы.',
      en: 'Deeply nutty, fiber-rich rye and wheat boule rolled in toasted white and black sesame, golden flax, and pumpkin seeds.',
    },
    story: {
      uz: 'Urug‘lar pishirishdan oldin 12 soat suvda ivitiladi — bu esa non ichini nam saqlab, ajoyib qovurilgan hid beradi.',
      ru: 'Семена предварительно замачиваются на 12 часов, благодаря чему мякиш остаётся сочным, а корочка хрустящей.',
      en: 'All seeds are soaked for 12 hours before folding into the dough, preserving moisture and releasing toasted aroma.',
    },
    ingredients: {
      uz: ['Javdar va bug‘doy uni', 'Qovurilgan kunjut va zig‘ir', 'Qovoq va kungaboqar urug‘i', 'Tirik xamirturush', 'Dengiz tuzi'],
      ru: ['Ржаная и пшеничная мука', 'Обжаренный кунжут и лён', 'Тыквенные и подсолнечные семечки', 'Живая закваска', 'Морская соль'],
      en: ['Dark rye & wheat flour', 'Toasted sesame & golden flax', 'Pumpkin & sunflower seeds', 'Wild sourdough starter', 'Sea salt'],
    },
    fermentationHours: 36,
    hydrationPercent: 80,
    flourOrigin: {
      uz: '40% butun donli javdar',
      ru: '40% цельнозерновая рожь',
      en: '40% whole-grain rye blend',
    },
    bakeShift: {
      uz: 'Ertalab 09:00',
      ru: 'Утро 09:00',
      en: 'Morning 09:00',
    },
    imagePath: '/src/assets/images/bread_seeded_rye_1796395132546.jpg',
    variants: [
      {
        key: 'whole',
        label: { uz: 'Butun non', ru: 'Целая буханка', en: 'Whole Loaf' },
        weightGrams: 900,
        priceUZS: 52000,
      },
      {
        key: 'sliced',
        label: { uz: 'Kesilgan', ru: 'В нарезке', en: 'Thick Sliced' },
        weightGrams: 900,
        priceUZS: 54000,
      },
      {
        key: 'half',
        label: { uz: 'Yarim non', ru: 'Половина', en: 'Half Loaf' },
        weightGrams: 450,
        priceUZS: 29000,
      },
    ],
  },
  {
    id: 'rosemary-kalamata-olive',
    slug: 'rosemary-kalamata-olive',
    category: 'specialty',
    name: {
      uz: 'Rozmarin va Kalamata Zaytun',
      ru: 'Розмарин и Оливки Каламата',
      en: 'Rosemary & Kalamata Olive',
    },
    subtitle: {
      uz: 'O‘rta yer dengizi ta’mi',
      ru: 'Средиземноморский батард',
      en: 'Aromatic Mediterranean batard',
    },
    description: {
      uz: 'Yangi rozmarin novdalari, butun Kalamata zaytunlari va sovuq siqilgan zaytun moyi bilan yo‘g‘rilgan xushbo‘y batard.',
      ru: 'Ароматный подовый батард с цельными греческими оливками Каламата, свежим розмарином и оливковым маслом.',
      en: 'Fragrant oval batard studded with whole Kalamata olives, fresh garden rosemary needles, and cold-pressed olive oil.',
    },
    story: {
      uz: 'Pishloq tarelkasi, zaytun moyi va kechki ovqat dasturxoni uchun yaratilgan.',
      ru: 'Создан для сырной тарелки, дипов из оливкового масла и тёплого семейного ужина.',
      en: 'Crafted to pair effortlessly with aged cheeses, olive oil dipping bowls, and Mediterranean spreads.',
    },
    ingredients: {
      uz: ['Yuqori oqsilli bug‘doy uni', 'Kalamata zaytunlari', 'Yangi rozmarin', 'Extra Virgin zaytun moyi', 'Dengiz tuzi'],
      ru: ['Пшеничная мука', 'Оливки Каламата', 'Свежий розмарин', 'Оливковое масло Extra Virgin', 'Морская соль'],
      en: ['High-protein wheat flour', 'Pitted Kalamata olives', 'Fresh rosemary', 'Extra virgin olive oil', 'Sea salt'],
    },
    fermentationHours: 28,
    hydrationPercent: 76,
    flourOrigin: {
      uz: '100% oq hunarmand uni',
      ru: '100% ремесленная пшеница',
      en: '100% artisan white wheat',
    },
    bakeShift: {
      uz: 'Tushlik 13:00',
      ru: 'День 13:00',
      en: 'Midday 13:00',
    },
    imagePath: '/src/assets/images/bread_rosemary_olive_1796395132934.jpg',
    variants: [
      {
        key: 'whole',
        label: { uz: 'Butun non', ru: 'Целая буханка', en: 'Whole Loaf' },
        weightGrams: 750,
        priceUZS: 56000,
      },
      {
        key: 'sliced',
        label: { uz: 'Kesilgan', ru: 'В нарезке', en: 'Thick Sliced' },
        weightGrams: 750,
        priceUZS: 58000,
      },
      {
        key: 'half',
        label: { uz: 'Yarim non', ru: 'Половина', en: 'Half Loaf' },
        weightGrams: 375,
        priceUZS: 31000,
      },
    ],
  },
  {
    id: 'roasted-walnut-fig',
    slug: 'roasted-walnut-fig',
    category: 'specialty',
    name: {
      uz: 'Qovurilgan Yong‘oq va Anjir',
      ru: 'Жареный Грецкий Орех и Инжир',
      en: 'Roasted Walnut & Dried Fig',
    },
    subtitle: {
      uz: 'Tabiiy shirinlik va qarsildoq yong‘oq',
      ru: 'Карамельный инжир и грецкий орех',
      en: 'Toasted walnuts & sweet black figs',
    },
    description: {
      uz: 'Shakar qo‘shilmagan — faqat quritilgan qora anjirning tabiiy shirinligi va pechda qovurilgan mahalliy yong‘oq bo‘laklari.',
      ru: 'Без добавленного сахара — естественная сладость вяленого инжира в сочетании с хрустящим грецким орехом.',
      en: 'Zero refined sugar—only sweet sun-dried black figs and hearth-toasted local walnuts folded through an open-grain loaf.',
    },
    story: {
      uz: 'Ertalabki qahva, yumshoq rikotta pishlog‘i va asal bilan ajoyib uyg‘unlik hosil qiladi.',
      ru: 'Восхитительно сочетается с утренним кофе, сливочной рикоттой, бри и мёдом.',
      en: 'An elevated breakfast loaf made for espresso mornings, soft brie, ricotta, and a drizzle of wildflower honey.',
    },
    ingredients: {
      uz: ['Bug‘doy va to‘liq javdar uni', 'Mahalliy yong‘oq mag‘zi', 'Quritilgan qora anjir', 'Tirik xamirturush', 'Dengiz tuzi'],
      ru: ['Пшеничная и ржаная мука', 'Грецкий орех', 'Сушёный чёрный инжир', 'Живая закваска', 'Морская соль'],
      en: ['Wheat & dark rye flour', 'Roasted local walnuts', 'Sun-dried black figs', 'Wild levain', 'Sea salt'],
    },
    fermentationHours: 30,
    hydrationPercent: 77,
    flourOrigin: {
      uz: 'Bug‘doy & 20% javdar',
      ru: 'Пшеница и 20% ржи',
      en: 'Wheat & 20% whole rye',
    },
    bakeShift: {
      uz: 'Tushlik 13:00',
      ru: 'День 13:00',
      en: 'Midday 13:00',
    },
    imagePath: '/src/assets/images/bread_walnut_fig_1796395132710.jpg',
    tag: {
      uz: 'Cheklangan partiya',
      ru: 'Малая партия',
      en: 'Limited Batch',
    },
    variants: [
      {
        key: 'whole',
        label: { uz: 'Butun non', ru: 'Целая буханка', en: 'Whole Loaf' },
        weightGrams: 800,
        priceUZS: 62000,
      },
      {
        key: 'sliced',
        label: { uz: 'Kesilgan', ru: 'В нарезке', en: 'Thick Sliced' },
        weightGrams: 800,
        priceUZS: 64000,
      },
      {
        key: 'half',
        label: { uz: 'Yarim non', ru: 'Половина', en: 'Half Loaf' },
        weightGrams: 400,
        priceUZS: 34000,
      },
    ],
  },
  {
    id: 'bakers-tasting-box',
    slug: 'bakers-tasting-box',
    category: 'bundles',
    name: {
      uz: 'Novvoy Tanlovi To‘plami',
      ru: 'Дегустационный Набор Пекаря',
      en: "Baker's Tasting Box",
    },
    subtitle: {
      uz: '2 ta non, ko‘pirtirilgan sariyog‘ va zig‘ir mato',
      ru: '2 буханки, взбитое масло и льняной мешочек',
      en: '2 signature loaves, sea-salt butter & linen',
    },
    description: {
      uz: 'Oilaviy nonushta yoki sovg‘a uchun maxsus qadoq: Klassik Tartine, Donli Javdar, dengiz tuzli uy sariyog‘i va qayta ishlatiladigan zig‘ir xalta.',
      ru: 'Подарочная коробка для семейного стола: Классический Тартин, Зерновой ржаной, баночка взбитого масла и льняная салфетка.',
      en: 'Our curated hospitality box combining a Classic Country Tartine, Seeded Rye loaf, whipped sea-salt cultured butter crock, and breathable linen wrap.',
    },
    story: {
      uz: 'Nonni uzoqroq yangi saqlash uchun tabiiy zig‘ir mato bilan birga taqdim etiladi.',
      ru: 'Упаковано в дышащий лён, который идеально сохраняет хруст корочки дома.',
      en: 'Wrapped in breathable flax linen designed to keep your sourdough crust crisp on the counter for days.',
    },
    ingredients: {
      uz: ['1x Klassik Qishloq Tartine', '1x Qovurilgan Urug‘li Javdar', 'Dengiz tuzli ko‘pirtirilgan sariyog‘ (180g)', 'Tabiiy zig‘ir non xaltasi'],
      ru: ['1x Классический Тартин', '1x Зерновой Ржаной', 'Взбитое сливочное масло с солью (180г)', 'Льняной мешочек для хранения'],
      en: ['1x Classic Country Tartine', '1x Multigrain Seeded Rye', 'Whipped sea-salt butter (180g)', 'Reusable linen bread wrap'],
    },
    fermentationHours: 34,
    hydrationPercent: 79,
    flourOrigin: {
      uz: 'Tosh tegirmon aralashmasi',
      ru: 'Смесь каменного помола',
      en: 'Stone-milled house blend',
    },
    bakeShift: {
      uz: 'Kechki 17:30',
      ru: 'Вечер 17:30',
      en: 'Evening 17:30',
    },
    imagePath: '/src/assets/images/bread_tasting_bundle_1796395132989.jpg',
    variants: [
      {
        key: 'whole',
        label: { uz: 'Standart quti', ru: 'Стандартный бокс', en: 'Standard Box' },
        weightGrams: 1930,
        priceUZS: 118000,
      },
      {
        key: 'sliced',
        label: { uz: 'Kesilgan nonlar bilan', ru: 'С нарезкой хлеба', en: 'Pre-Sliced Loaves' },
        weightGrams: 1930,
        priceUZS: 122000,
      },
    ],
  },
];
