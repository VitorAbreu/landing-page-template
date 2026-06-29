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

export interface Service {
  /** Nome do servico exibido no card. */
  title: string;
  /** Descricao persuasiva curta do servico. */
  description: string;
  /** Faixa de preco ou preco "a partir de" (ex.: "A partir de R$ 90"). */
  price?: string;
  /** Duracao media (ex.: "1h30"). */
  duration?: string;
  /** Lista de destaques/beneficios do servico. */
  highlights: string[];
  /** Texto opcional de selo (ex.: "Mais procurado"). */
  badge?: string;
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

  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Service[];
    cta: CallToAction;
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
  name: 'Lumière Nail Studio',
  shortName: 'Lumière Nails',
  legalName: 'Lumière Nail Studio LTDA',
  description:
    'Estúdio especializado em nail design, nail art, unhas em gel e extensão de unhas. Mãos impecáveis, acabamento de salão e durabilidade que acompanha a sua rotina.',
  url: 'https://www.lumierenails.com.br',
  locale: 'pt_BR',
  businessType: 'NailSalon',

  contact: {
    email: 'contato@lumierenails.com.br',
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
    instagram: 'https://instagram.com/lumierenails',
    facebook: 'https://facebook.com/lumierenails',
    tiktok: 'https://tiktok.com/@lumierenails',
  },

