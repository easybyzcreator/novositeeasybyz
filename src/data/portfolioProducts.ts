import { Language } from '../types';
import { BRAND_MEDIA } from './mockData';

export type PortfolioNicheId =
  | 'gastronomia'
  | 'beleza'
  | 'turismo'
  | 'fluxo-varejo'
  | 'neurodiversidade'
  | 'sob-medida';

export interface PracticalExample {
  title: string;
  description: string;
}

export interface ProductComparison {
  heading: string;
  beforeTitle: string;
  beforeSubtitle: string;
  beforePoints: string[];
  beforeResult: string;
  afterTitle: string;
  afterSubtitle: string;
  afterPoints: string[];
  afterResult: string;
}

export interface PortfolioProductText {
  name: string;
  nicheLabel: string;
  tagline: string;
  badgeText: string;
  summaryTitle: string;
  description: string;
  details: string[];
  idealFor: string;
  painQuestion?: {
    title: string;
    body: string;
    tags?: string[];
  };
  highlightCallout?: {
    title: string;
    subtitle: string;
  };
  pricingModelNote?: {
    label: string;
    title: string;
    body: string;
  };
  comparison?: ProductComparison;
  practicalExamplesTitle?: string;
  practicalExamples?: PracticalExample[];
  externalUrlLabel?: string;
}

export interface PortfolioProductItem {
  id: string;
  nicheId: PortfolioNicheId;
  imageUrl: string;
  externalUrl?: string;
  demoUrl?: string;
  diagnosticSegmentId: '1' | '2' | '3' | '4' | '5' | '6';
  iconKey:
    | 'menu'
    | 'cake'
    | 'kioski'
    | 'beauty'
    | 'barber'
    | 'nails'
    | 'waxing'
    | 'booking'
    | 'travel'
    | 'flow'
    | 'thrift'
    | 'mapa'
    | 'routine'
    | 'apps'
    | 'websites';
  copy: Record<Language, PortfolioProductText>;
}

export interface PortfolioNicheMeta {
  id: PortfolioNicheId;
  copy: Record<Language, { shortFilterLabel: string; title: string; subtitle: string }>;
}

export const PORTFOLIO_NICHES: PortfolioNicheMeta[] = [
  {
    id: 'gastronomia',
    copy: {
      PT: {
        shortFilterLabel: 'Gastronomia',
        title: 'Gastronomia, Confeitaria & Eventos',
        subtitle: 'Cardápios interativos e autoatendimento para vender mais rápido e pagar menos taxas.',
      },
      EN: {
        shortFilterLabel: 'Food & Events',
        title: 'Food, Bakery & Events',
        subtitle: 'Interactive menus and self-service POS to speed up orders and lower fees.',
      },
      ES: {
        shortFilterLabel: 'Gastronomía',
        title: 'Gastronomía, Repostería y Eventos',
        subtitle: 'Menús interactivos y autoservicio para vender más rápido y reducir comisiones.',
      },
    },
  },
  {
    id: 'beleza',
    copy: {
      PT: {
        shortFilterLabel: 'Beleza',
        title: 'Beleza, Estética & Bem-Estar',
        subtitle: 'Agenda online sob medida com a identidade da sua marca para evitar faltas e retrabalho.',
      },
      EN: {
        shortFilterLabel: 'Beauty',
        title: 'Beauty, Aesthetics & Grooming',
        subtitle: 'Branded 24/7 online scheduling tailored to cut no-shows and manual texting.',
      },
      ES: {
        shortFilterLabel: 'Belleza',
        title: 'Belleza, Estética y Bienestar',
        subtitle: 'Agenda online a medida con tu marca para reducir ausencias y mensajes manuales.',
      },
    },
  },
  {
    id: 'turismo',
    copy: {
      PT: {
        shortFilterLabel: 'Turismo',
        title: 'Turismo, Hospedagem & Viagens',
        subtitle: 'Soluções para locação de temporada e agências de turismo oferecerem autonomia aos viajantes.',
      },
      EN: {
        shortFilterLabel: 'Tourism',
        title: 'Tourism, Vacation Rentals & Travel',
        subtitle: 'Tools for vacation rental hosts and tour agencies to streamline bookings and trips.',
      },
      ES: {
        shortFilterLabel: 'Turismo',
        title: 'Turismo, Alquiler Temporario y Viajes',
        subtitle: 'Soluciones para anfitriones de temporada y agencias de viaje sin comisiones extra.',
      },
    },
  },
  {
    id: 'fluxo-varejo',
    copy: {
      PT: {
        shortFilterLabel: 'Atendimento',
        title: 'Atendimento, Fluxo & Varejo',
        subtitle: 'Organize serviços, valores e pré-agendamentos em um único link ou profissionalize sua vitrine.',
      },
      EN: {
        shortFilterLabel: 'Retail & Flow',
        title: 'Service Flow & Curated Retail',
        subtitle: 'Centralize service pricing, pre-bookings, and curated boutique catalogs in one place.',
      },
      ES: {
        shortFilterLabel: 'Atención',
        title: 'Flujo de Atención y Comercio',
        subtitle: 'Centraliza servicios, tarifas y pre-reservas en un solo enlace o impulsa tu tienda.',
      },
    },
  },
  {
    id: 'neurodiversidade',
    copy: {
      PT: {
        shortFilterLabel: 'Educação',
        title: 'Educação, Cuidado & Neurodiversidade',
        subtitle: 'Tecnologia sensível, acessível e acolhedora para profissionais, escolas e famílias atípicas.',
      },
      EN: {
        shortFilterLabel: 'Education',
        title: 'Care, Education & Neurodiversity',
        subtitle: 'Thoughtful, sensory-friendly tools built for specialists, schools, and atypical families.',
      },
      ES: {
        shortFilterLabel: 'Educación',
        title: 'Educación, Cuidado y Neurodiversidad',
        subtitle: 'Tecnología sensible y organizada para especialistas, escuelas y familias atípicas.',
      },
    },
  },
  {
    id: 'sob-medida',
    copy: {
      PT: {
        shortFilterLabel: 'Sob Medida',
        title: 'Desenvolvimento Sob Medida',
        subtitle: 'Aplicativos web, sistemas exclusivos e websites institucionais criados do zero para você.',
      },
      EN: {
        shortFilterLabel: 'Custom Built',
        title: 'Custom Software & Websites',
        subtitle: 'Bespoke web apps, internal systems, and institutional websites crafted from scratch.',
      },
      ES: {
        shortFilterLabel: 'A Medida',
        title: 'Desarrollo a Medida',
        subtitle: 'Aplicaciones web, sistemas exclusivos y sitios institucionales creados desde cero.',
      },
    },
  },
];

