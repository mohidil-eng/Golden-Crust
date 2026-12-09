import { BakeWindowKey, BreadCategory, Language } from '../types';

export function formatUZS(amount: number, lang: Language): string {
  const formatted = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  if (lang === 'ru') return `${formatted} сум`;
  if (lang === 'en') return `${formatted} UZS`;
  return `${formatted} so'm`;
}

export const LANGUAGE_LABELS: Record<Language, string> = {
  uz: "O'zbek",
  ru: 'Русский',
  en: 'English',
};

interface TranslationBundle {
  nav: {
    catalog: string;
    craft: string;
    orders: string;
    contact: string;
    bag: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    statFermentLabel: string;
    statFermentValue: string;
    statFlourLabel: string;
    statFlourValue: string;
    statBakeLabel: string;
    statBakeValue: string;
    statYeastLabel: string;
    statYeastValue: string;
  };
  catalog: {
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    categories: Record<BreadCategory, string>;
    hoursShort: string;
    hydrationShort: string;
    addToCart: string;
    addedFeedback: string;
    viewDetails: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
  };
  pdp: {
    close: string;
    selectFormat: string;
    fermentation: string;
    hydration: string;
    flour: string;
    bakeTime: string;
    ingredientsTitle: string;
    quantity: string;
    addToBag: string;
    hoursUnit: string;
  };
  craft: {
    heading: string;
    subheading: string;
    steps: Array<{
      index: string;
      title: string;
      body: string;
    }>;
    scheduleHeading: string;
    scheduleDesc: string;
    windows: Record<
      BakeWindowKey,
      {
        title: string;
        time: string;
        batches: string;
      }
    >;
  };
  cart: {
    title: string;
    emptyTitle: string;
    emptyDesc: string;
    browseAction: string;
    freeDeliveryUnlocked: string;
    freeDeliveryRemaining: string;
    subtotal: string;
    deliveryLabel: string;
    freeLabel: string;
    total: string;
    proceedCheckout: string;
    remove: string;
  };
  checkout: {
    title: string;
    backToCart: string;
    customerName: string;
    customerNamePlaceholder: string;
    customerPhone: string;
    customerPhonePlaceholder: string;
    fulfillmentLabel: string;
    deliveryOption: string;
    pickupOption: string;
    pickupAddressNote: string;
    deliveryAddress: string;
    deliveryAddressPlaceholder: string;
    bakeWindowLabel: string;
    paymentLabel: string;
    cashOption: string;
    cardOption: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitOrder: string;
    errors: {
      nameRequired: string;
      phoneInvalid: string;
      addressRequired: string;
    };
  };
  orders: {
    title: string;
    confirmedBanner: string;
    confirmedDesc: string;
    orderNumberLabel: string;
    emptyTitle: string;
    emptyDesc: string;
    fulfillmentDelivery: string;
    fulfillmentPickup: string;
    paymentCash: string;
    paymentCard: string;
    continueShopping: string;
  };
  footer: {
    tagline: string;
    addressTitle: string;
    addressValue: string;
    hoursTitle: string;
    hoursValue: string;
    contactTitle: string;
    phoneValue: string;
    emailValue: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  uz: {
    nav: {
      catalog: 'Katalog',
      craft: 'Pishirish',
      orders: 'Buyurtmalar',
      contact: 'Aloqa',
      bag: 'Savatcha',
    },
    hero: {
      eyebrow: 'Farg‘ona · Tosh pechda pishirilgan tabiiy sourdough',
      headline: 'Oltin qobiqli, tirik xamirturushli nonlar',
      lead: 'Har bir Golden Crust noni 12 yillik tabiiy xamirturushda 28–36 soat davomida sovuq fermentatsiya qilinadi va har tong tosh pechda qarsildoq qobiq hosil qilib pishiriladi.',
      ctaPrimary: 'Nonlarni tanlash',
      ctaSecondary: 'Pishirish jadvali',
      statFermentLabel: 'Fermentatsiya',
      statFermentValue: '28–36 soat',
      statFlourLabel: 'Tegirmon uni',
      statFlourValue: 'Tosh maydalangan',
      statBakeLabel: 'Har kuni pechdan',
      statBakeValue: '3 ta smena',
      statYeastLabel: 'Sanoat xamirturushi',
      statYeastValue: '0% qo‘shimchasiz',
    },
    catalog: {
      heading: 'Bugungi pech assortimenti',
      subheading: 'Har bir non cheklangan partiyada pishiriladi. Kerakli hajm va kesish turini tanlang.',
      searchPlaceholder: 'Non nomi yoki tarkib bo‘yicha qidirish...',
      categories: {
        all: 'Barchasi',
        classic: 'Klassik',
        seeded: 'Donli va urug‘li',
        specialty: 'Maxsus ta’mlar',
        bundles: 'To‘plamlar',
      },
      hoursShort: 'soat',
      hydrationShort: 'namlik',
      addToCart: 'Savatga',
      addedFeedback: 'Qo‘shildi',
      viewDetails: 'Tarkibi',
      emptyTitle: 'Mos non topilmadi',
      emptyDesc: 'Qidiruv so‘zini o‘zgartiring yoki barcha toifalarni ko‘ring.',
      resetFilters: 'Filtrlarni tozalash',
    },
    pdp: {
      close: 'Yopish',
      selectFormat: 'Vazn va kesish turini tanlang',
      fermentation: 'Fermentatsiya',
      hydration: 'Gidratsiya (namlik)',
      flour: 'Un turi',
      bakeTime: 'Pishirish smenasi',
      ingredientsTitle: 'Tarkibiy masalliqlar',
      quantity: 'Miqdor',
      addToBag: 'Savatga qo‘shish',
      hoursUnit: 'soat',
    },
    craft: {
      heading: 'Golden Crust hunarmandchiligi',
      subheading: 'Shoshilmasdan pishirilgan non hazm bo‘lishi yengil, ta’mi chuqur va bir necha kun yumshoq saqlanadi.',
      steps: [
        {
          index: '01.',
          title: 'Tirik xamirturush va suv',
          body: 'Biz sanoat xamirturushidan foydalanmaymiz. Faqat toza un, buloq suvi va 2014-yildan beri parvarishlanayotgan ona xamirturush.',
        },
        {
          index: '02.',
          title: '36 soatlik sovuq yetilish',
          body: 'Xamir +4°C haroratda sekin yetiladi. Bu jarayon tabiiy kislotalilikni muvozanatlaydi va nonning ichki g‘ovaklarini ochadi.',
        },
        {
          index: '03.',
          title: 'Bug‘li tosh pech',
          body: '250°C qizigan tosh taglikda bug‘ bilan pishirish natijasida non yupqa, karamellashgan va qarsildoq oltin qobiq oladi.',
        },
      ],
      scheduleHeading: 'Kunlik pishirish va yetkazish oynalari',
      scheduleDesc: 'Issiq noningizni qaysi vaqtda qabul qilishni checkout bosqichida tanlashingiz mumkin.',
      windows: {
        morning: {
          title: 'Ertalabki partiya',
          time: '09:00 – 11:30',
          batches: 'Klassik Tartine, Donli Javdar',
        },
        midday: {
          title: 'Tushki partiya',
          time: '13:00 – 15:30',
          batches: 'Rozmarin-Zaytun, Yong‘oq va Anjir',
        },
        evening: {
          title: 'Kechki partiya',
          time: '17:30 – 19:30',
          batches: 'Kechki dasturxon va To‘plamlar',
        },
      },
    },
    cart: {
      title: 'Sizning savatchangiz',
      emptyTitle: 'Savatcha hozircha bo‘sh',
      emptyDesc: 'Bugungi issiq sourdough nonlardan tanlab savatchaga qo‘shing.',
      browseAction: 'Katalogga o‘tish',
      freeDeliveryUnlocked: 'Bepul yetkazib berish faollashtirildi',
      freeDeliveryRemaining: 'Bepul yetkazish uchun yana {amount} qo‘shing',
      subtotal: 'Mahsulotlar summasi',
      deliveryLabel: 'Yetkazib berish',
      freeLabel: 'Bepul',
      total: 'Jami to‘lov',
      proceedCheckout: 'Buyurtmani rasmiylashtirish',
      remove: 'O‘chirish',
    },
    checkout: {
      title: 'Buyurtmani rasmiylashtirish',
      backToCart: 'Savatchaga qaytish',
      customerName: 'Ismingiz',
      customerNamePlaceholder: 'Masalan, Aziza Karimova',
      customerPhone: 'Telefon raqamingiz',
      customerPhonePlaceholder: '+998 90 123 45 67',
      fulfillmentLabel: 'Qabul qilish usuli',
      deliveryOption: 'Kuryer orqali yetkazish',
      pickupOption: 'Novvoyxonadan olib ketish',
      pickupAddressNote: 'Olib ketish manzili: Farg‘ona shahri, Mustaqillik ko‘chasi (bepul).',
      deliveryAddress: 'Yetkazib berish manzili',
      deliveryAddressPlaceholder: 'Tuman, ko‘cha, uy va xonadon raqami',
      bakeWindowLabel: 'Pishirish va yetkazish vaqti',
      paymentLabel: 'To‘lov usuli',
      cashOption: 'Qabul qilishda naqd pul',
      cardOption: 'Kuryerda karta / Click / Payme',
      notesLabel: 'Novvoyga izoh (ixtiyoriy)',
      notesPlaceholder: 'Masalan, domofon kodi yoki nonni qalinroq kesish...',
      submitOrder: 'Buyurtmani tasdiqlash',
      errors: {
        nameRequired: 'Iltimos, ismingizni kiriting.',
        phoneInvalid: 'To‘g‘ri telefon raqamini kiriting (kamida 9 ta raqam).',
        addressRequired: 'Yetkazib berish uchun manzilni kiriting.',
      },
    },
    orders: {
      title: 'Buyurtmalar tarixi',
      confirmedBanner: 'Buyurtma qabul qilindi',
      confirmedDesc: 'Novvoylarimiz buyurtmangizni tanlangan pishirish smenasiga kiritdi.',
      orderNumberLabel: 'Buyurtma raqami',
      emptyTitle: 'Hali buyurtmalar mavjud emas',
      emptyDesc: 'Birinchi sourdough buyurtmangizni rasmiylashtirganingizdan so‘ng bu yerda chek saqlanadi.',
      fulfillmentDelivery: 'Kuryer yetkazib berishi',
      fulfillmentPickup: 'Novvoyxonadan olib ketish',
      paymentCash: 'Naqd to‘lov',
      paymentCard: 'Karta / Terminal',
      continueShopping: 'Xaridni davom ettirish',
    },
    footer: {
      tagline: 'Har tong tosh pechda pishiriladigan tabiiy xamirturushli nonlar.',
      addressTitle: 'Novvoyxona manzili',
      addressValue: 'Farg‘ona shahri, Mustaqillik ko‘chasi',
      hoursTitle: 'Ish vaqti',
      hoursValue: 'Har kuni 08:00 – 20:30',
      contactTitle: 'Aloqa',
      phoneValue: '+998 (73) 200-44-12',
      emailValue: 'hello@goldencrust.uz',
      copyright: '© 2026 Golden Crust Artisan Bakery. Barcha huquqlar himoyalangan.',
    },
  },
  ru: {
    nav: {
      catalog: 'Каталог',
      craft: 'Выпечка',
      orders: 'Заказы',
      contact: 'Контакты',
      bag: 'Корзина',
    },
    hero: {
      eyebrow: 'Фергана · Подовый хлеб на живой закваске',
      headline: 'Ремесленный хлеб с золотистой корочкой',
      lead: 'Каждая буханка Golden Crust проходит 28–36 часов холодной ферментации на 12-летней закваске и выпекается на раскалённом каменном поду до хрустящей карамельной корки.',
      ctaPrimary: 'Выбрать хлеб',
      ctaSecondary: 'График выпечки',
      statFermentLabel: 'Ферментация',
      statFermentValue: '28–36 часов',
      statFlourLabel: 'Помол муки',
      statFlourValue: 'Каменные жернова',
      statBakeLabel: 'Свежие партии',
      statBakeValue: '3 смены в день',
      statYeastLabel: 'Промышленные дрожжи',
      statYeastValue: '0% добавок',
    },
    catalog: {
      heading: 'Сегодня в пекарне',
      subheading: 'Выпекаем ограниченными партиями. Выберите вес и удобный формат нарезки.',
      searchPlaceholder: 'Поиск по названию или составу...',
      categories: {
        all: 'Все',
        classic: 'Классика',
        seeded: 'Зерновые',
        specialty: 'С добавками',
        bundles: 'Наборы',
      },
      hoursShort: 'ч',
      hydrationShort: 'влажность',
      addToCart: 'В корзину',
      addedFeedback: 'Добавлено',
      viewDetails: 'Подробнее',
      emptyTitle: 'Ничего не найдено',
      emptyDesc: 'Попробуйте изменить запрос или сбросить фильтр категорий.',
      resetFilters: 'Сбросить фильтры',
    },
    pdp: {
      close: 'Закрыть',
      selectFormat: 'Выберите вес и формат',
      fermentation: 'Ферментация',
      hydration: 'Гидратация',
      flour: 'Мука',
      bakeTime: 'Время выпечки',
      ingredientsTitle: 'Состав',
      quantity: 'Количество',
      addToBag: 'Добавить в корзину',
      hoursUnit: 'часов',
    },
    craft: {
      heading: 'Ремесло Golden Crust',
      subheading: 'Долгая естественная ферментация делает хлеб лёгким для усвоения, ароматным и свежим на несколько дней.',
      steps: [
        {
          index: '01.',
          title: 'Живая закваска и вода',
          body: 'Никаких коммерческих дрожжей и улучшителей. Только цельнозерновая мука, очищенная вода и материнская закваска с 2014 года.',
        },
        {
          index: '02.',
          title: '36 часов холодного созревания',
          body: 'Тесто отдыхает при +4°C, раскрывая глубокий ореховый аромат, сбалансированную кислинку и кружевной мякиш.',
        },
        {
          index: '03.',
          title: 'Каменный под с паром',
          body: 'Выпечка при 250°C на каменной плите с подачей пара даёт тонкую, звонкую и карамелизированную золотую корочку.',
        },
      ],
      scheduleHeading: 'Расписание выпечки и доставки',
      scheduleDesc: 'Выберите удобную партию на этапе оформления заказа, чтобы получить хлеб максимально свежим.',
      windows: {
        morning: {
          title: 'Утренняя партия',
          time: '09:00 – 11:30',
          batches: 'Классический Тартин, Зерновой ржаной',
        },
        midday: {
          title: 'Дневная партия',
          time: '13:00 – 15:30',
          batches: 'Розмарин-Оливки, Орех и Инжир',
        },
        evening: {
          title: 'Вечерняя партия',
          time: '17:30 – 19:30',
          batches: 'Хлеб к ужину и Дегустационные наборы',
        },
      },
    },
    cart: {
      title: 'Ваша корзина',
      emptyTitle: 'Корзина пока пуста',
      emptyDesc: 'Добавьте тёплый ремесленный хлеб из сегодняшней выпечки.',
      browseAction: 'Перейти в каталог',
      freeDeliveryUnlocked: 'Бесплатная доставка активирована',
      freeDeliveryRemaining: 'Добавьте ещё на {amount} для бесплатной доставки',
      subtotal: 'Сумма товаров',
      deliveryLabel: 'Доставка',
      freeLabel: 'Бесплатно',
      total: 'Итого к оплате',
      proceedCheckout: 'Оформить заказ',
      remove: 'Удалить',
    },
    checkout: {
      title: 'Оформление заказа',
      backToCart: 'Назад в корзину',
      customerName: 'Ваше имя',
      customerNamePlaceholder: 'Например, Тимур Алимов',
      customerPhone: 'Номер телефона',
      customerPhonePlaceholder: '+998 90 123 45 67',
      fulfillmentLabel: 'Способ получения',
      deliveryOption: 'Доставка курьером',
      pickupOption: 'Самовывоз из пекарни',
      pickupAddressNote: 'Адрес самовывоза: г. Фергана, ул. Мустакиллик (бесплатно).',
      deliveryAddress: 'Адрес доставки',
      deliveryAddressPlaceholder: 'Район, улица, дом и квартира',
      bakeWindowLabel: 'Партия выпечки и время',
      paymentLabel: 'Способ оплаты',
      cashOption: 'Наличными при получении',
      cardOption: 'Картой / Click / Payme курьеру',
      notesLabel: 'Комментарий пекарю (необязательно)',
      notesPlaceholder: 'Например, код домофона или пожелания по нарезке...',
      submitOrder: 'Подтвердить заказ',
      errors: {
        nameRequired: 'Пожалуйста, укажите ваше имя.',
        phoneInvalid: 'Введите корректный номер телефона (минимум 9 цифр).',
        addressRequired: 'Укажите адрес для доставки.',
      },
    },
    orders: {
      title: 'История заказов',
      confirmedBanner: 'Заказ подтверждён',
      confirmedDesc: 'Пекари уже включили ваш заказ в выбранную партию выпечки.',
      orderNumberLabel: 'Номер заказа',
      emptyTitle: 'Заказов пока нет',
      emptyDesc: 'После оформления первого заказа здесь появится электронный чек и история.',
      fulfillmentDelivery: 'Доставка курьером',
      fulfillmentPickup: 'Самовывоз из пекарни',
      paymentCash: 'Наличными',
      paymentCard: 'Картой / Терминал',
      continueShopping: 'Вернуться в магазин',
    },
    footer: {
      tagline: 'Натуральный ремесленный хлеб на закваске из каменной печи каждое утро.',
      addressTitle: 'Адрес пекарни',
      addressValue: 'г. Фергана, ул. Мустакиллик',
      hoursTitle: 'Часы работы',
      hoursValue: 'Ежедневно 08:00 – 20:30',
      contactTitle: 'Контакты',
      phoneValue: '+998 (73) 200-44-12',
      emailValue: 'hello@goldencrust.uz',
      copyright: '© 2026 Golden Crust Artisan Bakery. Все права защищены.',
    },
  },
  en: {
    nav: {
      catalog: 'Catalog',
      craft: 'Craft',
      orders: 'Orders',
      contact: 'Contact',
      bag: 'Bag',
    },
    hero: {
      eyebrow: 'Fergana · Stone-hearth naturally leavened sourdough',
      headline: 'Slow-fermented loaves with a blistered golden crust',
      lead: 'Every Golden Crust loaf rests 28–36 hours on our 12-year wild levain before baking on scorching hearth stones for an airy crumb and deeply caramelized crust.',
      ctaPrimary: 'Shop the bake',
      ctaSecondary: 'Bake schedule',
      statFermentLabel: 'Cold Fermentation',
      statFermentValue: '28–36 hours',
      statFlourLabel: 'Grain Milling',
      statFlourValue: 'Stone-ground',
      statBakeLabel: 'Daily Ovens',
      statBakeValue: '3 fresh batches',
      statYeastLabel: 'Commercial Yeast',
      statYeastValue: '0% added',
    },
    catalog: {
      heading: "Today's Bake Collection",
      subheading: 'Baked in small daily batches. Select your loaf weight and slicing preference.',
      searchPlaceholder: 'Search loaves or ingredients...',
      categories: {
        all: 'All Loaves',
        classic: 'Classic',
        seeded: 'Seeded & Grain',
        specialty: 'Specialty',
        bundles: 'Bundles & Boxes',
      },
      hoursShort: 'h',
      hydrationShort: 'hydration',
      addToCart: 'Add to Bag',
      addedFeedback: 'Added',
      viewDetails: 'Details',
      emptyTitle: 'No matching loaves found',
      emptyDesc: 'Try adjusting your search term or clearing the category filter.',
      resetFilters: 'Reset filters',
    },
    pdp: {
      close: 'Close',
      selectFormat: 'Choose format & weight',
      fermentation: 'Fermentation',
      hydration: 'Hydration',
      flour: 'Flour Blend',
      bakeTime: 'Bake Batch',
      ingredientsTitle: 'Ingredients',
      quantity: 'Quantity',
      addToBag: 'Add to Bag',
      hoursUnit: 'hours',
    },
    craft: {
      heading: 'The Golden Crust Method',
      subheading: 'Patience is our primary ingredient—longer fermentation brings complex flavor, natural digestibility, and lasting freshness.',
      steps: [
        {
          index: '01.',
          title: 'Wild Levain & Pure Water',
          body: 'Never commercial yeast or conditioners. Only stone-milled regional wheat, filtered spring water, and our 2014 mother culture.',
        },
        {
          index: '02.',
          title: '36-Hour Cold Retard',
          body: 'Each shaped boule rests at +4°C, unlocking honeyed wheat notes, gentle lactic tang, and an open honeycomb crumb.',
        },
        {
          index: '03.',
          title: 'Steam-Injected Stone Hearth',
          body: 'Baked directly on 250°C refractory stone with steam injection for an unmistakable crackly, blistered mahogany crust.',
        },
      ],
      scheduleHeading: 'Daily Oven & Delivery Windows',
      scheduleDesc: 'Pick your preferred fresh-from-the-oven batch window during checkout.',
      windows: {
        morning: {
          title: 'Morning Hearth',
          time: '09:00 – 11:30',
          batches: 'Classic Country Tartine, Seeded Rye',
        },
        midday: {
          title: 'Midday Hearth',
          time: '13:00 – 15:30',
          batches: 'Rosemary Olive, Walnut & Dried Fig',
        },
        evening: {
          title: 'Evening Hearth',
          time: '17:30 – 19:30',
          batches: 'Dinner Loaves & Tasting Boxes',
        },
      },
    },
    cart: {
      title: 'Your Bakery Bag',
      emptyTitle: 'Your bag is currently empty',
      emptyDesc: 'Explore today’s stone-hearth sourdough loaves to start an order.',
      browseAction: 'Browse Loaves',
      freeDeliveryUnlocked: 'Complimentary courier delivery unlocked',
      freeDeliveryRemaining: 'Add {amount} more for free delivery',
      subtotal: 'Subtotal',
      deliveryLabel: 'Delivery',
      freeLabel: 'Free',
      total: 'Total',
      proceedCheckout: 'Proceed to Checkout',
      remove: 'Remove',
    },
    checkout: {
      title: 'Checkout',
      backToCart: 'Back to Bag',
      customerName: 'Full Name',
      customerNamePlaceholder: 'e.g., Nodira Rakhimova',
      customerPhone: 'Phone Number',
      customerPhonePlaceholder: '+998 90 123 45 67',
      fulfillmentLabel: 'Fulfillment Method',
      deliveryOption: 'Courier Delivery',
      pickupOption: 'Bakery Pickup',
      pickupAddressNote: 'Pickup location: Mustaqillik St, Fergana (free).',
      deliveryAddress: 'Delivery Address',
      deliveryAddressPlaceholder: 'District, street, building & apartment',
      bakeWindowLabel: 'Oven Batch & Window',
      paymentLabel: 'Payment Method',
      cashOption: 'Cash on Delivery / Pickup',
      cardOption: 'Card / Click / Payme on Delivery',
      notesLabel: 'Note for the Baker (Optional)',
      notesPlaceholder: 'e.g., gate code or thick-slice request...',
      submitOrder: 'Place Order',
      errors: {
        nameRequired: 'Please enter your name.',
        phoneInvalid: 'Enter a valid phone number (at least 9 digits).',
        addressRequired: 'Please provide a delivery address.',
      },
    },
    orders: {
      title: 'Order History',
      confirmedBanner: 'Order Confirmed',
      confirmedDesc: 'Our bakers have reserved your loaves for the selected hearth batch.',
      orderNumberLabel: 'Order Number',
      emptyTitle: 'No orders placed yet',
      emptyDesc: 'Once you complete an order, your digital bakery receipt will appear here.',
      fulfillmentDelivery: 'Courier Delivery',
      fulfillmentPickup: 'Bakery Pickup',
      paymentCash: 'Cash',
      paymentCard: 'Card / Terminal',
      continueShopping: 'Continue Shopping',
    },
    footer: {
      tagline: 'Naturally leavened sourdough loaves baked fresh every morning on stone hearths.',
      addressTitle: 'Bakery Address',
      addressValue: 'Mustaqillik St, Fergana',
      hoursTitle: 'Opening Hours',
      hoursValue: 'Daily 08:00 – 20:30',
      contactTitle: 'Contact',
      phoneValue: '+998 (73) 200-44-12',
      emailValue: 'hello@goldencrust.uz',
      copyright: '© 2026 Golden Crust Artisan Bakery. All rights reserved.',
    },
  },
};
