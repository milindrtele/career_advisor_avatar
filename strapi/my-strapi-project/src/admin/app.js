const config = {
  locales: [
    // 'ar',
    // 'fr',
    // 'cs',
    // 'de',
    // 'dk',
    // 'es',
    // 'he',
    // 'id',
    // 'it',
    // 'ja',
    // 'ko',
    // 'ms',
    // 'nl',
    // 'no',
    // 'pl',
    // 'pt-BR',
    // 'pt',
    // 'ru',
    // 'sk',
    // 'sv',
    // 'th',
    // 'tr',
    // 'uk',
    // 'vi',
    // 'zh-Hans',
    // 'zh',
  ],
  head: {
    title: "Metavian AI Avatar Admin",
  },
  tutorials: false,
  notifications: { releases: false },
  theme: {
    light: {
      colors: {
        primary600: "#4f46e5",
      },
    },
  },
  translations: {
    en: {
      "app.components.LeftMenu.navbrand.title": "Metavian Avatar Admin",
      "Auth.form.welcome.title": "Welcome to Metavian Avatar Admin",
      "Auth.form.welcome.subtitle": "Login to continue",
    },
  },
};

const bootstrap = () => {
  document.title = "Metavian AI Avatar Admin";
};

export default {
  config,
  bootstrap,
};
