export const locales = ["en", "de"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

type Dictionary = {
  nav: {
    home: string;
    member: string;
    login: string;
    register: string;
    logout: string;
    impressum: string;
  };
  home: {
    title: string;
    description: string;
    ctaMember: string;
    ctaRegister: string;
  };
  auth: {
    loginTitle: string;
    registerTitle: string;
    forgotTitle: string;
    resetTitle: string;
    verifyRequiredTitle: string;
    verifyEmailTitle: string;
  };
  member: {
    title: string;
    description: string;
  };
  impressum: {
    title: string;
    company: string;
    owner: string;
    address: string;
  };
};

const dictionaries: Record<Locale, Dictionary> = {
  de: {
    nav: {
      home: "Startseite",
      member: "Mitgliederbereich",
      login: "Anmelden",
      register: "Registrieren",
      logout: "Abmelden",
      impressum: "Impressum",
    },
    home: {
      title: "Professionelles Wissensportal",
      description:
        "Nutzen Sie freie Inhalte und schalten Sie Mitgliederinhalte nach verifizierter Registrierung frei.",
      ctaMember: "Zum Mitgliederbereich",
      ctaRegister: "Konto erstellen",
    },
    auth: {
      loginTitle: "Anmelden",
      registerTitle: "Konto erstellen",
      forgotTitle: "Passwort vergessen",
      resetTitle: "Passwort zurücksetzen",
      verifyRequiredTitle: "E-Mail-Verifizierung erforderlich",
      verifyEmailTitle: "E-Mail verifizieren",
    },
    member: {
      title: "Mitgliederinhalte",
      description: "Willkommen in Ihrem exklusiven Mitgliederbereich.",
    },
    impressum: {
      title: "Impressum",
      company: "Placeholder Media GmbH",
      owner: "Lena Vogt",
      address: "Musterstraße 42, 10115 Berlin, Deutschland",
    },
  },
  en: {
    nav: {
      home: "Home",
      member: "Member Area",
      login: "Login",
      register: "Register",
      logout: "Logout",
      impressum: "Impressum",
    },
    home: {
      title: "Professional Knowledge Hub",
      description:
        "Access free resources and unlock member-only content after your account is verified.",
      ctaMember: "Go to Member Area",
      ctaRegister: "Create Account",
    },
    auth: {
      loginTitle: "Login",
      registerTitle: "Create your account",
      forgotTitle: "Forgot password",
      resetTitle: "Reset password",
      verifyRequiredTitle: "Email verification required",
      verifyEmailTitle: "Verify your email",
    },
    member: {
      title: "Member Content",
      description: "Welcome to your exclusive member area.",
    },
    impressum: {
      title: "Impressum",
      company: "Placeholder Media GmbH",
      owner: "Lena Vogt",
      address: "Musterstraße 42, 10115 Berlin, Germany",
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
