import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    /* ================= AZ ================= */
    az: {
      translation: {
        /* ===== HERO ===== */
        heroTitle: "Dondurulmuş vakum meyvələr",
        heroDesc:
          "Təzə meyvəni şok dondurma ilə qoruyuruq, vakum qablaşdırırıq və istifadəyə hazır formada sizə çatdırırıq.",
        catalog: "Kataloqa bax",
        prices: "Qiymətlər",

        /* ===== HEADER ===== */
        menu: {
          home: "Ana səhifə",
          products: "Məhsullar",
          about: "Haqqımızda",
          contact: "Əlaqə",
        },
        order: "Sifariş et",

        /* ===== FEATURES ===== */
        features: {
          shockTitle: "Şok dondurma",
          shockDesc: "Dad və vitaminləri qoruyur",
          vacuumTitle: "Vakum qablaşdırma",
          vacuumDesc: "Təmiz və təhlükəsiz saxlanma",
          deliveryTitle: "Çatdırılma",
          deliveryDesc: "Evinizə qədər, vaxtında",
        },

        /* ===== PRODUCTS ===== */
        productsSection: {
          title: "Ən çox satılanlar",
          subtitle:
            "Seçilmiş dondurulmuş meyvələr – smoothie, desert və kokteyl üçün idealdır.",
          addToCart: "SƏBƏTƏ ƏLAVƏ ET",
          items: {
            vacuumPlum: "Vakum Alça",
            frozenPomegranate: "Donmuş Nar",
            cherryStrawberryMix: "Gilas & Çiyələk Miks",
          },
        },
      },
    },

    /* ================= RU ================= */
    ru: {
      translation: {
        heroTitle: "Замороженные вакуумные фрукты",
        heroDesc:
          "Мы сохраняем свежие фрукты методом шоковой заморозки, вакуумируем и доставляем в готовом виде.",
        catalog: "Каталог",
        prices: "Цены",

        menu: {
          home: "Главная",
          products: "Продукты",
          about: "О нас",
          contact: "Контакты",
        },
        order: "Заказать",

        features: {
          shockTitle: "Шоковая заморозка",
          shockDesc: "Сохраняет вкус и витамины",
          vacuumTitle: "Вакуумная упаковка",
          vacuumDesc: "Чистое и безопасное хранение",
          deliveryTitle: "Доставка",
          deliveryDesc: "До двери, вовремя",
        },

        productsSection: {
          title: "Хиты продаж",
          subtitle:
            "Отборные замороженные фрукты — идеально подходят для смузи, десертов и коктейлей.",
          addToCart: "ДОБАВИТЬ В КОРЗИНУ",
          items: {
            vacuumPlum: "Вакуумная алыча",
            frozenPomegranate: "Замороженный гранат",
            cherryStrawberryMix: "Микс вишня и клубника",
          },
        },
      },
    },

    /* ================= EN ================= */
    en: {
      translation: {
        heroTitle: "Frozen vacuum fruits",
        heroDesc:
          "We preserve fresh fruits using shock freezing, vacuum pack them and deliver ready to use.",
        catalog: "View catalog",
        prices: "Prices",

        menu: {
          home: "Home",
          products: "Products",
          about: "About",
          contact: "Contact",
        },
        order: "Order",

        features: {
          shockTitle: "Shock freezing",
          shockDesc: "Preserves taste and vitamins",
          vacuumTitle: "Vacuum packaging",
          vacuumDesc: "Clean and safe storage",
          deliveryTitle: "Delivery",
          deliveryDesc: "To your door, on time",
        },

        productsSection: {
          title: "Best sellers",
          subtitle:
            "Selected frozen fruits — perfect for smoothies, desserts, and cocktails.",
          addToCart: "ADD TO CART",
          items: {
            vacuumPlum: "Vacuum plum",
            frozenPomegranate: "Frozen pomegranate",
            cherryStrawberryMix: "Cherry & strawberry mix",
          },
        },
      },
    },
  },

  lng: "az",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
