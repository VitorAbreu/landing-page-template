/**
 * ============================================================================
 *  CONFIGURACAO DO PRODUTO  (boilerplate)
 * ----------------------------------------------------------------------------
 *  Este e o UNICO arquivo que voce precisa editar para adaptar o template a
 *  um novo produto/cliente (junto com as cores em `src/styles/global.css`).
 *
 *  Conteudo, links, dados de negocio, SEO e textos das secoes ficam aqui.
 * ============================================================================
 */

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
  /** URL da imagem (quadrada de preferencia). */
  image: string;
  /** Link para a publicacao no Instagram. */
  permalink: string;
}

export interface Review {
  author: string;
  /** Nota de 1 a 5. */
  rating: number;
  text: string;
  /** Ex.: "Cliente do Google" ou data. */
  relativeTime?: string;
  avatar?: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  legalName: string;
  description: string;
  /** URL canonica de producao, SEM barra no final. */
  url: string;
  locale: string;
  /** Categoria schema.org do negocio (ex.: "LocalBusiness", "Restaurant", "BeautySalon"). */
  businessType: string;

  contact: {
    email: string;
    phone: string;
    /** Numero internacional sem simbolos para link wa.me, ex.: "5511999999999". */
    whatsapp: string;
  };

  address: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    /** Coordenadas para SEO local (Google). */
    latitude: number;
    longitude: number;
  };

  /** Horario de funcionamento em formato schema.org (ex.: "Mo-Fr 09:00-18:00"). */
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
    /** @username exibido e usado no link do perfil. */
    instagramHandle: string;
    cta: CallToAction;
    /** Posts exibidos quando a API do Instagram nao esta configurada. */
    fallbackPosts: InstagramPost[];
  };

  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    /** Place ID do Google (para a API). */
    googlePlaceId: string;
    /** Link para a pagina de avaliacoes no Google. */
    googleReviewsUrl: string;
    rating: number;
    totalReviews: number;
    cta: CallToAction;
    /** Avaliacoes exibidas quando a API do Google nao esta configurada. */
    fallbackReviews: Review[];
  };

  seo: {
    /** Imagem padrao para compartilhamento (1200x630). Absoluta ou relativa a /public. */
    ogImage: string;
    twitterHandle?: string;
    keywords: string[];
  };
}

export const siteConfig: SiteConfig = {
  name: 'Nome do Produto',
  shortName: 'Produto',
  legalName: 'Nome do Produto LTDA',
  description:
    'Descricao curta e persuasiva do produto/servico, com a palavra-chave principal. Usada em SEO e nas redes sociais.',
  url: 'https://www.seudominio.com.br',
  locale: 'pt_BR',
  businessType: 'LocalBusiness',

  contact: {
    email: 'contato@seudominio.com.br',
    phone: '+55 11 99999-9999',
    whatsapp: '5511999999999',
  },

  address: {
    street: 'Rua Exemplo, 123',
    city: 'Sao Paulo',
    region: 'SP',
    postalCode: '01000-000',
    country: 'BR',
    latitude: -23.55052,
    longitude: -46.633308,
  },

  openingHours: ['Mo-Fr 09:00-18:00', 'Sa 09:00-13:00'],

  social: {
    instagram: 'https://instagram.com/seuperfil',
    facebook: 'https://facebook.com/seuperfil',
  },

  booking: {
    label: 'Agendar horario',
    href: 'https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.',
  },

  nav: [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Agendar', href: '#agendar' },
  ],

  hero: {
    eyebrow: 'Bem-vindo',
    title: 'Uma chamada poderosa para o seu',
    highlight: 'produto',
    subtitle:
      'Subtitulo que explica o valor da sua oferta em uma frase clara e direta, convencendo o visitante a agir.',
    primaryCta: {
      label: 'Agendar agora',
      href: '#agendar',
    },
    secondaryCta: {
      label: 'Ver galeria',
      href: '#galeria',
    },
    image:
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Imagem ilustrativa do produto',
  },

  gallery: {
    eyebrow: 'Nosso Instagram',
    title: 'Acompanhe nosso dia a dia',
    subtitle:
      'Veja nossos trabalhos mais recentes direto do Instagram e siga o perfil para novidades.',
    instagramHandle: '@seuperfil',
    cta: {
      label: 'Seguir no Instagram',
      href: 'https://instagram.com/seuperfil',
    },
    fallbackPosts: [
      {
        id: '1',
        caption: 'Trabalho recente em destaque.',
        image: 'https://picsum.photos/seed/insta1/800/800',
        permalink: 'https://instagram.com/seuperfil',
      },
      {
        id: '2',
        caption: 'Detalhes que fazem a diferenca.',
        image: 'https://picsum.photos/seed/insta2/800/800',
        permalink: 'https://instagram.com/seuperfil',
      },
      {
        id: '3',
        caption: 'Resultados que falam por si.',
        image: 'https://picsum.photos/seed/insta3/800/800',
        permalink: 'https://instagram.com/seuperfil',
      },
      {
        id: '4',
        caption: 'Bastidores do nosso trabalho.',
        image: 'https://picsum.photos/seed/insta4/800/800',
        permalink: 'https://instagram.com/seuperfil',
      },
      {
        id: '5',
        caption: 'Clientes satisfeitos todos os dias.',
        image: 'https://picsum.photos/seed/insta5/800/800',
        permalink: 'https://instagram.com/seuperfil',
      },
      {
        id: '6',
        caption: 'Novidades chegando em breve.',
        image: 'https://picsum.photos/seed/insta6/800/800',
        permalink: 'https://instagram.com/seuperfil',
      },
    ],
  },

  testimonials: {
    eyebrow: 'Depoimentos',
    title: 'O que nossos clientes dizem',
    subtitle:
      'Avaliacoes reais de quem ja viveu a experiencia. Nota media baseada nas avaliacoes do Google.',
    googlePlaceId: '',
    googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=SEU_PLACE_ID',
    rating: 4.9,
    totalReviews: 127,
    cta: {
      label: 'Avaliar no Google',
      href: 'https://search.google.com/local/writereview?placeid=SEU_PLACE_ID',
    },
    fallbackReviews: [
      {
        author: 'Mariana Silva',
        rating: 5,
        text: 'Atendimento impecavel do inicio ao fim. Superou todas as minhas expectativas, recomendo de olhos fechados!',
        relativeTime: 'ha 2 semanas',
      },
      {
        author: 'Carlos Eduardo',
        rating: 5,
        text: 'Profissionais extremamente qualificados e ambiente acolhedor. Voltarei com certeza.',
        relativeTime: 'ha 1 mes',
      },
      {
        author: 'Juliana Costa',
        rating: 5,
        text: 'Melhor experiencia que ja tive. Pontualidade, qualidade e carinho no atendimento.',
        relativeTime: 'ha 1 mes',
      },
      {
        author: 'Rafael Mendes',
        rating: 4,
        text: 'Otimo custo-beneficio e resultado excelente. Recomendo a todos os amigos.',
        relativeTime: 'ha 2 meses',
      },
    ],
  },

  seo: {
    ogImage: '/og-image.jpg',
    twitterHandle: '@seuperfil',
    keywords: ['produto', 'servico', 'sua cidade', 'sua especialidade'],
  },
};

export default siteConfig;
