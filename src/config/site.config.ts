export interface NavItem {
  label: string;
  href: string;
}
export interface CallToAction {
  label: string;
  href: string;
}
export interface InstagramPost {
  id: string;
  caption: string;
  image: string;
  permalink: string;
}
export interface Review {
  author: string;
  rating: number;
  text: string;
  relativeTime?: string;
  avatar?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  legalName?: string;
  description: string;
  url: string;
  basePath: string;
  locale: string;
  businessType: string;
  contact: { email: string; phone: string; whatsapp: string };
  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    latitude?: number;
    longitude?: number;
  };
  areaServed: string[];
  openingHours: string[];
  social: {
    instagram: string;
    facebook?: string;
    tiktok?: string;
    youtube?: string;
  };
  booking: CallToAction;
  nav: NavItem[];
  hero: {
    eyebrow: string;
    title: string;
    highlight: string;
    subtitle: string;
    primaryCta: CallToAction;
    secondaryCta: CallToAction;
    image: string;
    imageAlt: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    instagramHandle: string;
    profileEmbedUrl: string;
    cta: CallToAction;
    fallbackPosts: InstagramPost[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    googlePlaceId: string;
    googleReviewsUrl: string;
    rating: number;
    totalReviews: number;
    cta: CallToAction;
    fallbackReviews: Review[];
  };
  seo: { ogImage: string; twitterHandle?: string; keywords: string[] };
}

const whatsappMessage = encodeURIComponent(
  "Olá! Encontrei a MA Engenharia Ambiental pelo site e gostaria de solicitar um orçamento.",
);

export const siteConfig: SiteConfig = {
  name: "MA Engenharia Ambiental",
  shortName: "MA Engenharia Ambiental",
  description:
    "Regularização de imóveis rurais, CEFIR/CAR, CCIR, ITR, georreferenciamento, licenciamento e outorga d’água em Mortugaba e no Sudoeste da Bahia.",
  url: "https://vitorabreu.github.io/landing-page-template",
  basePath: "/landing-page-template",
  locale: "pt-BR",
  businessType: "ProfessionalService",
  contact: {
    email: "matheus.abreuamb@gmail.com",
    phone: "+55 77 99197-5319",
    whatsapp: "5577991975319",
  },
  address: {
    street: "Tv. 2A Patrício Guerra",
    city: "Mortugaba",
    region: "BA",
    postalCode: "46290-000",
    country: "BR",
  },
  areaServed: ["Mortugaba", "Sudoeste da Bahia"],
  openingHours: ["Mo-Fr 08:00-18:00", "Sa 08:00-12:00"],
  social: { instagram: "https://instagram.com/eng.matheusabreu" },
  booking: {
    label: "Solicitar orçamento",
    href: `https://wa.me/5577991975319?text=${whatsappMessage}`,
  },
  nav: [
    { label: "Início", href: "#inicio" },
    { label: "Serviços", href: "#servicos" },
    { label: "Regularização rural", href: "#regularizacao" },
    { label: "Como trabalhamos", href: "#processo" },
    { label: "Sobre", href: "#sobre" },
    { label: "Avaliações", href: "#avaliacoes" },
    { label: "Contato", href: "#contato" },
  ],
  hero: {
    eyebrow: "Engenharia ambiental no Sudoeste da Bahia",
    title: "Regularize seu imóvel rural com ",
    highlight: "segurança técnica e ambiental",
    subtitle:
      "Conduzimos a documentação, os levantamentos e as soluções ambientais que sua propriedade precisa para avançar com clareza e conformidade.",
    primaryCta: {
      label: "Solicitar orçamento no WhatsApp",
      href: `https://wa.me/5577991975319?text=${whatsappMessage}`,
    },
    secondaryCta: { label: "Conhecer serviços", href: "#servicos" },
    image: "/images/ma-flyer-servicos.jpeg",
    imageAlt:
      "Flyer da MA Engenharia Ambiental com serviços ambientais, topográficos e de regularização",
  },
  gallery: {
    eyebrow: "Conteúdo e trabalhos",
    title: "Acompanhe a MA Engenharia Ambiental",
    subtitle:
      "Veja as publicações mais recentes diretamente no perfil oficial.",
    instagramHandle: "@eng.matheusabreu",
    profileEmbedUrl: "https://www.instagram.com/eng.matheusabreu/embed/",
    cta: {
      label: "Visitar Instagram",
      href: "https://instagram.com/eng.matheusabreu",
    },
    fallbackPosts: [
      {
        id: "logo",
        caption: "MA Engenharia Ambiental",
        image: "/images/ma-logo-optimized.jpeg",
        permalink: "https://instagram.com/eng.matheusabreu",
      },
      {
        id: "regularizacao",
        caption: "Regularização de imóveis rurais",
        image: "/images/ma-flyer-regularizacao.jpeg",
        permalink: "https://instagram.com/eng.matheusabreu",
      },
      {
        id: "servicos",
        caption: "Serviços ambientais, topográficos e regularização",
        image: "/images/ma-flyer-servicos.jpeg",
        permalink: "https://instagram.com/eng.matheusabreu",
      },
    ],
  },
  testimonials: {
    eyebrow: "Avaliações reais",
    title: "A experiência de quem já contratou",
    subtitle: "Consulte avaliações verificadas no Perfil da Empresa no Google.",
    googlePlaceId: "ChIJ_5Wz5XjDTwcRItDIrXy6Ee0",
    googleReviewsUrl:
      "https://search.google.com/local/writereview?placeid=ChIJ_5Wz5XjDTwcRItDIrXy6Ee0",
    rating: 0,
    totalReviews: 0,
    cta: {
      label: "Ver ou deixar avaliação no Google",
      href: "https://search.google.com/local/writereview?placeid=ChIJ_5Wz5XjDTwcRItDIrXy6Ee0",
    },
    fallbackReviews: [],
  },
  seo: {
    ogImage: "/og-image.svg",
    keywords: [
      "engenharia ambiental Mortugaba",
      "regularização de imóveis rurais Bahia",
      "CAR CEFIR CCIR ITR",
      "georreferenciamento Bahia",
      "licenciamento ambiental",
      "outorga d’água",
    ],
  },
};

export const assetPath = (path: string) => `${siteConfig.basePath}${path}`;

export default siteConfig;