export const PORTFOLIO_PRODUCTS: PortfolioProductItem[] = [
  // 1. GASTRONOMIA
  {
    id: 'easy-menu',
    nicheId: 'gastronomia',
    imageUrl: BRAND_MEDIA.nicheEasyMenu,
    demoUrl: 'https://egn-chefgabipaludoasaas.vercel.app/',
    diagnosticSegmentId: '1',
    iconKey: 'menu',
    copy: {
      PT: {
        name: 'Easy Menu',
        nicheLabel: 'Gastronomia',
        tagline: 'Cardápio inteligente para marmitarias, meal preps, lanches e doces sem comissão por vendas.',
        badgeText: 'Marmitarias & Pedidos Diretos',
        summaryTitle: 'Cardápio Inteligente para Marmitarias, Meal Preps & Alimentação',
        description:
          'A solução ideal para negócios de alimentação saudável, marmitas e refeições planejadas — e também para quem vende doces, salgados, lanches ou produtos artesanais — organizarem o recebimento de pedidos de forma limpa, profissional e sem comissões por vendas.',
        details: [
          'Organização de cardápios para marmitas, meal preps e refeições planejadas',
          'Escolha simples de tamanhos, opções, porções e acompanhamentos',
          'Agendamento e controle de entregas programadas com fila direta',
          'Organização limpa de pedidos via WhatsApp com 100% do lucro para você',
        ],
        highlightCallout: {
          title: '100% do Lucro é Seu',
          subtitle: 'Conecte-se direto com o cliente pelo painel de expedição ou WhatsApp, eliminando áudios longos e taxas de marketplaces.',
        },
        practicalExamplesTitle: 'O que o Easy Menu faz pelo seu negócio na prática:',
        practicalExamples: [
          {
            title: 'Foco em Marmitarias, Meal Preps & Pratos',
            description:
              'A estrutura ideal para quem vende marmitas diárias, congelados, planos semanais de alimentação, além de doces, salgados e lanches com cardápio enxuto e objetivo.',
          },
          {
            title: 'Montagem Livre de Pratos & Opções',
            description:
              'Seu cliente monta a marmita ou pedido escolhendo os acompanhamentos, tamanhos e porções ideais sem complicação e sem margem para erros.',
          },
          {
            title: 'Logística de Encomendas & Expedição',
            description:
              'Organize a produção e as entregas da semana sabendo exatamente o que foi agendado, atualize a disponibilidade dos itens em segundos e monitore pedidos direto no painel.',
          },
        ],
        idealFor: 'Marmitarias, meal preps, alimentação saudável, cafeterias, docerias, lanchonetes e produtores artesanais.',
      },
      EN: {
        name: 'Easy Menu',
        nicheLabel: 'Food & Dining',
        tagline: 'Smart ordering menu for meal preps, kitchens, cafés, and artisanal food with 0% commission.',
        badgeText: 'Meal Preps & Direct Orders',
        summaryTitle: 'Smart Menu for Meal Preps, Prepared Kitchens & Direct Food Orders',
        description:
          'Built for meal prep brands, healthy kitchens, cafés, and artisan food makers to showcase menus and receive structured orders cleanly without marketplace commission cuts.',
        details: [
          'Organized menus for meal preps, daily bowls, and weekly food plans',
          'Simple customer selection of sizes, proteins, sides, and custom options',
          'Scheduled delivery & pickup windows with a live dispatch overview',
          'Clean WhatsApp or direct order intake keeping 100% of every sale',
        ],
        highlightCallout: {
          title: 'Zero Commission Per Sale',
          subtitle: 'Eliminate messy voice notes and marketplace markups while receiving clear, ready-to-prep orders directly from customers.',
        },
        practicalExamplesTitle: 'What Easy Menu does for your food business in practice:',
        practicalExamples: [
          {
            title: 'Built for Meal Preps & Focused Kitchens',
            description:
              'Ideal layout whether you run weekly meal prep subscriptions, frozen healthy meals, daily lunchboxes, cafés, or sweet & savory grab-and-go menus.',
          },
          {
            title: 'Error-Free Plate Customization',
            description:
              'Customers assemble their meals or food boxes selecting exact portions, sides, and substitutions effortlessly without texting confusion.',
          },
          {
            title: 'Weekly Production & Dispatch Flow',
            description:
              'Track scheduled orders across the week, toggle sold-out items in seconds, and keep kitchen prep and deliveries running on schedule.',
          },
        ],
        idealFor: 'Meal prep kitchens, healthy food brands, artisan bakers, cafés, and local restaurants.',
      },
      ES: {
        name: 'Easy Menu',
        nicheLabel: 'Gastronomía',
        tagline: 'Menú inteligente para viandas, meal preps, snacks y cocina artesanal sin comisiones.',
        badgeText: 'Viandas y Pedidos Directos',
        summaryTitle: 'Menú Inteligente para Viandas, Meal Preps y Alimentación',
        description:
          'La solución ideal para negocios de alimentación saludable, viandas planificadas, dulces, snacks o productos artesanales que quieren organizar pedidos de forma limpia, profesional y sin comisiones por venta.',
        details: [
          'Organización clara de menús para viandas, meal preps y comidas diarias',
          'Selección simple de tamaños, porciones, guarniciones y variantes',
          'Programación y control de entregas agendadas durante la semana',
          'Recepción ordenada por WhatsApp o panel conservando el 100% de tu ganancia',
        ],
        highlightCallout: {
          title: '100% Sin Comisiones',
          subtitle: 'Conéctate directo con tu cliente sin audios confusos ni porcentajes retenidos por apps de terceros.',
        },
        practicalExamplesTitle: 'Qué hace Easy Menu por tu negocio en la práctica:',
        practicalExamples: [
          {
            title: 'Enfoque en Viandas y Planes Semanales',
            description:
              'Estructura ideal para viandas diarias, congelados, planes semanales saludables o menús enfocados en dulces, snacks y comida artesanal.',
          },
          {
            title: 'Armado Libre de Platos',
            description:
              'Tu cliente arma su vianda o pedido eligiendo acompañamientos y porciones exactas sin errores ni idas y vueltas.',
          },
          {
            title: 'Logística de Producción y Entregas',
            description:
              'Organiza la cocina y las entregas de la semana sabiendo exactamente qué está programado y actualiza el stock disponible en segundos.',
          },
        ],
        idealFor: 'Cocinas de viandas, meal preps, cafeterías, emprendimientos dulces y comida artesanal.',
      },
    },
  },
  {
    id: 'easy-cake-menu',
    nicheId: 'gastronomia',
    imageUrl: BRAND_MEDIA.nicheEasyCake,
    demoUrl: 'https://appandreiacakessimulacao.vercel.app/',
    diagnosticSegmentId: '1',
    iconKey: 'cake',
    copy: {
      PT: {
        name: 'Easy Cake Menu',
        nicheLabel: 'Confeitaria',
        tagline: 'Cardápio exclusivo para confeitarias e doces sob medida com montagem passo a passo.',
        badgeText: 'Encomendas Sob Medida',
        summaryTitle: 'Cardápio Exclusivo para Confeitarias & Doces Sob Medida',
        description:
          'Modernize as encomendas da sua confeitaria. Um cardápio inteligente para receber pedidos complexos e personalizados de forma limpa e organizada.',
        details: [
          'Montagem guiada de bolos de festa passo a passo',
          'Organização de encomendas por datas de entrega',
          'Vitrine fotográfica premium para bolos e kits',
          'Padronização de tamanhos, recheios, coberturas e adicionais sem ruído',
        ],
        practicalExamplesTitle: 'O que o Easy Cake Menu faz pelo seu negócio na prática:',
        practicalExamples: [
          {
            title: 'Organização de Encomendas Customizadas',
            description:
              'Perfeito para confeitarias e doceiras que trabalham com produtos personalizados. Seu cliente escolhe o tamanho, recheio e cobertura de forma guiada e sem erros.',
          },
          {
            title: 'Planejamento de Produção & Datas Festivas',
            description:
              'Centralize as ordens de pedidos por datas de entrega. Saiba exatamente o que precisa ser produzido para o final de semana ou feriados importantes com total antecedência.',
          },
          {
            title: 'Vitrine Fotográfica Premium',
            description:
              'Exiba seus bolos de festa, doces finos e kits de forma altamente visual, valorizando o seu trabalho artesanal e facilitando a escolha do cliente.',
          },
        ],
        idealFor: 'Confeitarias artesanais, cake designers, docerias e ateliês de bolos.',
      },
      EN: {
        name: 'Easy Cake Menu',
        nicheLabel: 'Bakery & Cakes',
        tagline: 'Exclusive step-by-step configurator and photo showcase for custom cakes & desserts.',
        badgeText: 'Custom Orders',
        summaryTitle: 'Exclusive Digital Menu for Custom Bakeries & Pastry Studios',
        description:
          'Modernize custom orders at your bakery. A smart menu built to capture detailed, personalized cake and dessert requests cleanly without lengthy DMs.',
        details: [
          'Step-by-step guided party cake & dessert builder',
          'Order organization grouped cleanly by pickup or delivery dates',
          'Premium photographic showcase for celebration cakes and gift boxes',
          'Clear sizing, sponge, filling, and frosting rules for zero confusion',
        ],
        practicalExamplesTitle: 'What Easy Cake Menu does for your bakery in practice:',
        practicalExamples: [
          {
            title: 'Structured Custom Orders',
            description:
              'Perfect for bakeries and pastry artists taking bespoke requests: clients pick size, filling, and frosting step by step without guesswork.',
          },
          {
            title: 'Production & Holiday Calendar Planning',
            description:
              'Centralize incoming orders by delivery date so you know exactly what needs baking ahead of weekends and peak holidays.',
          },
          {
            title: 'Premium Visual Showcase',
            description:
              'Display celebration cakes, fine sweets, and party kits in an editorial gallery that highlights your craftsmanship and simplifies selection.',
          },
        ],
        idealFor: 'Artisan bakeries, cake designers, pastry chefs, and dessert boutiques.',
      },
      ES: {
        name: 'Easy Cake Menu',
        nicheLabel: 'Repostería',
        tagline: 'Menú exclusivo para pastelerías con armado guiado de tortas y organización por fechas.',
        badgeText: 'Pedidos a Medida',
        summaryTitle: 'Menú Exclusivo para Pastelerías y Dulces a Medida',
        description:
          'Moderniza los encargos de tu pastelería. Un menú inteligente diseñado para recibir pedidos complejos y personalizados de forma ordenada y sin errores.',
        details: [
          'Armado guiado de tortas de celebración paso a paso',
          'Organización de encargos por fechas de entrega',
          'Vitrina fotográfica cuidada para tortas y cajas de regalo',
          'Selección clara de porciones, bizcochos, rellenos y coberturas',
        ],
        practicalExamplesTitle: 'Qué hace Easy Cake Menu por tu negocio en la práctica:',
        practicalExamples: [
          {
            title: 'Organización de Pedidos Personalizados',
            description:
              'Ideal para reposterías con producción artesanal: tu cliente elige tamaño, relleno y cobertura de forma guiada y precisa.',
          },
          {
            title: 'Planificación de Producción y Fechas Festivas',
            description:
              'Centraliza cada orden por fecha de entrega para saber exactamente qué producir cada fin de semana o feriado con anticipación.',
          },
          {
            title: 'Vitrina Fotográfica Premium',
            description:
              'Exhibe tus tortas, mesas dulces y kits con fotografía cuidada, poniendo en valor tu trabajo artesanal.',
          },
        ],
        idealFor: 'Pastelerías artesanales, reposterías y emprendimientos dulces.',
      },
    },
  },
  {
    id: 'easy-kioski-pos',
    nicheId: 'gastronomia',
    imageUrl: BRAND_MEDIA.nicheEasyKioski,
    demoUrl: 'https://easykioskiblack.vercel.app/#/order',
    diagnosticSegmentId: '1',
    iconKey: 'kioski',
    copy: {
      PT: {
        name: 'POS de Autoatendimento Easy Kioski',
        nicheLabel: 'Eventos & Food Trucks',
        tagline: 'Totem de autoatendimento e caixa rápido para feiras de rua, eventos e balcões.',
        badgeText: 'Alto Fluxo & Menores Taxas',
        summaryTitle: 'Agilidade extrema para filas em feiras, food trucks e lojas rápidas',
        description:
          'Nosso sistema próprio de autoatendimento e ponto de venda (POS). O cliente faz o pedido direto no tablet ou o atendente fecha no caixa em segundos, enviando direto para a tela de preparo com as menores taxas de integração de cartão do mercado.',
        details: [
          'Modo Autoatendimento (Kiosk) ou Modo Caixa Rápido para operador',
          'Fila de pedidos ao vivo para preparo na hora em food trucks e feiras',
          'Integração direta com gateways de pagamento sem taxas abusivas de intermediários',
          'Funciona em tablets e celulares com a identidade completa da sua marca',
        ],
        highlightCallout: {
          title: 'Menores Taxas de Integração',
          subtitle: 'Projetado para alta rotatividade presencial sem prender você a comissões pesadas por transação.',
        },
        idealFor: 'Food trucks, feiras de rua, farmers markets, festivais, cafés e lojas ágeis.',
      },
      EN: {
        name: 'Easy Kioski Self-Service POS',
        nicheLabel: 'Events & Food Trucks',
        tagline: 'Fast self-service kiosk and counter POS for street fairs, events, and trucks.',
        badgeText: 'High-Traffic & Low Fees',
        summaryTitle: 'Eliminate lines at street fairs, food trucks, and busy counters',
        description:
          'Our custom self-service kiosk and POS built for speed: customers order themselves on a tablet or staff ring up sales in seconds, pushing tickets straight to prep while minimizing card integration fees.',
        details: [
          'Dual Kiosk self-service mode and rapid cashier counter mode',
          'Live prep queue engineered for made-to-order food trucks & fairs',
          'Direct payment integration without third-party markup fees',
          'Runs cleanly on tablets and mobile devices with your full branding',
        ],
        highlightCallout: {
          title: 'Lower Card Integration Fees',
          subtitle: 'Built for high-volume in-person events without hefty middleman per-order markups.',
        },
        idealFor: 'Food trucks, street fairs, farmers’ markets, cafés, and pop-up events.',
      },
      ES: {
        name: 'POS Autoservicio Easy Kioski',
        nicheLabel: 'Eventos y Food Trucks',
        tagline: 'Tótem de autoservicio y caja rápida para ferias, eventos y mostradores.',
        badgeText: 'Alto Flujo y Bajas Tasas',
        summaryTitle: 'Máxima velocidad de atención en ferias, food trucks y locales',
        description:
          'Nuestro sistema propio de autoservicio y punto de venta (POS). El cliente pide desde la tablet o el cajero cobra en segundos enviando el pedido a cocina con las menores tasas de integración de tarjetas.',
        details: [
          'Modo Autoservicio (Kiosko) o Caja Rápida para operador',
          'Cola de pedidos en vivo para preparación al instante',
          'Integración directa de pagos sin sobreprecios de intermediarios',
          'Adaptable a tablets y móviles con la estética de tu marca',
        ],
        highlightCallout: {
          title: 'Menores Tasas de Integración',
          subtitle: 'Diseñado para eventos y ventas presenciales rápidas cuidando cada punto de tu margen.',
        },
        idealFor: 'Food trucks, ferias callejeras, eventos, cafeterías y mostradores.',
      },
    },
  },

  // 2. BELEZA
  {
    id: 'easy-beauty',
    nicheId: 'beleza',
    imageUrl: BRAND_MEDIA.productBeautyStudio,
    demoUrl: 'https://easybeauty.vercel.app/',
    diagnosticSegmentId: '2',
    iconKey: 'beauty',
    copy: {
      PT: {
        name: 'Easy Beauty',
        nicheLabel: 'Clínicas de Estética & Salões',
        tagline: 'Organize sua equipe, combine múltiplos serviços em um só fluxo e elimine conflitos de agenda.',
        badgeText: 'Estética & Salões',
        summaryTitle: 'Sistemas para Clínicas de Estética & Salões de Beleza',
        description:
          'Organize sua equipe, combine múltiplos serviços em um só fluxo e elimine os erros de agendamento cruzado com um painel totalmente automatizado.',
        details: [
          'Agendamento inteligente multitela',
          'Controle de pacotes de tratamento e sessões',
          'Confirmação por WhatsApp em 1 clique',
          'Histórico individualizado de serviços por especialista',
        ],
        highlightCallout: {
          title: 'Disponibilidade em Tempo Real',
          subtitle: 'Sem vaivém de mensagens. O cliente vê, escolhe e agenda de forma 100% autônoma.',
        },
        practicalExamplesTitle: 'O que o Easy Beauty faz pelo seu salão ou clínica na prática:',
        practicalExamples: [
          {
            title: 'Múltiplos Serviços no Mesmo Fluxo',
            description:
              'Seu cliente pode agendar com profissionais diferentes para serviços distintos em uma única sessão. O sistema cruza os horários automaticamente, organizando o dia da sua equipe sem conflito de horários.',
          },
          {
            title: 'Controle de Janelas e Encaixes',
            description:
              'Autonomia para o seu time aproveitar cada minuto. Se um procedimento longo tem um tempo de pausa, o próprio profissional pode liberar esse intervalo específico no sistema para que outro cliente faça um agendamento rápido.',
          },
          {
            title: 'Customização Absoluta',
            description:
              'Regras de horários, pacotes de sessões e tratamentos adaptados exatamente à dinâmica da sua equipe.',
          },
        ],
        idealFor: 'Clínicas de estética, salões de beleza multidisciplinares, spas e estúdios integrados.',
      },
      EN: {
        name: 'Easy Beauty',
        nicheLabel: 'Aesthetics & Beauty Salons',
        tagline: 'Coordinate your team, combine multi-service sessions, and eliminate schedule conflicts.',
        badgeText: 'Salons & Clinics',
        summaryTitle: 'Smart Systems for Aesthetic Clinics & Beauty Salons',
        description:
          'Organize your specialists, combine multiple treatments into a single booking flow, and eliminate overlapping schedule errors with an automated management panel.',
        details: [
          'Smart multi-specialist and multi-room scheduling',
          'Treatment package and remaining-session tracking',
          'One-click WhatsApp confirmation and reminders',
          'Individualized client service history per specialist',
        ],
        highlightCallout: {
          title: 'Real-Time Availability',
          subtitle: 'No endless texting back and forth. Clients see real openings, select treatments, and book autonomously.',
        },
        practicalExamplesTitle: 'What Easy Beauty does for your salon or clinic in practice:',
        practicalExamples: [
          {
            title: 'Multiple Services in One Seamless Flow',
            description:
              'Clients can book different specialists for combined treatments in a single visit while the system automatically syncs calendars with zero overlap.',
          },
          {
            title: 'Processing-Gap & Quick-Slot Control',
            description:
              'When a longer procedure has processing or pause windows, specialists can open that exact interval so another client fills a quick appointment.',
          },
          {
            title: 'Complete Team Customization',
            description:
              'Scheduling rules, session packages, and treatment protocols tailored to match exactly how your staff operates.',
          },
        ],
        idealFor: 'Aesthetic clinics, full-service beauty salons, med-spas, and multi-specialist studios.',
      },
      ES: {
        name: 'Easy Beauty',
        nicheLabel: 'Estética y Salones de Belleza',
        tagline: 'Organiza tu equipo, combina múltiples servicios en un flujo y elimina choques de agenda.',
        badgeText: 'Estética y Salones',
        summaryTitle: 'Sistemas para Clínicas de Estética y Salones de Belleza',
        description:
          'Organiza a tu equipo, combina múltiples servicios en una sola reserva y elimina los errores de agenda cruzada con un panel totalmente automatizado.',
        details: [
          'Agenda inteligente multipantalla y por especialista',
          'Control de paquetes de tratamientos y sesiones',
          'Confirmación por WhatsApp en 1 clic',
          'Historial individualizado de servicios por profesional',
        ],
        highlightCallout: {
          title: 'Disponibilidad en Tiempo Real',
          subtitle: 'Sin idas y vueltas de mensajes. El cliente ve, elige y agenda de manera 100% autónoma.',
        },
        practicalExamplesTitle: 'Qué hace Easy Beauty por tu salón o clínica en la práctica:',
        practicalExamples: [
          {
            title: 'Múltiples Servicios en el Mismo Flujo',
            description:
              'Tu cliente puede agendar con distintos profesionales en una misma visita mientras el sistema cruza los horarios sin superposiciones.',
          },
          {
            title: 'Control de Pausas y Espacios Libres',
            description:
              'Si un tratamiento largo tiene una pausa, el especialista puede habilitar ese intervalo específico para que otro cliente reserve un turno rápido.',
          },
          {
            title: 'Personalización Absoluta',
            description:
              'Reglas de horarios, paquetes de sesiones y tratamientos adaptados exactamente a la dinámica de tu equipo.',
          },
        ],
        idealFor: 'Clínicas de estética, salones integrales, spas y centros de bienestar.',
      },
    },
  },
  {
    id: 'easy-barber',
    nicheId: 'beleza',
    imageUrl: BRAND_MEDIA.nicheEasyBarber,
    demoUrl: 'https://easybarber-phi.vercel.app/',
    diagnosticSegmentId: '2',
    iconKey: 'barber',
    copy: {
      PT: {
        name: 'Easy Barber',
        nicheLabel: 'Barbearia',
        tagline: 'Centralize a agenda, fila dinâmica e barbeiros em um app próprio disponível 24/7.',
        badgeText: 'Agenda & Fila 24/7',
        summaryTitle: 'Gestão Descomplicada para Barbearias',
        description:
          'Centralize a agenda da sua barbearia e otimize o tempo dos profissionais. Seus clientes agendam em segundos e seu time acompanha tudo em tempo real, sem complicação.',
        details: [
          'Painel de fila dinâmica ou agendamento convencional',
          'Escolha de barbeiro preferido pelo cliente',
          'Menu digital de serviços, cortes e barbas personalizados',
          'Controle individual de horários por profissional',
        ],
        highlightCallout: {
          title: 'Disponibilidade 24/7',
          subtitle: 'Seu cliente escolhe o dia, o horário e o barbeiro de forma 100% autônoma, mesmo fora do horário comercial.',
        },
        practicalExamplesTitle: 'O que o Easy Barber faz pela sua barbearia na prática:',
        practicalExamples: [
          {
            title: 'Fim dos Gargalos de Finais de Semana',
            description:
              'Seus clientes agendam o horário com antecedência e escolhem o barbeiro preferido direto no app. Acabe com as filas de espera físicas e a perda de clientes por demora no atendimento.',
          },
          {
            title: 'Gestão de Profissionais Independente',
            description:
              'Cada barbeiro da sua equipe pode ter seu próprio painel de controle e horários conciliados, permitindo que a barbearia rode de forma organizada sem que você precise gerenciar mensagens manualmente.',
          },
          {
            title: 'Controle de Retornos Facilitado',
            description:
              'Monitore o ciclo médio de corte de cabelo e barba dos seus clientes e utilize os filtros para lembrar quem já está na hora de retornar, otimizando a organização da sua barbearia.',
          },
        ],
        idealFor: 'Barbearias clássicas, modernas e estúdios de cuidados masculinos.',
      },
      EN: {
        name: 'Easy Barber',
        nicheLabel: 'Barbershop',
        tagline: 'Centralize appointments, walk-in queue, and independent barber schedules 24/7.',
        badgeText: '24/7 Booking & Queue',
        summaryTitle: 'Effortless Management Built for Modern Barbershops',
        description:
          'Centralize your barbershop calendar and maximize every chair’s time. Clients book their preferred barber and service in seconds while your team stays synced live.',
        details: [
          'Dynamic walk-in queue mode or scheduled appointment calendar',
          'Direct preferred-barber selection for every client',
          'Custom digital menu for cuts, fades, beard trims, and combos',
          'Independent schedule & break controls per barber',
        ],
        highlightCallout: {
          title: '24/7 Self-Service Booking',
          subtitle: 'Clients pick their day, slot, and barber autonomously—even late at night or outside shop hours.',
        },
        practicalExamplesTitle: 'What Easy Barber does for your shop in practice:',
        practicalExamples: [
          {
            title: 'No More Weekend Bottlenecks',
            description:
              'Clients book slots ahead and select their barber right in the app—eliminating crowded lobby waits and walk-aways.',
          },
          {
            title: 'Independent Barber Panels',
            description:
              'Each barber gets their own synchronized schedule and workspace, keeping the whole shop organized without manual admin.',
          },
          {
            title: 'Smart Haircut Return Reminders',
            description:
              'Track average cut-and-beard cycles and spot regular clients ready for their next trim to keep chairs consistently booked.',
          },
        ],
        idealFor: 'Independent barbershops, multi-chair studios, and men’s grooming lounges.',
      },
      ES: {
        name: 'Easy Barber',
        nicheLabel: 'Barbería',
        tagline: 'Centraliza turnos, fila dinámica y barberos en tu propia app disponible 24/7.',
        badgeText: 'Agenda y Fila 24/7',
        summaryTitle: 'Gestión Simple para Barberías Modernas',
        description:
          'Centraliza la agenda de tu barbería y optimiza el tiempo de cada profesional. Tus clientes reservan en segundos y tu equipo ve todo en tiempo real sin complicaciones.',
        details: [
          'Panel de fila dinámica o agenda tradicional de turnos',
          'Elección directa del barbero preferido por el cliente',
          'Menú digital de cortes, barbas y combos personalizados',
          'Control individual de horarios por profesional',
        ],
        highlightCallout: {
          title: 'Disponibilidad 24/7',
          subtitle: 'Tu cliente elige día, horario y barbero de forma 100% autónoma, incluso fuera del horario comercial.',
        },
        practicalExamplesTitle: 'Qué hace Easy Barber por tu barbería en la práctica:',
        practicalExamples: [
          {
            title: 'Fin de las Demoras de Fin de Semana',
            description:
              'Tus clientes reservan con anticipación y eligen su barbero favorito directo en la app, eliminando esperas físicas innecesarias.',
          },
          {
            title: 'Gestión Independiente por Barbero',
            description:
              'Cada profesional cuenta con su propio panel y horarios conciliados para que la barbería funcione ordenada sin coordinar mensajes a mano.',
          },
          {
            title: 'Control de Regresos Facilitado',
            description:
              'Haz seguimiento del ciclo habitual de corte y barba de tus clientes para recordarles cuando es momento de volver.',
          },
        ],
        idealFor: 'Barberías independientes y estudios de cuidado masculino.',
      },
    },
  },
  {
    id: 'easy-nails',
    nicheId: 'beleza',
    imageUrl: BRAND_MEDIA.nicheEasyNails,
    demoUrl: 'https://easynails.vercel.app/',
    diagnosticSegmentId: '2',
    iconKey: 'nails',
    copy: {
      PT: {
        name: 'Easy Nails',
        nicheLabel: 'Nail Designers & Esmalterias',
        tagline: 'Menu de técnicas, ficha de anamnese, prazo de manutenção e WhatsApp em 1 clique.',
        badgeText: 'Agenda & Retornos',
        summaryTitle: 'Gestão Descomplicada para Nail Designers',
        description:
          'Desenvolvido especificamente para a rotina de Nail Designers. Centralize o controle dos seus atendimentos, otimize seu tempo e ofereça uma experiência de agendamento rápida e moderna para suas clientes.',
        details: [
          'Menu digital de técnicas e procedimentos personalizados',
          'Ficha de anamnese digital integrada ao perfil da cliente',
          'Controle inteligente de prazos para manutenção',
          'Histórico completo de atendimentos por cliente',
        ],
        highlightCallout: {
          title: 'Sua Agenda Organizada',
          subtitle: 'Menos tempo trocando mensagens, mais tempo focada nos seus atendimentos.',
        },
        practicalExamplesTitle: 'O que o Easy Nails faz pela sua rotina na prática:',
        practicalExamples: [
          {
            title: 'Filtro de Clientes para Retorno',
            description:
              'Monitore o tempo desde a última aplicação. Configure o período recomendado para a manutenção e localize rapidamente quem já precisa agendar a próxima sessão, facilitando o seu pós-atendimento.',
          },
          {
            title: 'Comunicação Direta em 1 Clique',
            description:
              'Sem taxas abusivas de disparo automatizado. Você tem um canal direto dentro do app para acionar o WhatsApp/SMS e enviar os alertas de horários ou manutenções, mantendo seus custos 100% fixos.',
          },
          {
            title: 'Tabela de Serviços Personalizada',
            description:
              'Apresente seus serviços de forma profissional. Suas clientes visualizam o menu de opções disponíveis, entendem os valores e selecionam o procedimento correto no momento do agendamento.',
          },
        ],
        idealFor: 'Nail designers, esmalterias, manicures e estúdios de nail art.',
      },
      EN: {
        name: 'Easy Nails',
        nicheLabel: 'Nail Studio',
        tagline: 'Custom service menu, digital intake profile, refill tracking, and 1-click follow-ups.',
        badgeText: 'Studio & Refills',
        summaryTitle: 'Streamlined Studio Management for Nail Designers',
        description:
          'Built specifically around a nail artist’s daily workflow. Centralize client records, track refill cycles, and deliver fast modern booking without inbox overwhelm.',
        details: [
          'Custom digital menu of nail techniques and procedures',
          'Digital intake & preference profile saved per client',
          'Smart refill and maintenance cycle tracking',
          'Full appointment history linked to each client',
        ],
        highlightCallout: {
          title: 'Your Calendar Organized',
          subtitle: 'Less time replying to scattered messages, more focused hours at your nail table.',
        },
        practicalExamplesTitle: 'What Easy Nails does for your daily routine in practice:',
        practicalExamples: [
          {
            title: 'Smart Refill Follow-Up Filter',
            description:
              'Set recommended weeks between gel or acrylic sets and instantly spot clients due for their next fill so you can rebook proactively.',
          },
          {
            title: 'Direct 1-Click Client Outreach',
            description:
              'Avoid per-message automation fees: launch WhatsApp or SMS right from the client card to send reminders at zero extra cost.',
          },
          {
            title: 'Clear Custom Service Menu',
            description:
              'Clients browse techniques, understand exact pricing and durations, and choose the right procedure when booking.',
          },
        ],
        idealFor: 'Nail designers, manicure specialists, and luxury nail bars.',
      },
      ES: {
        name: 'Easy Nails',
        nicheLabel: 'Estudio de Uñas',
        tagline: 'Menú de técnicas, ficha de anamnesis, control de service y contacto directo en 1 clic.',
        badgeText: 'Agenda y Mantenimiento',
        summaryTitle: 'Gestión Simple para Nail Designers y Salones de Uñas',
        description:
          'Diseñado específicamente para la rutina de Nail Designers. Centraliza tus turnos, optimiza tu tiempo y ofrece una experiencia de reserva ágil y cuidada.',
        details: [
          'Menú digital de técnicas y procedimientos personalizados',
          'Ficha de anamnesis digital integrada al perfil de cada clienta',
          'Control inteligente de plazos para mantenimiento y service',
          'Historial completo de visitas por clienta',
        ],
        highlightCallout: {
          title: 'Tu Agenda Organizada',
          subtitle: 'Menos tiempo respondiendo mensajes, más tiempo dedicada a tus diseños y clientas.',
        },
        practicalExamplesTitle: 'Qué hace Easy Nails por tu rutina en la práctica:',
        practicalExamples: [
          {
            title: 'Filtro de Clientas para Regreso',
            description:
              'Monitorea los días desde la última aplicación e identifica al instante quién necesita agendar su próximo mantenimiento.',
          },
          {
            title: 'Comunicación Directa en 1 Clic',
            description:
              'Sin tarifas extra por envíos automáticos: abre WhatsApp o SMS en 1 clic para enviar recordatorios manteniendo costos fijos.',
          },
          {
            title: 'Tabla de Servicios Personalizada',
            description:
              'Presenta técnicas, valores y duraciones con claridad para que cada clienta elija el servicio correcto al reservar.',
          },
        ],
        idealFor: 'Nail designers, manicuras y estudios de uñas.',
      },
    },
  },
  {
    id: 'easy-waxing',
    nicheId: 'beleza',
    imageUrl: BRAND_MEDIA.nicheEasyWaxing,
    demoUrl: 'https://easywaxing.vercel.app/',
    diagnosticSegmentId: '2',
    iconKey: 'waxing',
    copy: {
      PT: {
        name: 'Easy Waxing',
        nicheLabel: 'Depilação & Estética',
        tagline: 'Controle de salas e macas, ficha de sensibilidade e filtro inteligente de próxima sessão.',
        badgeText: 'Salas, Macas & Retornos',
        summaryTitle: 'Agendamento Eficiente para Depilação & Bem-Estar',
        description:
          'Desenvolvido sob medida para clínicas e estúdios de depilação organizarem o fluxo de atendimentos diários, dando total autonomia para os clientes agendarem seus próprios horários e pacotes.',
        details: [
          'Controle inteligente de salas e macas de depilação',
          'Filtro de retorno e acompanhamento de crescimento do pelo',
          'Ficha de anamnese digital com histórico de sensibilidade',
          'Menu digital de áreas, pacotes e métodos de depilação',
        ],
        practicalExamplesTitle: 'O que o Easy Waxing faz pelo seu negócio na prática:',
        practicalExamples: [
          {
            title: 'Otimização de Salas e Macas',
            description:
              'Monitore a ocupação dos seus espaços de atendimento em tempo real. Evite salas ociosas, gerencie os horários da sua equipe e garanta um fluxo dinâmico sem atrasos para as clientes.',
          },
          {
            title: 'Histórico & Ficha de Atendimento',
            description:
              'Espaço centralizado para registrar as especificidades de cada cliente (como sensibilidade na pele ou tipo de cera utilizado), garantindo um atendimento seguro e padronizado.',
          },
          {
            title: 'Filtro de Próxima Sessão',
            description:
              'Localize facilmente no painel quais clientes estão no período ideal de crescimento do pelo para a próxima depilação. Com um clique, você acessa o contato delas para sugerir o agendamento e manter a agenda sempre cheia.',
          },
        ],
        idealFor: 'Estúdios de depilação (waxing studios), clínicas de estética e laser.',
      },
      EN: {
        name: 'Easy Waxing',
        nicheLabel: 'Waxing Studio',
        tagline: 'Room & bed occupancy, skin-sensitivity charts, and next-session return filters.',
        badgeText: 'Rooms & Client Care',
        summaryTitle: 'Efficient Scheduling for Waxing Studios & Wellness Clinics',
        description:
          'Tailored for waxing clinics and studios to streamline daily treatments while giving clients complete freedom to book areas and packages anytime.',
        details: [
          'Smart tracking of treatment rooms and waxing beds',
          'Hair-growth cycle and return timing filter',
          'Digital intake chart logging skin sensitivity & wax preferences',
          'Interactive menu of body zones, packages, and waxing methods',
        ],
        practicalExamplesTitle: 'What Easy Waxing does for your studio in practice:',
        practicalExamples: [
          {
            title: 'Treatment Room & Bed Optimization',
            description:
              'Monitor room occupancy live, prevent idle time between sessions, and keep specialists moving on schedule without lobby bottlenecks.',
          },
          {
            title: 'Client Chart & Sensitivity History',
            description:
              'Log skin sensitivity, preferred wax formulas, and reactions in one secure place so every esthetician delivers consistent care.',
          },
          {
            title: 'Next-Session Return Filter',
            description:
              'Spot clients entering the ideal hair-growth window for their next wax and open their contact in one click to keep your calendar full.',
          },
        ],
        idealFor: 'Waxing studios, sugaring boutiques, laser & body esthetics.',
      },
      ES: {
        name: 'Easy Waxing',
        nicheLabel: 'Depilación y Estética',
        tagline: 'Control de cabinas y camillas, ficha de sensibilidad y filtro de próxima sesión.',
        badgeText: 'Cabinas y Fidelidad',
        summaryTitle: 'Agenda Eficiente para Depilación y Bienestar',
        description:
          'Diseñado a medida para clínicas y estudios de depilación que buscan ordenar su flujo diario y dar autonomía total a cada cliente al reservar turnos y paquetes.',
        details: [
          'Control inteligente de cabinas y camillas de atención',
          'Filtro de regreso y seguimiento del crecimiento del vello',
          'Ficha digital de anamnesis con historial de sensibilidad',
          'Menú digital de zonas, paquetes y métodos de depilación',
        ],
        practicalExamplesTitle: 'Qué hace Easy Waxing por tu negocio en la práctica:',
        practicalExamples: [
          {
            title: 'Optimización de Cabinas y Camillas',
            description:
              'Supervisa la ocupación en tiempo real, evita tiempos muertos y coordina al equipo sin retrasos.',
          },
          {
            title: 'Historial y Ficha de Atención',
            description:
              'Registra sensibilidad en la piel o tipo de cera ideal por cliente para garantizar una atención segura y uniforme.',
          },
          {
            title: 'Filtro de Próxima Sesión',
            description:
              'Identifica fácilmente qué clientas están en el momento ideal para su próxima depilación y contáctalas en un clic.',
          },
        ],
        idealFor: 'Estudios de depilación, estética corporal y láser.',
      },
    },
  },

  // 3. TURISMO (Easy Booking + Easy Travel Guide)
  {
    id: 'easy-booking',
    nicheId: 'turismo',
    imageUrl: BRAND_MEDIA.nicheEasyBooking,
    demoUrl: 'https://easybooking-five.vercel.app/',
    diagnosticSegmentId: '4',
    iconKey: 'booking',
    copy: {
      PT: {
        name: 'Easy Booking',
        nicheLabel: 'Turismo · Locação de Temporada',
        tagline: 'O diferencial que o seu imóvel merece: reservas diretas com simulador de diárias e taxa ZERO.',
        badgeText: 'Imóveis de Temporada · 0% Taxa',
        summaryTitle: 'Sistema Exclusivo de Reservas para Imóveis de Lazer & Temporada',
        painQuestion: {
          title: 'Você já parou para calcular quanto tempo perde organizando agendas, conferindo pagamentos e enviando as mesmas instruções manualmente pelo WhatsApp?',
          body: 'Administrar chácaras, sítios, casas de praia ou apartamentos de temporada exige profissionalismo. O Easy Booking foi desenvolvido para tirar o trabalho repetitivo das suas costas e entregar uma experiência de alto padrão para o seu hóspede — desde a simulação da data até o momento do check-in.',
          tags: ['Chácaras', 'Sítios', 'Casas de Praia', 'Apartamentos'],
        },
        description:
          'Transforme a gestão das suas reservas em um processo automático, profissional e 100% lucrativo. Ofereça uma experiência de alto padrão para o seu hóspede — da simulação da estadia ao check-in — sem pagar comissões para plataformas.',
        details: [
          'Simulador de diárias e datas em tempo real para o hóspede',
          'Taxa ZERO de comissão por reserva (100% do lucro é seu)',
          'Estadia mínima respeitada e link exclusivo para valorizar seu imóvel',
          'Central de mensagens prontas para check-in, senhas e regras da casa',
        ],
        highlightCallout: {
          title: '100% Sem Comissões · Link Exclusivo',
          subtitle: 'Mais valor para o seu imóvel: o hóspede simula entrada e saída, confere o total com taxa de limpeza e reserva direto via WhatsApp.',
        },
        practicalExamplesTitle: 'O que o Easy Booking faz pelo seu negócio na prática:',
        practicalExamples: [
          {
            title: 'Simulação de Estadia & Preços Dinâmicos',
            description:
              'Seu hóspede escolhe as datas e calcula o valor exato da estadia na hora. O sistema aplica regras automáticas para dias de semana, finais de semana, feriados e taxa de limpeza.',
          },
          {
            title: 'Gestão de Calendário, Bloqueios & Tarifas',
            description:
              'Altere valores sazonais e bloqueie datas para uso próprio ou manutenção com um clique. Mantenha controle total da disponibilidade do seu imóvel sem depender de intermediários.',
          },
          {
            title: 'Check-in Inteligente & Autonomia Total',
            description:
              'Agilize o atendimento enviando instruções pré-configuradas de check-in, senhas de fechadura eletrônica e regras da casa, entregando uma experiência de alto padrão sem perder horas no WhatsApp.',
          },
        ],
        idealFor: 'Proprietários e anfitriões de chácaras, sítios, casas de praia, chalés e apartamentos de temporada.',
      },
      EN: {
        name: 'Easy Booking',
        nicheLabel: 'Tourism · Vacation Rentals',
        tagline: 'Direct vacation rental booking with live rate simulation and ZERO platform commissions.',
        badgeText: 'Vacation Rentals · 0% Commission',
        summaryTitle: 'Exclusive Direct Booking System for Leisure & Vacation Properties',
        painQuestion: {
          title: 'Have you stopped to count how many hours go into syncing calendars, checking transfers, and texting the same house rules manually on WhatsApp?',
          body: 'Managing country estates, beach houses, cabins, or short-term apartments takes precision. Easy Booking removes repetitive admin from your plate and gives guests a high-end direct stay experience—from instant date simulation to smart check-in.',
          tags: ['Estates & Cabins', 'Retreat Homes', 'Beach Houses', 'Short-Term Apartments'],
        },
        description:
          'Turn property booking management into an automated, polished, 100% profitable flow. Deliver a seamless guest experience—from quote simulation to check-in—without handing commissions to external platforms.',
        details: [
          'Live stay & nightly-rate simulator with automatic cleaning fee math',
          'ZERO per-booking platform commissions (keep 100% of your revenue)',
          'Minimum-stay rules enforced automatically on your exclusive property link',
          'Ready-to-send templates for smart lock codes, check-in, and house rules',
        ],
        highlightCallout: {
          title: 'Zero Commissions · Exclusive Property Link',
          subtitle: 'Elevate property perception: guests pick check-in/out dates, view transparent pricing, and confirm directly with you.',
        },
        practicalExamplesTitle: 'What Easy Booking does for your property in practice:',
        practicalExamples: [
          {
            title: 'Live Stay Quote & Dynamic Pricing',
            description:
              'Guests select check-in and check-out dates and see the exact total immediately, factoring weekday vs. weekend tiers, holidays, and cleaning fees.',
          },
          {
            title: 'Calendar Blocks & Seasonal Rates',
            description:
              'Update holiday pricing or block dates for maintenance or personal stays in one click—keeping full availability control.',
          },
          {
            title: 'Smart Check-In & Host Freedom',
            description:
              'Send pre-configured arrival steps, smart lock codes, and house guidelines effortlessly without spending hours repeating messages.',
          },
        ],
        idealFor: 'Owners and hosts of beach houses, countryside estates, cabins, villas, and vacation rentals.',
      },
      ES: {
        name: 'Easy Booking',
        nicheLabel: 'Turismo · Alquiler Temporario',
        tagline: 'Reservas directas para propiedades vacacionales con simulador de tarifas y 0% comisión.',
        badgeText: 'Alquiler Temporario · 0% Comisión',
        summaryTitle: 'Sistema Exclusivo de Reservas para Propiedades de Descanso y Temporada',
        painQuestion: {
          title: '¿Has calculado cuánto tiempo pierdes coordinando fechas, verificando pagos y repitiendo las mismas instrucciones de ingreso por WhatsApp?',
          body: 'Administrar quintas, cabañas, casas de playa o departamentos temporarios exige orden. Easy Booking elimina las tareas repetitivas y ofrece una experiencia superior al huésped desde la cotización hasta el check-in.',
          tags: ['Quintas', 'Cabañas', 'Casas de Playa', 'Departamentos'],
        },
        description:
          'Convierte tus reservas en un proceso automático, profesional y 100% rentable. Brinda una atención impecable sin ceder comisiones a portales externos.',
        details: [
          'Simulador en tiempo real de estadías, noches y tarifa de limpieza',
          'CERO comisión por reserva (el 100% del ingreso es tuyo)',
          'Reglas de estadía mínima y enlace exclusivo para tu propiedad',
          'Mensajes listos para check-in, claves de acceso y normas de la casa',
        ],
        highlightCallout: {
          title: '100% Sin Comisiones · Enlace Exclusivo',
          subtitle: 'Mayor valor para tu alojamiento: el huésped simula fechas y tarifas y envía su reserva lista por WhatsApp.',
        },
        practicalExamplesTitle: 'Qué hace Easy Booking por tu propiedad en la práctica:',
        practicalExamples: [
          {
            title: 'Simulación de Estadía y Tarifas Dinámicas',
            description:
              'Tu huésped elige fechas y conoce el monto exacto al instante con reglas automáticas para fines de semana, feriados y limpieza.',
          },
          {
            title: 'Control de Calendario y Bloqueos',
            description:
              'Actualiza precios de temporada y bloquea fechas personales o de mantenimiento en un clic, sin intermediarios.',
          },
          {
            title: 'Check-In Inteligente',
            description:
              'Comparte instrucciones previas, códigos de cerradura electrónica y reglas de la casa sin perder horas en el chat.',
          },
        ],
        idealFor: 'Propietarios de casas de playa, quintas, cabañas y alquileres temporarios.',
      },
    },
  },
  {
    id: 'easy-travel-guide',
    nicheId: 'turismo',
    imageUrl: BRAND_MEDIA.productTravelHospitality,
    demoUrl: 'https://easytravelguide.vercel.app/',
    diagnosticSegmentId: '3',
    iconKey: 'travel',
    copy: {
      PT: {
        name: 'Easy Travel Guide',
        nicheLabel: 'Turismo & Excursões',
        tagline: 'Roteiro interativo, checklists e carteira digital 100% offline contratados sob demanda por viagem.',
        badgeText: '100% Offline · Por Viagem',
        summaryTitle: 'Aplicativo Exclusivo para Agências de Viagem e Grupos',
        painQuestion: {
          title: 'Você realmente acha que seu passageiro lê aquele PDF gigante de 15 páginas antes de viajar?',
          body: 'O Easy Travel Guide centraliza roteiro, checklists, voos e QR Codes em um app exclusivo para o seu grupo. O diferencial que a sua agência precisa para se destacar no mercado e dar fim às dúvidas repetitivas no WhatsApp.',
        },
        description:
          'Substitua o manual impresso e os PDFs estáticos por um aplicativo moderno e interativo. Centralize roteiros, checklists, passagens e orientações cruciais na palma da mão do seu passageiro, com funcionamento 100% offline.',
        details: [
          'Roteiro dinâmico e cronológico dia a dia',
          'Carteira digital de bilhetes e QR Codes',
          'Checklists inteligentes de documentos e bagagem',
          'Personalização White Label com a sua marca',
        ],
        highlightCallout: {
          title: 'Experiência 100% Offline',
          subtitle: 'Sem perguntas repetitivas no WhatsApp. O passageiro acessa tudo com um toque, mesmo sem sinal de internet ou em voos.',
        },
        comparison: {
          heading: 'Sua agência ainda entrega as orientações de viagem em um formato estático e cansativo?',
          beforeTitle: 'O Tradicional Manual Estático',
          beforeSubtitle: 'PDFs frios e excesso de mensagens no WhatsApp',
          beforePoints: [
            'Arquivos PDF de 15 páginas que os passageiros esquecem de salvar e não abrem no celular durante a viagem.',
            'Grupo de WhatsApp inundado com a mesma pergunta sobre o horário de embarque a cada 5 minutos.',
            'Passageiros ansiosos caçando prints de passagens ou vouchers na galeria do celular na hora do embarque.',
            'Passeios com código de vestimenta rígido perdidos por falta de consulta ao manual impresso.',
          ],
          beforeResult: 'Sobrecarga de suporte na agência e passageiros inseguros.',
          afterTitle: 'A Central Easy Travel Guide',
          afterSubtitle: 'Aplicativo moderno e exclusivo da sua agência',
          afterPoints: [
            'Aplicativo próprio com a identidade visual da sua agência disponível 24/7 de forma interativa.',
            'Roteiro dinâmico dia a dia que notifica pontos críticos de encontro e regras do dia.',
            'Embarque descomplicado com carteira digital para anexar QR Codes e bilhetes com um toque.',
            'Checklists inteligentes de documentos, roupas e bagagem de mão para evitar imprevistos.',
          ],
          afterResult: 'Passageiros autônomos, tranquilos e suporte zerado.',
        },
        pricingModelNote: {
          label: 'Modelo Sob Demanda por Viagem',
          title: 'Sem mensalidades ou assinaturas fixas. Você contrata sob demanda por grupo.',
          body: 'Contrate o aplicativo exclusivamente quando tiver uma viagem agendada. O valor é calculado sob medida de acordo com a duração do seu roteiro e o volume de informações a serem inseridas no app.',
        },
        practicalExamplesTitle: 'O que o Easy Travel Guide faz pela sua agência na prática:',
        practicalExamples: [
          {
            title: 'Roteiro Completo Dia a Dia e Redução de Dúvidas',
            description:
              'Roteiro detalhado de cada dia, horários de encontro, dress code, recomendações e franquia de bagagem organizados 24/7. O passageiro acompanha o passo a passo da viagem sem precisar perguntar tudo no seu WhatsApp.',
          },
          {
            title: 'Central de Embarque e Carteira Digital',
            description:
              'Espaço exclusivo para anexar e organizar passagens aéreas, seguros e vouchers de passeios. Seu cliente encontra qualquer documento de forma instantânea na hora do check-in.',
          },
          {
            title: 'Marca Própria e Percepção Premium',
            description:
              'Entregue o app como uma cortesia de alto valor percebido. O aplicativo carrega o ícone, o nome e a identidade da sua agência, transmitindo autoridade e inovação antes e durante a viagem.',
          },
        ],
        idealFor: 'Agências de turismo, turismo pedagógico (escolas/pais), guias e organizadores de excursões.',
      },
      EN: {
        name: 'Easy Travel Guide',
        nicheLabel: 'Tourism & Group Tours',
        tagline: '100% offline day-by-day itinerary, checklists, and QR ticket wallet—hired per trip.',
        badgeText: '100% Offline · Per Trip',
        summaryTitle: 'Exclusive Interactive App for Travel Agencies & Group Tours',
        painQuestion: {
          title: 'Do your travelers really read that giant 15-page PDF packet before departing?',
          body: 'Easy Travel Guide centralizes itineraries, checklists, flights, and QR vouchers into one exclusive group app—cutting repetitive WhatsApp questions and elevating your agency’s prestige.',
        },
        description:
          'Replace printed packets and static PDFs with an interactive app. Put daily schedules, checklists, boarding docs, and critical travel notes directly in your passengers’ hands—working 100% offline.',
        details: [
          'Dynamic chronological day-by-day itinerary',
          'Digital wallet for boarding passes, tickets, and QR vouchers',
          'Smart checklists for travel documents, dress codes, and luggage',
          'Full white-label branding carrying your agency identity',
        ],
        highlightCallout: {
          title: '100% Offline Experience',
          subtitle: 'No repetitive group chats. Travelers access everything in one tap—even in-flight or without cell signal.',
        },
        comparison: {
          heading: 'Still handing out travel briefings in static, tiring PDF formats?',
          beforeTitle: 'Traditional Static Manual',
          beforeSubtitle: 'Cold PDFs & endless WhatsApp repetition',
          beforePoints: [
            '15-page PDFs travelers forget to download and rarely open on mobile during the trip.',
            'Group chats flooded every 5 minutes with the same pickup time or dress-code question.',
            'Anxious guests scrolling through photo galleries looking for ticket screenshots at boarding.',
          ],
          beforeResult: 'Support overload for leaders and stressed passengers.',
          afterTitle: 'The Easy Travel Guide Hub',
          afterSubtitle: 'Modern branded app for your group',
          afterPoints: [
            'Dedicated app styled with your agency’s brand, available 24/7 with offline access.',
            'Day-by-day dynamic schedule highlighting meeting points, baggage allowances, and daily dress rules.',
            'Digital boarding wallet organizing flights, insurance, and QR tour vouchers in one tap.',
          ],
          afterResult: 'Confident, independent travelers and near-zero support noise.',
        },
        pricingModelNote: {
          label: 'On-Demand Per-Trip Model',
          title: 'No monthly retainers or fixed subscriptions. Hire strictly per scheduled trip.',
          body: 'Pay only when you have a group departing—pricing is tailored cleanly around itinerary length and content volume.',
        },
        practicalExamplesTitle: 'What Easy Travel Guide does for your agency in practice:',
        practicalExamples: [
          {
            title: 'Complete Daily Itinerary & Zero Repeated Questions',
            description:
              'Meeting times, dress codes, baggage limits, and excursion briefs organized 24/7 so passengers rarely need to ping your team.',
          },
          {
            title: 'Boarding Hub & Digital Ticket Wallet',
            description:
              'Dedicated vault for flights, travel insurance, and tour QR vouchers so every traveler pulls up documents instantly at check-in.',
          },
          {
            title: 'White-Label Brand Prestige',
            description:
              'Deliver the app under your agency’s own name and icon as a thoughtful VIP touch before and throughout the trip.',
          },
        ],
        idealFor: 'Travel agencies, educational student tours, retreat organizers, and group tour operators.',
      },
      ES: {
        name: 'Easy Travel Guide',
        nicheLabel: 'Turismo y Excursiones',
        tagline: 'Itinerario interactivo, checklists y billetera QR 100% offline contratados bajo demanda por viaje.',
        badgeText: '100% Offline · Por Viaje',
        summaryTitle: 'App Exclusiva para Agencias de Viajes y Grupos',
        painQuestion: {
          title: '¿De verdad crees que tu pasajero lee ese PDF gigante de 15 páginas antes de viajar?',
          body: 'Easy Travel Guide centraliza itinerario, checklists, vuelos y códigos QR en una app exclusiva para tu grupo, diferenciando tu agencia y poniendo fin a las dudas repetitivas en WhatsApp.',
        },
        description:
          'Reemplaza los manuales impresos y PDFs estáticos por una aplicación interactiva con funcionamiento 100% offline para acompañar a cada viajero día a día.',
        details: [
          'Itinerario dinámico y cronológico día por día',
          'Billetera digital de boletos, seguros y códigos QR',
          'Checklists inteligentes de documentación y equipaje',
          'Personalización White Label con el logo de tu agencia',
        ],
        highlightCallout: {
          title: 'Experiencia 100% Offline',
          subtitle: 'Sin preguntas repetidas por chat. El pasajero consulta todo en un toque incluso en vuelo o sin señal.',
        },
        comparison: {
          heading: '¿Tu agencia todavía entrega la guía de viaje en un formato estático y pesado?',
          beforeTitle: 'Manual Estático Tradicional',
          beforeSubtitle: 'PDFs fríos y exceso de mensajes',
          beforePoints: [
            'Archivos de 15 páginas que el viajero olvida guardar o nunca abre desde el móvil.',
            'Grupos de WhatsApp saturados con la misma pregunta sobre horarios y vestimenta.',
            'Pasajeros buscando capturas en su galería en pleno embarque.',
          ],
          beforeResult: 'Sobrecarga para el coordinador y pasajeros inseguros.',
          afterTitle: 'Central Easy Travel Guide',
          afterSubtitle: 'Aplicación exclusiva de tu agencia',
          afterPoints: [
            'App propia con la identidad de tu agencia disponible 24/7 sin depender de internet.',
            'Cronograma día por día con puntos de encuentro, dress code y franquicia de equipaje.',
            'Billetera digital con boletos y vouchers QR accesibles al instante.',
          ],
          afterResult: 'Viajeros autónomos, tranquilos y soporte casi en cero.',
        },
        pricingModelNote: {
          label: 'Modelo Bajo Demanda por Viaje',
          title: 'Sin abonos ni suscripciones fijas. Contratas solo cuando tienes un grupo programado.',
          body: 'El valor se calcula a medida según la duración del itinerario y el volumen de información del viaje.',
        },
        practicalExamplesTitle: 'Qué hace Easy Travel Guide por tu agencia en la práctica:',
        practicalExamples: [
          {
            title: 'Itinerario Diario Claro y Menos Dudas',
            description:
              'Horarios, vestimenta sugerida y datos de equipaje disponibles 24/7 para evitar consultas repetitivas por WhatsApp.',
          },
          {
            title: 'Central de Embarque y Billetera Digital',
            description:
              'Espacio exclusivo para pasajes, seguros y vouchers de excursiones listos al momento del check-in.',
          },
          {
            title: 'Marca Propia y Valor Percibido',
            description:
              'Entrega el aplicativo con el icono e identidad de tu agencia como una atención exclusiva de alto impacto.',
          },
        ],
        idealFor: 'Agencias de turismo, viajes escolares, retiros y operadores grupales.',
      },
    },
  },

  // 4. FLUXO & VAREJO
  {
    id: 'easy-flow',
    nicheId: 'fluxo-varejo',
    imageUrl: BRAND_MEDIA.productEasyFlow,
    diagnosticSegmentId: '6',
    iconKey: 'flow',
    copy: {
      PT: {
        name: 'Easy Flow',
        nicheLabel: 'Serviços & Negócios',
        tagline: 'Todas as informações dos seus serviços, valores e pré-agendamentos em um único lugar.',
        badgeText: 'Link Inteligente & Fluxo',
        summaryTitle: 'Todas as informações dos seus serviços, valores e pré-agendamentos em um único lugar.',
        description:
          'Chega de enviar PDFs, planilhas e mensagens soltas no WhatsApp. Com o Easy Flow, seu cliente acessa um único link, visualiza todos os serviços e/ou roteiros disponíveis, confere valores, solicita o pré-agendamento e preenche os dados necessários em poucos cliques. Assim, você recebe as informações organizadas, ganha agilidade na comunicação por WhatsApp ou e-mail e conduz o atendimento com muito mais clareza e profissionalismo.',
        details: [
          'Link único com vitrine clara de serviços, pacotes, roteiros e valores',
          'Fluxo guiado de pré-agendamento e coleta estruturada de dados do cliente',
          'Elimina PDFs desatualizados e idas e vindas cansativas no WhatsApp',
          'Entrega as informações mastigadas por WhatsApp ou e-mail para fechamento rápido',
        ],
        idealFor: 'Prestadores de serviço, consultorias, estúdios, eventos, turismo e autônomos.',
      },
      EN: {
        name: 'Easy Flow',
        nicheLabel: 'Services & Intake',
        tagline: 'All your service details, pricing, and pre-bookings unified in one single link.',
        badgeText: 'Smart Service Hub',
        summaryTitle: 'All your service information, rates, and pre-bookings in one place.',
        description:
          'No more sending scattered PDFs, spreadsheets, and endless WhatsApp messages. With Easy Flow, your client opens one clean link, views every available service or package, checks pricing, requests a pre-booking, and submits all needed details in a few taps—giving you organized requests and polished, effortless client communication.',
        details: [
          'Single smart link presenting services, packages, and transparent pricing',
          'Guided pre-booking intake that captures client details upfront',
          'Replaces outdated PDFs and fragmented chat back-and-forth',
          'Sends neatly formatted requests to WhatsApp or email for fast closing',
        ],
        idealFor: 'Service providers, studios, consultants, tour guides, and solo pros.',
      },
      ES: {
        name: 'Easy Flow',
        nicheLabel: 'Servicios y Negocios',
        tagline: 'Toda la información de tus servicios, valores y pre-reservas en un solo lugar.',
        badgeText: 'Enlace Inteligente',
        summaryTitle: 'Toda la información de tus servicios, precios y pre-reservas en un único lugar.',
        description:
          'Basta de enviar PDFs, planillas y mensajes sueltos por WhatsApp. Con Easy Flow, tu cliente accede a un solo enlace, ve todos los servicios o paquetes disponibles, consulta tarifas, solicita su pre-reserva y completa los datos necesarios en pocos clics.',
        details: [
          'Enlace único con detalle claro de servicios, paquetes y valores',
          'Flujo guiado de pre-reserva con recopilación ordenada de datos',
          'Elimina PDFs pesados y largas conversaciones repetitivas',
          'Recibe solicitudes organizadas por WhatsApp o e-mail con total profesionalismo',
        ],
        idealFor: 'Profesionales independientes, consultorías, estudios y servicios.',
      },
    },
  },
  {
    id: 'easy-thrift',
    nicheId: 'fluxo-varejo',
    imageUrl: BRAND_MEDIA.productThriftRetail,
    diagnosticSegmentId: '6',
    iconKey: 'thrift',
    copy: {
      PT: {
        name: 'Easy Thrift / Brechó',
        nicheLabel: 'Brechó & Moda Circular',
        tagline: 'Vitrine ágil para peças únicas, controle de estoque unitário e vendas rápidas.',
        badgeText: 'Peças Únicas & Moda Circular',
        summaryTitle: 'Cadastre peças únicas em segundos e venda direto para suas clientes',
        description:
          'Brechós e lojas de garimpo têm um desafio único: quase toda peça tem apenas 1 unidade! O Easy Thrift foi pensado para cadastrar peças rapidamente pelo celular, exibir medidas, estado e preço, e evitar vendas duplicadas ou confusão nos comentários/direct.',
        details: [
          'Cadastro ultrarrápido de peças únicas com fotos, tamanho e medidas',
          'Baixa automática ou reserva da peça assim que o cliente seleciona',
          'Filtros fáceis por tamanho, categoria, estilo e faixa de preço',
          'Integração direta com sacolinha de atendimento ou pagamento sem taxas extras',
        ],
        idealFor: 'Brechós físicos e online, lojas de moda circular e curadorias vintage.',
      },
      EN: {
        name: 'Easy Thrift',
        nicheLabel: 'Thrift & Vintage Retail',
        tagline: 'Fast one-of-a-kind inventory showcase, sizing filters, and seamless sales.',
        badgeText: 'One-of-a-Kind Retail',
        summaryTitle: 'List unique vintage pieces in seconds and sell without DM chaos',
        description:
          'Thrift and consignment shops face a unique challenge: every item is one-of-one. Easy Thrift lets you snap and list unique items fast from your phone with measurements and condition notes, preventing double-selling and messy Instagram comment claims.',
        details: [
          'Rapid mobile upload for one-of-a-kind items with sizes & measurements',
          'Instant hold/sold status updates so the same piece isn’t sold twice',
          'Clean filtering by size, category, and curated drops',
          'Works seamlessly with pickup, shipping, or direct low-fee checkout',
        ],
        idealFor: 'Thrift boutiques, vintage curators, consignment shops, and circular fashion.',
      },
      ES: {
        name: 'Easy Thrift / Tienda Circular',
        nicheLabel: 'Moda Circular y Vintage',
        tagline: 'Catálogo ágil para prendas únicas, medidas claras y venta directa sin enredos.',
        badgeText: 'Prendas Únicas',
        summaryTitle: 'Publica prendas únicas en segundos y vende sin caos en mensajes',
        description:
          'Pensado para tiendas vintage y de segunda mano donde casi cada prenda es única: sube fotos y medidas desde el móvil, filtra por talla y evita reservas duplicadas.',
        details: [
          'Carga rápida de prendas únicas con fotos, talla y detalles',
          'Control inmediato de disponibilidad para evitar ventas duplicadas',
          'Filtros prácticos por talla, categoría y colección',
          'Conexión directa con tu caja, WhatsApp o pago sin comisiones extra',
        ],
        idealFor: 'Tiendas vintage, moda circular y ferias de indumentaria.',
      },
    },
  },

  // 5. NEURODIVERSIDADE
  {
    id: 'mapa-acolhimento',
    nicheId: 'neurodiversidade',
    imageUrl: BRAND_MEDIA.productNeuroCare,
    externalUrl: 'https://mapadoacolhimento-fabrinefernandes.vercel.app/',
    diagnosticSegmentId: '5',
    iconKey: 'mapa',
    copy: {
      PT: {
        name: 'M.A.P.A do Acolhimento',
        nicheLabel: 'Profissionais & Inclusão',
        tagline: 'Desenvolvido para profissionais que lidam com pessoas neurodivergentes.',
        badgeText: 'Mapeamento Sensorial',
        summaryTitle: 'Acolhimento preparado antes mesmo da primeira consulta ou atendimento',
        description:
          'Desenvolvido para neuropsicopedagogos, terapeutas, clínicas, escolas e prestadores de serviço que lidam com pessoas neurodivergentes. Antes da chegada, a família ou pessoa preenche um mapeamento gentil com sensibilidades sensoriais, formas de comunicação preferidas, interesses e gatilhos — garantindo um ambiente seguro e acolhedor desde o primeiro minuto.',
        details: [
          'Questionário prévio sensível sobre perfil sensorial (sons, luzes, toques) e comunicação',
          'Registro de interesses principais, estratégias de regulação e gatilhos a evitar',
          'Prontuário visual de rápido acesso para toda a equipe antes do atendimento',
          'Construído com base humana e psicoeducacional para inclusão real',
        ],
        idealFor: 'Neuropsicopedagogos, clínicas terapêuticas, escolas, odontopediatria e espaços inclusivos.',
        externalUrlLabel: 'Saiba mais sobre o MAPA',
      },
      EN: {
        name: 'M.A.P.A do Acolhimento',
        nicheLabel: 'Professionals & Inclusion',
        tagline: 'Built for professionals who care for and support neurodivergent individuals.',
        badgeText: 'Sensory Mapping',
        summaryTitle: 'Thoughtful preparation before a neurodivergent client even arrives',
        description:
          'Designed for neuropsychopedagogues, therapists, clinics, schools, and inclusive service providers working with neurodivergent people. Families share sensory preferences, communication styles, soothing strategies, and triggers ahead of time so your team welcomes every individual with empathy and readiness.',
        details: [
          'Gentle intake profile covering sensory sensitivities (sound, light, touch) and communication',
          'Highlights special interests, regulation tools, and triggers to avoid',
          'At-a-glance care summary accessible to practitioners before each session',
          'Grounded in human-centered care for genuine neuro-inclusive experiences',
        ],
        idealFor: 'Therapists, clinics, schools, pediatric practices, and inclusive venues.',
        externalUrlLabel: 'Learn more about MAPA',
      },
      ES: {
        name: 'M.A.P.A do Acolhimento',
        nicheLabel: 'Profesionales e Inclusión',
        tagline: 'Desarrollado para profesionales que acompañan a personas neurodivergentes.',
        badgeText: 'Mapeo Sensorial',
        summaryTitle: 'Acompañamiento preparado incluso antes de la primera sesión',
        description:
          'Creado para terapeutas, clínicas, escuelas y profesionales que trabajan con personas neurodivergentes. Antes de la visita, la familia comparte preferencias sensoriales, estilo de comunicación, intereses y detonantes para garantizar un entorno seguro y respetuoso desde el primer instante.',
        details: [
          'Perfil previo sobre sensibilidades sensoriales (sonido, luz, contacto) y comunicación',
          'Registro de intereses, apoyos de regulación y detonantes a evitar',
          'Resumen visual rápido para todo el equipo antes de la atención',
          'Diseñado con sensibilidad psicoeducativa para una inclusión auténtica',
        ],
        idealFor: 'Clínicas, psicopedagogos, escuelas y espacios inclusivos.',
        externalUrlLabel: 'Saber más sobre MAPA',
      },
    },
  },
  {
    id: 'easy-routine',
    nicheId: 'neurodiversidade',
    imageUrl: BRAND_MEDIA.nicheEasyRoutine,
    diagnosticSegmentId: '5',
    iconKey: 'routine',
    copy: {
      PT: {
        name: 'Easy Routine',
        nicheLabel: 'Crianças Neurodivergentes',
        tagline: 'Rotina visual interativa e previsibilidade para crianças neurodivergentes e famílias.',
        badgeText: 'Rotina Visual (TDAH / TEA)',
        summaryTitle: 'Mais autonomia, calma e previsibilidade para o dia a dia das crianças',
        description:
          'Desenvolvido para apoiar crianças neurodivergentes (TEA, TDAH e outras necessidades de suporte) em casa ou no ambiente escolar. Transforma a sequência de atividades do dia (acordar, escovar os dentes, ir à escola, hora do lanche, dormir) em cartões visuais limpos, sem excesso de estímulos, que trazem segurança e reduzem crises por transições inesperadas.',
        details: [
          'Interface calma, sem poluição visual ou estímulos sonoros agressivos',
          'Cartões de rotina personalizáveis para manhã, tarde e noite com feedback gentil',
          'Ajuda na transição entre atividades e desenvolve independência infantil',
          'Pode ser usado por famílias em casa ou adaptado para salas de AEE e escolas',
        ],
        idealFor: 'Famílias atípicas, crianças com TEA/TDAH, terapeutas ocupacionais e escolas.',
      },
      EN: {
        name: 'Easy Routine',
        nicheLabel: 'Neurodivergent Kids',
        tagline: 'Calm visual daily routine and predictability designed for neurodivergent kids.',
        badgeText: 'Visual Routine (ADHD / ASD)',
        summaryTitle: 'Bring calm, autonomy, and visual predictability to daily routines',
        description:
          'Created to support neurodivergent children (ASD, ADHD, and sensory needs) at home or school. Turns daily steps—waking up, brushing teeth, school, meals, bedtime—into gentle, clutter-free visual cards that ease transitions and empower independence without overwhelming stimulation.',
        details: [
          'Calm, low-sensory interface free of harsh colors or distracting clutter',
          'Customizable morning, afternoon, and evening step cards with gentle progress',
          'Supports smoother activity transitions and builds everyday confidence',
          'Adaptable for home use by parents or classroom support teams',
        ],
        idealFor: 'Neurodivergent families, kids with ASD/ADHD, therapists, and educators.',
      },
      ES: {
        name: 'Easy Routine',
        nicheLabel: 'Infancia Neurodivergente',
        tagline: 'Rutina visual calma y previsibilidad para niños neurodivergentes y familias.',
        badgeText: 'Rutina Visual (TDAH / TEA)',
        summaryTitle: 'Más calma, previsibilidad y autonomía en la rutina diaria',
        description:
          'Diseñado para acompañar a niños neurodivergentes (TEA, TDAH) en casa o la escuela. Convierte las actividades del día en tarjetas visuales claras y serenas, facilitando las transiciones y reduciendo la sobrecarga sensorial.',
        details: [
          'Interfaz tranquila, libre de saturación visual o estímulos bruscos',
          'Tarjetas personalizables de mañana, tarde y noche',
          'Ayuda en las transiciones diarias y fomenta la autonomía infantil',
          'Ideal para familias y equipos de apoyo escolar o terapéutico',
        ],
        idealFor: 'Familias atípicas, niños con TEA/TDAH, terapeutas y escuelas.',
      },
    },
  },

  // 6. SOB MEDIDA
  {
    id: 'apps-personalizados',
    nicheId: 'sob-medida',
    imageUrl: BRAND_MEDIA.nicheAppsCustom,
    diagnosticSegmentId: '6',
    iconKey: 'apps',
    copy: {
      PT: {
        name: 'Apps e Sistemas Sob Medida',
        nicheLabel: 'Sistema Sob Medida',
        tagline: 'Sistemas exclusivos e plataformas corporativas desenhados para os gargalos exatos da sua empresa.',
        badgeText: 'Sistema Sob Medida',
        summaryTitle: 'Sistemas Exclusivos e Plataformas Corporativas',
        description:
          'Se o seu modelo de negócio não se encaixa em aplicativos tradicionais, nós desenvolvemos a solução ideal. Mapeamos os gargalos da sua empresa e estruturamos um sistema completo, do seu jeito, para automatizar processos internos e escalar sua operação.',
        details: [
          'Engenharia de software focada na dor real do seu modelo de negócio',
          'Painéis administrativos personalizados e relatórios gerenciais estruturados',
          'Armazenamento de dados seguro e escalável para a sua empresa',
          'Aplicativo instalável (PWA) no celular ou desktop sem burocracia de lojas',
        ],
        idealFor: 'Empresas com fluxos específicos que precisam automatizar processos e escalar com tecnologia própria.',
      },
      EN: {
        name: 'Custom Apps & Systems',
        nicheLabel: 'Custom Systems',
        tagline: 'Exclusive systems and operational platforms engineered to eliminate your exact bottlenecks.',
        badgeText: 'Tailored System',
        summaryTitle: 'Exclusive Systems & Custom Operational Platforms',
        description:
          'When your business model doesn’t fit off-the-shelf apps, we build the ideal solution around you. We map your company’s bottlenecks and architect a complete system your way—automating internal workflows and scaling your operation.',
        details: [
          'Software engineering focused strictly on your business model’s real pain points',
          'Custom operational dashboards and structured management reports',
          'Secure, scalable cloud data storage tailored to your company',
          'Installable PWA web app experience across phones, tablets, and desktop',
        ],
        idealFor: 'Businesses with unique operations ready to replace rigid tools and spreadsheets.',
      },
      ES: {
        name: 'Apps y Sistemas a Medida',
        nicheLabel: 'Sistema a Medida',
        tagline: 'Sistemas exclusivos y plataformas corporativas diseñadas para los procesos reales de tu empresa.',
        badgeText: 'Sistema a Medida',
        summaryTitle: 'Sistemas Exclusivos y Plataformas Corporativas',
        description:
          'Si tu modelo de negocio no encaja en aplicaciones tradicionales, desarrollamos la solución ideal. Mapeamos los cuellos de botella de tu empresa y estructuramos un sistema completo a tu medida para automatizar procesos y escalar tu operación.',
        details: [
          'Ingeniería de software enfocada en la necesidad real de tu negocio',
          'Paneles administrativos personalizados e informes gerenciales claros',
          'Almacenamiento de datos seguro y escalable',
          'Experiencia PWA instalable en móviles y computadoras sin fricción',
        ],
        idealFor: 'Empresas con flujos propios que desean automatizar procesos y escalar.',
      },
    },
  },
  {
    id: 'websites-institucionais',
    nicheId: 'sob-medida',
    imageUrl: BRAND_MEDIA.nicheWebsitesStudio,
    diagnosticSegmentId: '6',
    iconKey: 'websites',
    copy: {
      PT: {
        name: 'Websites Institucionais',
        nicheLabel: 'Presença Digital',
        tagline: 'Sites modernos, rápidos e multilíngues feitos sob medida para posicionar sua marca.',
        badgeText: 'Design & Conversão',
        summaryTitle: 'Posicionamento profissional e autoridade para atrair clientes no mundo todo',
        description:
          'Criamos websites institucionais e páginas de apresentação com estética refinada, carregamento ultrarrápido e foco em conversão. Estruturado para apresentar sua história, seus serviços e captar contatos qualificados no Brasil, EUA, Portugal, Austrália ou onde seu cliente estiver.',
        details: [
          'Design exclusivo alinhado à identidade visual e posicionamento da marca',
          'Responsividade impecável no celular, tablet e computador',
          'Pronto para múltiplos idiomas e integração direta com WhatsApp e formulários',
          'Estrutura otimizada para SEO e fácil atualização futura',
        ],
        idealFor: 'Empresas, clínicas, consultorias, marcas locais e projetos em expansão.',
      },
      EN: {
        name: 'Institutional Websites',
        nicheLabel: 'Digital Presence',
        tagline: 'Modern, fast, multilingual custom websites designed to elevate your brand.',
        badgeText: 'Brand & Conversion',
        summaryTitle: 'Stand out online with a crisp website built to turn visitors into clients',
        description:
          'We design and build high-performing custom websites that capture your brand essence, explain your services clearly, and convert visitors across desktop and mobile—ready for local or global multilingual audiences.',
        details: [
          'Bespoke editorial design aligned with your visual identity',
          'Flawless responsiveness across mobile, tablet, and widescreen desktop',
          'Multilingual capabilities and direct WhatsApp / lead intake connections',
          'Fast-loading, SEO-friendly architecture without bloated templates',
        ],
        idealFor: 'Businesses, clinics, consultancies, hospitality brands, and local leaders.',
      },
      ES: {
        name: 'Sitios Web Institucionales',
        nicheLabel: 'Presencia Digital',
        tagline: 'Sitios modernos, veloces y multilingües diseñados a medida para tu marca.',
        badgeText: 'Diseño y Conversión',
        summaryTitle: 'Proyecta autoridad profesional y atrae clientes en cualquier país',
        description:
          'Diseñamos sitios web institucionales con estética cuidada, carga rápida y estructura pensada para presentar tus servicios con claridad y convertir visitas en conversaciones reales.',
        details: [
          'Diseño exclusivo alineado con tu identidad de marca',
          'Adaptación perfecta a móviles, tablets y computadoras',
          'Opciones multilingües e integración directa con WhatsApp y diagnósticos',
          'Base rápida, segura y lista para crecer junto a tu negocio',
        ],
        idealFor: 'Empresas, clínicas, consultorías y marcas locales o internacionales.',
      },
    },
  },
];
