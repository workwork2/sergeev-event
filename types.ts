
export type Language = 'ru' | 'en';

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  features: string[]; // The 12-15 points checklist
  pricing: PricingTier[];
}

export interface PricingTier {
  name: string;
  price: string;
  features: string[];
  isPopular?: boolean; // For VIP/Standard highlighting
}

export interface Category {
  id: string;
  title: string;
  description: string;
  items: ServiceItem[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
  challenge: string;
  solution: string;
  result: string;
}

export interface Translations {
  nav: {
    corporate: string;
    celebrations: string;
    private: string;
    mass: string;
    rental: string;
    contact: string;
    getQuote: string;
    locations: string;
    clientArea: string;
  };
  hero: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    cta: string;
    findEvent: string;
    topRated: string;
    seePortfolio: string;
  };
  filter: {
    eventType: string;
    guests: string;
    budget: string;
    search: string;
    placeholderType: string;
  };
  common: {
    whyUs: string;
    whatsIncluded: string;
    pricing: string;
    bookNow: string;
    ourWorks: string;
    calculateBudget: string;
    reviews: string;
    learnMore: string;
    viewAll: string;
  };
  home: {
    expertiseTitle: string;
    expertiseSubtitle: string;
    expertiseDesc: string;
    stats: {
      projects: string;
      years: string;
      guests: string;
      support: string;
      projectsLabel: string;
      yearsLabel: string;
      guestsLabel: string;
      supportLabel: string;
    };
    portfolioTitle: string;
    portfolioSubtitle: string;
    ctaTitle: string;
    ctaDesc: string;
  };
  categories: Record<string, Category>;
  quiz: {
    step: string;
    total: string;
    manager: string;
    questions: {
      q1: string;
      options1: string[];
      q2: string;
      options2: string[];
      q3: string;
      options3: string[];
      q4: string;
      options4: string[];
    };
    thanks: string;
  };
  footer: {
    desc: string;
    services: string;
    company: string;
    subscribe: string;
    subscribeDesc: string;
    rights: string;
    privacy: string;
    terms: string;
    links: {
      about: string;
      portfolio: string;
      careers: string;
      contact: string;
    }
  };
}