  booking: {
    label: 'Agendar horário',
    href: 'https://wa.me/5511999999999?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio%20no%20Lumi%C3%A8re%20Nails.',
  },

  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Galeria', href: '#galeria' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Agendar', href: '#agendar' },
  ],

  hero: {
    eyebrow: 'Nail design & nail art',
    title: 'Unhas que combinam com a sua',
    highlight: 'melhor versão',
    subtitle:
      'Nail design, nail art, alongamento em gel e extensão de unhas com acabamento impecável e durabilidade de semanas. Agende seu horário e saia do estúdio com as mãos que você sempre quis.',
    primaryCta: {
      label: 'Agendar meu horário',
      href: '#agendar',
    },
    secondaryCta: {
      label: 'Ver trabalhos',
      href: '#galeria',
    },
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Mãos com unhas decoradas em gel feitas no estúdio',
  },

  services: {
    eyebrow: 'Nossos serviços',
    title: 'Cada detalhe pensado para as suas unhas',
    subtitle:
      'Técnicas profissionais, produtos premium e higienização rigorosa em cada atendimento. Escolha o serviço ideal para o seu momento.',
    items: [
      {
        title: 'Nail Design',
        description:
          'O cuidado completo para unhas naturais saudáveis e bem desenhadas. Modelagem, cutilagem e esmaltação de alta fixação para um visual elegante que dura mais.',
        price: 'A partir de R$ 90',
        duration: '1h',
        badge: 'Queridinho',
        highlights: [
          'Modelagem e cutilagem profissional',
          'Esmaltação em gel de longa duração',
          'Acabamento espelhado e uniforme',
        ],
      },
      {
        title: 'Nail Art',
        description:
          'Arte autoral nas pontas dos dedos: do nude minimalista ao design exclusivo. Criamos a decoração perfeita para o seu estilo, evento ou estação.',
        price: 'A partir de R$ 120',
        duration: '1h30',
        highlights: [
          'Designs autorais e personalizados',
          'Pedrarias, francesinha, cromados e efeitos',
          'Inspiração junto com você antes de começar',
        ],
      },
      {
        title: 'Unhas em Gel',
        description:
          'Alongamento em gel com aspecto natural, resistência e brilho que não cede. Ideal para quem quer unhas firmes, bonitas e livres de quebras no dia a dia.',
        price: 'A partir de R$ 160',
        duration: '2h',
        badge: 'Mais procurado',
        highlights: [
          'Curvatura e formato sob medida',
          'Resistência contra quebras e lascas',
          'Manutenção a cada 3 ou 4 semanas',
        ],
      },
      {
        title: 'Extensão de Unhas',
        description:
          'Comprimento e formato dos sonhos com fibra ou molde, sem agredir a unha natural. O resultado é uma mão alongada, harmônica e com acabamento de salão.',
        price: 'A partir de R$ 180',
        duration: '2h30',
        highlights: [
          'Alongamento com fibra de vidro ou molde',
          'Formato stiletto, coffin, amêndoa ou quadrado',
          'Aspecto natural e leveza no uso',
        ],
      },
    ],
    cta: {
      label: 'Agendar um serviço',
      href: '#agendar',
    },
  },

  gallery: {
    eyebrow: 'Portfólio',
    title: 'Trabalhos que falam por si',
    subtitle:
      'Uma seleção das nossas nail arts, alongamentos e designs favoritos. Siga o perfil e acompanhe cada novidade direto da cadeira do estúdio.',
    instagramHandle: '@lumierenails',
    cta: {
      label: 'Seguir no Instagram',
      href: 'https://instagram.com/lumierenails',
    },
    fallbackPosts: [
      {
        id: '1',
        caption: 'Francesinha clássica com acabamento em gel.',
        image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
        permalink: 'https://instagram.com/lumierenails',
      },
      {
        id: '2',
        caption: 'Nail art floral feita à mão.',
        image: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=800&q=80',
        permalink: 'https://instagram.com/lumierenails',
      },
      {
        id: '3',
        caption: 'Alongamento em gel formato amêndoa.',
        image: 'https://images.unsplash.com/photo-1636018943484-77a0c2a3f8b3?auto=format&fit=crop&w=800&q=80',
        permalink: 'https://instagram.com/lumierenails',
      },
      {
        id: '4',
        caption: 'Nude minimalista para o dia a dia.',
        image: 'https://images.unsplash.com/photo-1604902396830-aca29e19b067?auto=format&fit=crop&w=800&q=80',
        permalink: 'https://instagram.com/lumierenails',
      },
      {
        id: '5',
        caption: 'Detalhes cromados e pedrarias.',
        image: 'https://images.unsplash.com/photo-1601612628452-9e99ced43524?auto=format&fit=crop&w=800&q=80',
        permalink: 'https://instagram.com/lumierenails',
      },
      {
        id: '6',
        caption: 'Extensão com formato coffin.',
        image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=800&q=80',
        permalink: 'https://instagram.com/lumierenails',
      },
    ],
  },

  testimonials: {
    eyebrow: 'Depoimentos',
    title: 'Clientes que viraram fãs',
    subtitle:
      'Avaliações reais de quem confia as mãos ao nosso estúdio. Nota média baseada nas avaliações do Google.',
    googlePlaceId: '',
    googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=SEU_PLACE_ID',
    rating: 4.9,
    totalReviews: 213,
    cta: {
      label: 'Avaliar no Google',
      href: 'https://search.google.com/local/writereview?placeid=SEU_PLACE_ID',
    },
    fallbackReviews: [
      {
        author: 'Mariana Silva',
        rating: 5,
        text: 'A extensão em gel ficou perfeita e super natural. Já são três semanas e nenhuma unha lascou. Atendimento impecável do início ao fim!',
        relativeTime: 'há 2 semanas',
      },
      {
        author: 'Beatriz Almeida',
        rating: 5,
        text: 'A nail art que eu sempre quis e nunca achava quem fizesse. Capricho absurdo nos detalhes, saí apaixonada pelas minhas mãos.',
        relativeTime: 'há 1 mês',
      },
      {
        author: 'Juliana Costa',
        rating: 5,
        text: 'Ambiente lindo, higiene impecável e um nail design que dura de verdade. Virei cliente fiel, recomendo de olhos fechados.',
        relativeTime: 'há 1 mês',
      },
      {
        author: 'Carolina Mendes',
        rating: 5,
        text: 'Pontualidade, carinho e um resultado de revista. As unhas em gel ficaram leves e resistentes, exatamente como eu pedi.',
        relativeTime: 'há 2 meses',
      },
    ],
  },

  seo: {
    ogImage: '/og-image.jpg',
    twitterHandle: '@lumierenails',
    keywords: [
      'nail design',
      'nail art',
      'unhas em gel',
      'extensão de unhas',
      'alongamento de unhas',
      'manicure',
      'esmaltação em gel',
      'estúdio de unhas',
    ],
  },
};

export default siteConfig;
