import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type ServiceItem = {
  title: string;
  description: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  link: string;
};

export type PricingItem = {
  title: string;
  description: string;
  price: string;
  featured?: boolean;
};

export type SiteContent = {
  profile: {
    name: string;
    age: string;
    city: string;
    role: string;
    tagline: string;
    photo: string;
  };
  hero: {
    heading: string;
    subheading: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  about: {
    title: string;
    description: string;
    highlight: string;
  };
  services: {
    title: string;
    subtitle: string;
    items: ServiceItem[];
  };
  portfolio: {
    title: string;
    subtitle: string;
    projects: ProjectItem[];
  };
  pricing: {
    title: string;
    subtitle: string;
    items: PricingItem[];
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    location: string;
    formIntro: string;
  };
};

const STORAGE_KEY = "daniel-portfolio-content";

const defaultContent: SiteContent = {
  profile: {
    name: "Daniel",
    age: "21",
    city: "Zabrze",
    role: "Twórca stron portfolio i forum",
    tagline:
      "Stawiam na prostą komunikację, czytelne layouty i rozwiązania, które realnie pomagają klientom.",
    photo: "",
  },
  hero: {
    heading: "Strony internetowe, które pokazują Twoją markę",
    subheading:
      "Tworzę nowoczesne portfolio i fora dla klientów, którzy chcą wyróżnić się w sieci. Pracuję szybko, rzetelnie i w rozsądnej cenie — bo liczy się klient.",
    ctaPrimary: "Zobacz portfolio",
    ctaSecondary: "Skontaktuj się",
  },
  about: {
    title: "Kilka słów o mnie",
    description:
      "Mam 21 lat, pochodzę z Zabrza i od niedawna tworzę strony typu portfolio lub forum. Oferuję je w niskiej cenie, bo najważniejszy jest dla mnie klient i jego satysfakcja.",
    highlight:
      "Każdy projekt traktuję indywidualnie — zależy mi na tym, aby Twoja strona była dopracowana i skuteczna.",
  },
  services: {
    title: "Co mogę dla Ciebie zrobić",
    subtitle: "Skupiam się na rozwiązaniach, które realnie pomagają w pozyskiwaniu klientów.",
    items: [
      {
        title: "Strona portfolio",
        description: "Przejrzysta prezentacja Twoich usług, projektów i mocnych stron.",
      },
      {
        title: "Strona typu forum",
        description: "Miejsce dla społeczności z przejrzystą nawigacją i uporządkowanymi treściami.",
      },
      {
        title: "Odświeżenie istniejącej strony",
        description: "Nowy wygląd, lepsze CTA i bardziej nowoczesny układ treści.",
      },
      {
        title: "Wsparcie po wdrożeniu",
        description: "Drobne poprawki, aktualizacje treści i pomoc w rozwoju strony.",
      },
    ],
  },
  portfolio: {
    title: "Realizacje dla klientów",
    subtitle: "Poniżej możesz dodać linki do projektów, które najlepiej pokazują Twoje umiejętności.",
    projects: [
      {
        title: "Portfolio fotografa",
        description: "Minimalistyczny layout z galerią i szybkim kontaktem.",
        link: "https://twojeportfolio.pl",
      },
      {
        title: "Forum osiedlowe",
        description: "Przyjazna przestrzeń do dyskusji z podziałem na kategorie.",
        link: "https://twojeforum.pl",
      },
      {
        title: "Strona dla freelancera",
        description: "Wyraziste CTA i sekcje z opiniami klientów.",
        link: "https://twojastrona.pl",
      },
    ],
  },
  pricing: {
    title: "Cennik usług",
    subtitle: "Ceny możesz w całości edytować w panelu admina.",
    items: [
      {
        title: "Pakiet Start",
        description: "Prosta strona portfolio do 3 sekcji, responsywna i gotowa do publikacji.",
        price: "od 450 zł",
      },
      {
        title: "Pakiet Standard",
        description: "Rozbudowane portfolio z formularzem kontaktowym i sekcjami usług.",
        price: "od 750 zł",
        featured: true,
      },
      {
        title: "Pakiet Forum",
        description: "Strona typu forum z układem kategorii i landingiem powitalnym.",
        price: "od 950 zł",
      },
    ],
  },
  contact: {
    title: "Kontakt",
    subtitle: "Opowiedz o swoim projekcie, a wrócę z propozycją rozwiązania i wyceny.",
    email: "kontakt@danielweb.pl",
    phone: "+48 555 123 456",
    location: "Zabrze, woj. śląskie",
    formIntro: "Im więcej informacji, tym lepiej dopasuję ofertę do Twoich potrzeb.",
  },
};

type SiteContentContextValue = {
  content: SiteContent;
  updateContent: (content: SiteContent) => void;
  resetContent: () => void;
};

const SiteContentContext = createContext<SiteContentContextValue | undefined>(undefined);

const loadContent = (): SiteContent => {
  if (typeof window === "undefined") {
    return defaultContent;
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    return defaultContent;
  }
  try {
    return { ...defaultContent, ...JSON.parse(stored) } as SiteContent;
  } catch {
    return defaultContent;
  }
};

export const SiteContentProvider = ({ children }: { children: React.ReactNode }) => {
  const [content, setContent] = useState<SiteContent>(loadContent);

  const updateContent = (next: SiteContent) => {
    setContent(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  };

  const resetContent = () => {
    updateContent(defaultContent);
  };

  useEffect(() => {
    const handler = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && event.newValue) {
        setContent(loadContent());
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  const value = useMemo(() => ({ content, updateContent, resetContent }), [content]);

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
};

export const useSiteContent = () => {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error("useSiteContent must be used within SiteContentProvider");
  }
  return context;
};

export { defaultContent };
