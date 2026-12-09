import { Language, HeaderSlide, DifferentialItem, SolutionSpecRow } from '../types';
import { BRAND_MEDIA } from '../data/mockData';

export interface LocalizedProductCatalogItem {
  name: string;
  subname: string;
  badgeLabel: string;
  deliveryTag: string;
  idealFor: string;
  description: string;
  includedStack: string;
  paymentAdvantage: string;
  specs: SolutionSpecRow[];
}

export interface TranslationDictionary {
  nav: {
    home: string;
    about: string;
    products: string;
    nossosProdutos: string;
    brandPrint: string;
    partner: string;
    whereToFind: string;
    contact: string;
    installApp: string;
    backToHome: string;
    ourStory: string;
  };
  carousel: HeaderSlide[];
  sobrePreview: {
    title: string;
    p1: string;
    p2: string;
    button: string;
  };
  wafflePreview: {
    title: string;
    description: string;
    benefits: {
      queijo: { title: string; desc: string };
      conservantes: { title: string; desc: string };
      assar: { title: string; desc: string };
    };
    viewAllBtn: string;
  };
  differentials: DifferentialItem[];
  gallery: {
    title: string;
    subtitle: string;
    clickToZoom: string;
    photos: {
      id: number;
      title: string;
      tag: string;
    }[];
  };
  contato: {
    badge: string;
    title: string;
    description: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    msgPlaceholder: string;
    whatsappBtn: string;
    submitBtn?: string;
    sending: string;
    successTitle: string;
    successMsg: string;
    distributedBy: string;
    companyName: string;
    companyCity: string;
  };
  sobrePage: {
    badge: string;
    subtitle: string;
    title: string;
    intro: string;
    creatorP1: string;
    quote: string;
    creatorP2: string;
    sinceText: string;
    sinceSub: string;
    pillarsHeading: string;
    pillars: {
      pilar: string;
      description: string;
    }[];
    btnProducts: string;
    btnBack: string;
    founderSection: {
      eyebrow: string;
      title: string;
      name: string;
      role: string;
      quote: string;
      p1: string;
      p2: string;
      p3: string;
      photoLabel: string;
      photoSub: string;
    };
  };
  produtosPage: {
    heroBadge?: string;
    heroTitle?: string;
    heroSubtitle?: string;
    backToHome: string;
    specsTitle: string;
    specColResource: string;
    specColIncluded: string;
    specColBenefit: string;
    specsFootnote: string;
    stackLabel: string;
    advantageLabel: string;
    idealForLabel: string;
    requestQuoteBtn: string;
    tableMode: string;
    previewMode: string;
    clickToZoom: string;
    closeModal: string;
    viewSolution: string;
    catalog: Record<string, LocalizedProductCatalogItem>;
  };
  modals: {
    close: string;
    partnerTitle: string;
    partnerSubtitle: string;
    partnerCall: string;
    nameEmpresaPlaceholder: string;
    whatsappPlaceholder: string;
    cityStatePlaceholder: string;
    partnerBtn: string;
    buyForBusinessBtn: string;
    partnerGreeting: string;
    successTitle: string;
    successMsg: string;
    whereToFindTitle: string;
    whereToFindSubtitle: string;
    whereToFindText: string;
    whereToFindWhatsAppBtn: string;
    wantInMyStoreBtn?: string;
    locations: { title: string; desc: string }[];
  };
  pwaModal: {
    title: string;
    desc: string;
    step1: string;
    step2: string;
    step3: string;
    close: string;
  };
  contatoPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    humanBadge: string;
    humanHeadline: string;
    humanSub: string;
    channelsTitle: string;
    instagramLabel: string;
    instagramHandle: string;
    facebookLabel: string;
    facebookHandle: string;
    whatsappLabel: string;
    emailLabel: string;
    linksLabel: string;
    linksSub: string;
    talkToAgentBtn: string;
    scheduleMeetingBtn: string;
    whatsappGreeting: string;
  };
  nossosProdutosPage: {
    heroBadge: string;
    heroTitle: string;
    heroSubtitle: string;
    allNiches: string;
    readMoreBtn: string;
    idealForLabel: string;
    highlightsLabel: string;
    practicalExamplesLabel: string;
    resultLabel: string;
    acquireBtn: string;
    whatsappBtn: string;
    whatsappProductPrefix: string;
    closeBtn: string;
    trySimulationBtn: string;
    simulationModalBadge: string;
    mobileViewLabel: string;
    tabletViewLabel: string;
    openExternalTabBtn: string;
  };
  reviews: {
    eyebrow: string;
    title: string;
    scoreValue: string;
    googleRatingText: string;
    verifiedLabel: string;
    readMore: string;
    readLess: string;
    moreReviewsBtn: string;
    leaveReviewBtn: string;
    prevAria: string;
    nextAria: string;
  };
  brandPrintPage: {
    heroTag: string;
    heroTitle: string;
    heroSubtitle: string;
    showcaseEyebrow: string;
    showcaseTitle: string;
    showcaseDescription: string;
    showcasePoints: string[];
    showcaseSlotTitle: string;
    showcaseSlotSubtitle: string;
    valueSectionTitle: string;
    valueSectionSubtitle: string;
    valueCards: {
      title: string;
      description: string;
    }[];
    projectsSectionTitle: string;
    projectsSectionSubtitle: string;
    projectSlotLabel: string;
    projects: {
      id: string;
      title: string;
      description: string;
      imageUrl?: string;
    }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaPrimaryBtn: string;
    ctaSecondaryBtn: string;
    whatsappMessage: string;
  };
  footer: {
    sloganTitle: string;
    sloganDesc: string;
    navigation: string;
    social: string;
    distributedBy: string;
    rights: string;
    madeWithLove: string;
    developedBy: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  PT: {
    nav: {
      home: "INÍCIO",
      about: "SOBRE",
      products: "SOLUÇÕES",
      nossosProdutos: "NOSSOS PRODUTOS",
      brandPrint: "BRAND & PRINT",
      partner: "ORÇAMENTO",
      whereToFind: "ONDE ATENDEMOS",
      contact: "CONTATO",
      installApp: "Instalar App",
      backToHome: "Voltar ao início",
      ourStory: "Nossa História",
    },
    carousel: [
      {
        id: 1,
        scriptHeading: "Software Sob Medida\npara o Seu Negócio",
        subtitle: "Desenvolvemos websites, aplicativos web (PWAs), cardápios digitais e sistemas personalizados para micro e pequenos negócios.",
        scriptColor: "#ffffff",
        subtitleColor: "#fef3c7",
        bgImage: BRAND_MEDIA.heroCustomSoftware,
        buttonText: "CONHECER SOLUÇÕES",
        buttonTarget: "produtos",
        align: "center",
      },
      {
        id: 2,
        scriptHeading: "Conheça o Easy Kioski POS",
        subtitle: "Sistema de autoatendimento e ponto de venda sob medida que agiliza filas, prepara pedidos na hora e reduz taxas de cartão.",
        scriptColor: "#ffffff",
        subtitleColor: "#ffffff",
        bgImage: BRAND_MEDIA.heroEasyKioski,
        buttonText: "VER EASY KIOSKI",
        buttonTarget: "produtos",
        align: "center",
      },
      {
        id: 3,
        scriptHeading: "Feito para Feiras de Rua\ne Food Trucks",
        subtitle: "Atendimento ultrarrápido para eventos e feiras com alto fluxo de clientes, com as menores taxas de integração do mercado.",
        scriptColor: "#ffffff",
        subtitleColor: "#fef3c7",
        bgImage: BRAND_MEDIA.heroStreetFairPos,
        buttonText: "SOLICITAR ORÇAMENTO",
        buttonTarget: "parceiro",
        align: "center",
      },
      {
        id: 4,
        scriptHeading: "Atuação Global\nPara Negócios Locais",
        subtitle: "Clientes ativos nos Estados Unidos, Brasil, Portugal e Austrália usando tecnologia própria sem plataformas engessadas.",
        scriptColor: "#ffffff",
        subtitleColor: "#ffffff",
        bgImage: BRAND_MEDIA.heroGlobalBusiness,
        buttonText: "ENTRAR EM CONTATO",
        buttonTarget: "contato",
        align: "center",
      },
    ],
    sobrePreview: {
      title: "Tecnologia sob medida,\nsem engessamento",
      p1: "A Easy Byz Creator é uma empresa global de software que atende micro e pequenos negócios no mundo todo, com clientes ativos nos Estados Unidos, Brasil, Portugal e Austrália.",
      p2: "Desenvolvemos websites sob medida, aplicativos web (PWAs), cardápios digitais, plataformas de agendamento e sistemas de autoatendimento/POS (Easy Kioski) totalmente personalizados. Por criarmos aplicativos próprios em vez de plataformas engessadas, reduzimos ao máximo as taxas de integração de pagamento cobradas pelos concorrentes.",
      button: "CONTINUAR LENDO",
    },
    wafflePreview: {
      title: "Do Digital ao Balcão com Máxima Agilidade",
      description: "Além de websites e PWAs completos, nosso sistema Easy Kioski transforma tablets e balcões em pontos de autoatendimento e POS velozes — perfeitos para lojas, cafés, eventos, food trucks e feiras de rua com alto fluxo.",
      benefits: {
        queijo: {
          title: "Menores Taxas de Pagamento",
          desc: "Aplicativos personalizados sem intermediários caros, reduzindo ao máximo as taxas de integração.",
        },
        conservantes: {
          title: "Sem Plataformas Engessadas",
          desc: "Cada tela, regra de negócio e fluxo de pedido é adaptado exatamente à realidade da sua empresa.",
        },
        assar: {
          title: "Ágil em Feiras e Eventos",
          desc: "Feito para quem precisa atender alto fluxo e preparar pedidos na hora com agilidade total.",
        },
      },
      viewAllBtn: "VER TODAS AS SOLUÇÕES",
    },
    differentials: [
      {
        id: "feiras-food-trucks",
        title: "FEIRAS E FOOD TRUCKS",
        description: "Nossas soluções Easy Kioski POS atendem feiras de rua com alto fluxo, eventos e food trucks que preparam pedidos na hora com rapidez.",
        image: BRAND_MEDIA.heroStreetFairPos,
        doodleRays: true,
      },
      {
        id: "menores-taxas",
        title: "MENORES TAXAS",
        description: "Trabalhando com aplicativos personalizados em vez de plataformas engessadas, reduzimos ao máximo as taxas de integração de pagamento.",
        image: BRAND_MEDIA.cardKioskTerminal,
        doodleRays: false,
      },
      {
        id: "sob-medida",
        title: "100% PERSONALIZADO",
        description: "Websites, PWAs, cardápios digitais e agendamentos criados sob medida para micro e pequenos negócios em 4 países.",
        image: BRAND_MEDIA.cardDigitalMenu,
        doodleRays: true,
      },
    ],
    gallery: {
      title: "Soluções em Ação",
      subtitle: "Tecnologia pensada para a rotina real do seu negócio",
      clickToZoom: "Clique para ampliar",
      photos: [
        { id: 1, title: "Websites & PWAs Sob Medida para Pequenos Negócios", tag: "Websites & PWA" },
        { id: 2, title: "Easy Kioski no Balcão de Cafeterias e Padarias", tag: "Easy Kioski POS" },
        { id: 3, title: "Agilidade em Feiras de Rua e Food Trucks", tag: "Alto Fluxo" },
        { id: 4, title: "Cardápio Digital e Plataforma de Agendamento Mobile", tag: "Mobile First" },
        { id: 5, title: "Terminal de Autoatendimento com Taxas Reduzidas", tag: "Pagamentos" },
        { id: 6, title: "Equipe Global Atendendo EUA, Brasil, Portugal e Austrália", tag: "Global" },
      ],
    },
    contato: {
      badge: "FALE CONOSCO",
      title: "Leve a Easy Byz Creator para o Seu Negócio",
      description: "Precisa de um website sob medida, PWA, cardápio digital, plataforma de agendamento ou do sistema Easy Kioski para sua loja, evento ou food truck? Fale com a nossa equipe e reduza suas taxas!",
      namePlaceholder: "Seu nome completo",
      emailPlaceholder: "Seu melhor e-mail",
      phonePlaceholder: "Telefone / WhatsApp",
      msgPlaceholder: "Conte sobre seu negócio e o que você precisa",
      whatsappBtn: "Enviar Mensagem",
      submitBtn: "ENVIAR MENSAGEM",
      sending: "ENVIANDO...",
      successTitle: "Mensagem enviada com sucesso!",
      successMsg: "Obrigado! Recebemos sua solicitação e entraremos em contato em breve.",
      distributedBy: "ATENDIMENTO GLOBAL",
      companyName: "Easy Byz Creator",
      companyCity: "Estados Unidos · Brasil · Portugal · Austrália",
    },
    sobrePage: {
      badge: "NOSSA HISTÓRIA",
      subtitle: "Easy Byz Creator",
      title: "Software Sob Medida Para Negócios Reais",
      intro: "Ajudamos micro e pequenos empreendedores ao redor do mundo a vender mais, atender mais rápido e pagar menos taxas.",
      creatorP1: "A Easy Byz Creator é uma empresa global de software que nasceu para libertar micro e pequenos negócios de plataformas engessadas e mensalidades abusivas, com clientes ativos nos Estados Unidos, Brasil, Portugal e Austrália.",
      quote: "Quando o software se adapta ao seu negócio — e não o contrário — você ganha velocidade no atendimento e economiza em cada venda.",
      creatorP2: "Desenvolvemos websites sob medida, aplicativos web instaláveis (PWAs), cardápios digitais, plataformas de agendamento e sistemas de autoatendimento/POS (Easy Kioski), preparados até para feiras de rua e food trucks de alto fluxo.",
      sinceText: "4 Países",
      sinceSub: "EUA · Brasil · Portugal · Austrália",
      pillarsHeading: "Nossos Pilares",
      pillars: [
        {
          pilar: "Sob Medida",
          description: "Cada website, PWA ou sistema é desenhado exatamente para o fluxo do seu negócio.",
        },
        {
          pilar: "Easy Kioski POS",
          description: "Autoatendimento e caixa ágil para lojas, eventos, feiras de rua e food trucks.",
        },
        {
          pilar: "Menores Taxas",
          description: "Integração direta de pagamentos que reduz custos frente a plataformas engessadas.",
        },
        {
          pilar: "Suporte Global",
          description: "Atendimento próximo em português, inglês e espanhol para mercados internacionais.",
        },
      ],
      btnProducts: "Conhecer Nossas Soluções",
      btnBack: "Voltar ao Início",
      founderSection: {
        eyebrow: "Liderança & Propósito",
        title: "A interseção entre mente humana, processos e tecnologia",
        name: "Patrícia Guimarães (Pati)",
        role: "Fundadora · Easy Byz Creator",
        quote: "Cada pequeno negócio tem um jeito único de encantar seus clientes. Nossa missão é transformar essa essência em software sob medida, ágil no balcão e leve no bolso.",
        p1: "A Easy Byz Creator nasceu da visão prática de Patrícia Guimarães (Pati) ao acompanhar de perto a rotina de micro e pequenos empreendedores que precisavam de tecnologia ágil, acessível e realmente adaptada ao seu dia a dia — sem depender de plataformas engessadas ou taxas abusivas.",
        p2: "Com mais de 20 anos de experiência à frente de operações de alta complexidade no turismo pedagógico (Patitour), além de sua trajetória como autora best-seller e fundadora da Geração Literária, Pati traz para o mundo digital uma visão milimétrica de organização, clareza comercial e experiência do cliente. Sua formação em Psicanálise complementa essa bagagem: antes de desenhar qualquer tela ou sistema, o foco é compreender o comportamento humano, os desejos e as dores reais de quem compra e de quem vende.",
        p3: "De feiras de rua movimentadas e food trucks a cafeterias, clínicas e prestadores de serviços nos Estados Unidos, Brasil, Portugal e Austrália, a Easy Byz Creator une psicologia de consumo, engenharia de processos e design minimalista de padrão internacional. O resultado são aplicativos, cardápios digitais e sistemas de autoatendimento sob medida que eliminam o retrabalho, devolvem tempo ao empreendedor e posicionam cada marca com autonomia e elegância.",
        photoLabel: "Patrícia Guimarães (Pati)",
        photoSub: "Fundadora · Easy Byz Creator",
      },
    },
    produtosPage: {
      heroBadge: "NOSSAS SOLUÇÕES",
      heroTitle: "Soluções Sob Medida",
      heroSubtitle: "Websites, PWAs, Cardápios Digitais, Agendamentos e Easy Kioski POS com as menores taxas",
      backToHome: "Voltar ao início",
      specsTitle: "ESPECIFICAÇÕES & DIFERENCIAIS",
      specColResource: "RECURSO",
      specColIncluded: "ENTREGA",
      specColBenefit: "IMPACTO NO NEGÓCIO",
      specsFootnote: "* Todas as soluções são 100% personalizadas para a identidade visual, idioma, moeda e gateway de pagamento do seu país.",
      stackLabel: "O que inclui:",
      advantageLabel: "VANTAGEM FINANCEIRA:",
      idealForLabel: "Ideal para:",
      requestQuoteBtn: "SOLICITAR ORÇAMENTO",
      tableMode: "Especificações",
      previewMode: "Visualização",
      clickToZoom: "Clique para ampliar",
      closeModal: "Fechar",
      viewSolution: "Ver detalhes",
      catalog: {
        "websites-pwa": {
          name: "Websites & PWAs Sob Medida",
          subname: "Presença digital instalável",
          badgeLabel: "WEBSITES & PWAS",
          deliveryTag: "100% Personalizado",
          idealFor: "Micro e pequenas empresas em EUA, Brasil, Portugal e Austrália",
          description: "Sites institucionais e Progressive Web Apps (PWAs) criados do zero para a identidade do seu negócio — rápidos, responsivos e instaláveis direto no celular.",
          includedStack: "Design sob medida, domínio próprio, PWA instalável no iOS e Android, suporte multilíngue (PT/EN/ES) e painel administrativo.",
          paymentAdvantage: "ARQUITETURA PRÓPRIA: SEM COMISSÕES POR VENDA OU TRAVAS DE PLATAFORMAS ENGESSADAS.",
          specs: [
            { label: "Identidade Visual", included: "100% Sob Medida", benefit: "Sem templates engessados" },
            { label: "Experiência Mobile", included: "PWA Instalável", benefit: "Ícone na tela inicial" },
            { label: "Idiomas & Moedas", included: "PT / EN / ES", benefit: "Pronto para público global" },
            { label: "Velocidade & SEO", included: "Alta Performance", benefit: "Carregamento instantâneo" },
            { label: "Propriedade", included: "Código Dedicado", benefit: "Evolui com o negócio" },
            { label: "Taxas Extras", included: "Zero Comissão", benefit: "Integração direta" },
          ],
        },
        "cardapio-digital": {
          name: "Cardápio Digital & Pedidos",
          subname: "Pedidos rápidos sem comissão de marketplace",
          badgeLabel: "CARDÁPIO DIGITAL",
          deliveryTag: "QR Code & Delivery",
          idealFor: "Cafeterias, padarias, restaurantes, docerias e empórios",
          description: "Cardápio interativo com fotos, variações, idiomas automáticos e envio direto de pedidos no balcão ou retirada — mantendo sua margem de lucro intacta.",
          includedStack: "QR Code para mesas, carrinho instantâneo, variações e adicionais, atualização em tempo real e integração direta de pagamento.",
          paymentAdvantage: "ECONOMIA REAL: REDUZA TAXAS DE INTERMEDIAÇÃO CONECTANDO SEU PRÓPRIO GATEWAY.",
          specs: [
            { label: "Acesso na Mesa", included: "QR Code Dinâmico", benefit: "Sem baixar app" },
            { label: "Customização", included: "Fotos & Adicionais", benefit: "Ticket médio maior" },
            { label: "Multilíngue", included: "Automático", benefit: "Atende turistas e locais" },
            { label: "Comissões", included: "0% por Pedido", benefit: "Lucro fica com você" },
            { label: "Atualizações", included: "Tempo Real", benefit: "Preços na hora" },
            { label: "Checkout", included: "Direto no Gateway", benefit: "Menores taxas" },
          ],
        },
        agendamento: {
          name: "Plataforma de Agendamento",
          subname: "Agenda inteligente para serviços",
          badgeLabel: "AGENDAMENTO ONLINE",
          deliveryTag: "Agenda 24h",
          idealFor: "Salões, clínicas, estética, consultorias e prestadores de serviço",
          description: "Seus clientes escolhem o serviço, profissional e horário em segundos pelo celular, com confirmação automática e redução drástica de faltas.",
          includedStack: "Calendário por profissional, regras de duração e intervalo, lembretes de atendimento, cadastro de clientes e pagamento antecipado opcional.",
          paymentAdvantage: "FLEXIBILIDADE TOTAL: RECEBA SINAIS OU PAGAMENTOS COM AS MENORES TAXAS DE INTEGRAÇÃO.",
          specs: [
            { label: "Disponibilidade", included: "24/7 Online", benefit: "Agende mesmo fechado" },
            { label: "Gestão de Equipe", included: "Multi-Profissional", benefit: "Horários independentes" },
            { label: "Confirmação", included: "Fluxo Guiado", benefit: "Menos faltas e atrasos" },
            { label: "Experiência", included: "Sem Login Complexo", benefit: "Reserva em 3 toques" },
            { label: "Sinal / Pagamento", included: "Integração Direta", benefit: "Taxas mínimas" },
            { label: "Painel Admin", included: "Visão Diária", benefit: "Controle da operação" },
          ],
        },
        "easy-kioski": {
          name: "Easy Kioski (POS & Autoatendimento)",
          subname: "Agilidade extrema para balcão, feiras e food trucks",
          badgeLabel: "EASY KIOSKI POS",
          deliveryTag: "Alto Fluxo & Eventos",
          idealFor: "Feiras de rua, farmers markets, food trucks, eventos e lojas rápidas",
          description: "Nosso sistema de autoatendimento e POS criado para alta velocidade: o cliente faz o pedido na hora ou o atendente fecha a venda em segundos, sem travar a fila.",
          includedStack: "Modo Totem/Autoatendimento, Modo Caixa Rápido para feiras de rua, fila de preparo na hora para cozinha/chapa e integração enxuta de pagamentos.",
          paymentAdvantage: "MENORES TAXAS DE PAGAMENTO: INTEGRAÇÃO DIRETA SEM SOBRETAXAS DE INTERMEDIÁRIOS.",
          specs: [
            { label: "Velocidade de Fila", included: "Checkout Rápido", benefit: "Ideal para picos de feira" },
            { label: "Preparo na Hora", included: "Tela de Pedidos", benefit: "Food truck ágil" },
            { label: "Autoatendimento", included: "Modo Kiosk", benefit: "Cliente pede sozinho" },
            { label: "Mobilidade", included: "Tablet ou Celular", benefit: "Funciona em eventos" },
            { label: "Taxas de Cartão", included: "Integração Direta", benefit: "Menor custo por venda" },
            { label: "Personalização", included: "100% Sob Medida", benefit: "Adaptado ao fluxo" },
          ],
        },
      },
    },
    modals: {
      close: "Fechar",
      partnerTitle: "SOLICITAR ORÇAMENTO",
      partnerSubtitle: "Conte como funciona o seu negócio e receba uma proposta sob medida.",
      partnerCall: "Quer um website, PWA, cardápio digital, agendamento ou o Easy Kioski POS pagando menos taxas?",
      nameEmpresaPlaceholder: "Seu nome e nome do negócio",
      whatsappPlaceholder: "Telefone / WhatsApp",
      cityStatePlaceholder: "Cidade / País",
      partnerBtn: "ENVIAR SOLICITAÇÃO",
      buyForBusinessBtn: "VISITAR EASYBYZCREATOR.COM",
      partnerGreeting: "Olá! Gostaria de solicitar um orçamento sob medida com a Easy Byz Creator.",
      successTitle: "Solicitação Recebida com Sucesso!",
      successMsg: "Sua solicitação foi salva com sucesso. Nossa equipe entrará em contato em breve!",
      whereToFindTitle: "ONDE ATENDEMOS",
      whereToFindSubtitle: "Clientes ativos em 4 países ao redor do mundo",
      whereToFindText: "A Easy Byz Creator atende micro e pequenos negócios globalmente, adaptando idioma, moeda e meios de pagamento locais:",
      whereToFindWhatsAppBtn: "Falar com a equipe",
      wantInMyStoreBtn: "Quero uma solução para meu negócio!",
      locations: [
        { title: "Estados Unidos", desc: "Lojas locais, cafés, prestadores de serviço e food trucks em feiras." },
        { title: "Brasil", desc: "Comércios, gastronomia, estética, clínicas e operações de alto fluxo." },
        { title: "Portugal", desc: "Negócios locais, restauração e turismo com atendimento multilíngue." },
        { title: "Austrália", desc: "Cafeterias, mercados, serviços e eventos ao ar livre." },
      ],
    },
    pwaModal: {
      title: "Instalar Easy Byz Creator",
      desc: "Instale nosso aplicativo web no seu aparelho para acesso rápido e prático:",
      step1: "Toque no botão Compartilhar na barra do navegador",
      step2: "Role para baixo e toque em 'Adicionar à Tela de Início'",
      step3: "Toque em 'Adicionar' no canto superior direito. Pronto!",
      close: "Fechar",
    },
    contatoPage: {
      eyebrow: "FALE CONOSCO",
      title: "Atendimento Humanizado e Sob Medida",
      subtitle: "Aqui você conversa com gente de verdade para entender a tecnologia ideal para a rotina do seu negócio.",
      humanBadge: "Sem robôs nem respostas prontas",
      humanHeadline: "Escuta próxima, clareza e tecnologia no seu ritmo",
      humanSub: "Atendimento personalizado em Português, Inglês e Espanhol para EUA, Brasil, Portugal e Austrália.",
      channelsTitle: "Nossos Canais Oficiais",
      instagramLabel: "Instagram",
      instagramHandle: "@apps.easybyzcreator",
      facebookLabel: "Facebook",
      facebookHandle: "/apps.easybyzcreator",
      whatsappLabel: "WhatsApp Direto",
      emailLabel: "E-mail",
      linksLabel: "Portal & Links",
      linksSub: "links-easybyzcreator.vercel.app",
      talkToAgentBtn: "Quero falar com um atendente",
      scheduleMeetingBtn: "Quero agendar uma reunião",
      whatsappGreeting: "Oi Pati! Estava navegando na página de Contato da Easy Byz Creator e gostaria de falar com um atendente sobre soluções para o meu negócio.",
    },
    nossosProdutosPage: {
      heroBadge: "NOSSOS PRODUTOS",
      heroTitle: "Ferramentas Por Nicho",
      heroSubtitle: "Conheça cada produto da Easy Byz Creator desenvolvido para simplificar a rotina do seu segmento.",
      allNiches: "Todos",
      readMoreBtn: "Ler mais informações",
      idealForLabel: "Indicado para:",
      highlightsLabel: "O que resolve na prática:",
      practicalExamplesLabel: "Exemplos reais de possibilidades práticas",
      resultLabel: "Resultado:",
      acquireBtn: "Quero adquirir",
      whatsappBtn: "Tirar dúvidas no WhatsApp",
      whatsappProductPrefix: "Oi Pati! Estava vendo os produtos no site da Easy Byz Creator e quero saber mais sobre o",
      closeBtn: "Fechar",
      trySimulationBtn: "Testar Simulação do App",
      simulationModalBadge: "Simulação Interativa",
      mobileViewLabel: "Celular",
      tabletViewLabel: "Tablet / Tela Cheia",
      openExternalTabBtn: "Abrir em nova aba",
    },
    reviews: {
      eyebrow: "O que nossos clientes dizem",
      title: "Quem já transformou seu negócio com a Easy Byz Creator",
      scoreValue: "5,0",
      googleRatingText: "Avaliação máxima no Google",
      verifiedLabel: "Avaliação verificada no Google",
      readMore: "Ler mais",
      readLess: "Ler menos",
      moreReviewsBtn: "Veja mais avaliações no Google",
      leaveReviewBtn: "Faça sua avaliação também ★",
      prevAria: "Avaliações anteriores",
      nextAria: "Próximas avaliações",
    },
    brandPrintPage: {
      heroTag: "PARCERIA OFICIAL\nEASY BYZ CREATOR & GEEPRINT",
      heroTitle: "Do Digital ao Físico: Tecnologia e Presença de Marca em Sintonia",
      heroSubtitle: "Unimos nossos aplicativos, websites e o totem Easy Kioski à excelência em impressão, sinalização e gestão de marca da Geeprint (geeprint.com) para entregar uma experiência completa aos nossos clientes.",
      showcaseEyebrow: "Experiência Integrada",
      showcaseTitle: "Sua marca consistente na tela do sistema e em cada ponto de contato físico",
      showcaseDescription: "Da personalização visual do aplicativo e do totem Easy Kioski até placas, displays de balcão, embalagens e impressos de alto padrão produzidos com rigor técnico pela Geeprint.",
      showcasePoints: [
        "Identidade visual unificada entre aplicativo, totem e balcão",
        "Acabamento gráfico profissional com revisão técnica de arquivos",
        "Sinalização estratégica com QR Codes para pedidos e agendamentos",
      ],
      showcaseSlotTitle: "Espaço preparado para foto principal",
      showcaseSlotSubtitle: "Totem Easy Kioski personalizado & ambientação comercial",
      valueSectionTitle: "O que a Geeprint agrega\nao seu negócio",
      valueSectionSubtitle: "Impressão, sinalização e direção de marca alinhadas aos sistemas digitais da Easy Byz Creator.",
      valueCards: [
        {
          title: "Easy Kioski & Sinalização de PDV",
          description: "Personalização física de totens de autoatendimento, displays de balcão, banners e adesivos com QR Code para guiar seus clientes no ponto de venda.",
        },
        {
          title: "Rebranding & Consistência Visual",
          description: "Revisão de identidade visual, papelaria corporativa, direção de arte e auditoria técnica de arquivos (prepress) com controle rigoroso de cores e acabamentos.",
        },
        {
          title: "Embalagens, Impressos & Merchandising",
          description: "Caixas personalizadas, rótulos, cartões, folhetos, quadros em madeira, acrílico ou metal e itens promocionais que fortalecem sua marca no dia a dia.",
        },
      ],
      projectsSectionTitle: "Projetos & Aplicações",
      projectsSectionSubtitle: "Exemplos práticos de como tecnologia e impressão caminham juntas na operação do seu negócio.",
      projectSlotLabel: "Espaço reservado para fotografia do projeto",
      projects: [
        {
          id: "totens-pdv",
          title: "Totens & Displays PDV",
          description: "Integração visual entre o sistema Easy Kioski e a sinalização física do ambiente.",
        },
        {
          id: "embalagens-papelaria",
          title: "Embalagens & Papelaria Premium",
          description: "Soluções gráficas sob medida para gastronomia, varejo e prestadores de serviço.",
        },
        {
          id: "ambientacao-marca",
          title: "Ambientação & Identidade de Marca",
          description: "Impressões de alto padrão, quadros decorativos e materiais de apoio comercial.",
        },
      ],
      ctaTitle: "Pronto para elevar sua marca no digital e no físico?",
      ctaSubtitle: "Converse com nossa equipe sobre um projeto integrado unindo software Easy Byz Creator e produção gráfica Geeprint.",
      ctaPrimaryBtn: "Falar sobre Projeto Integrado",
      ctaSecondaryBtn: "Visitar site da Geeprint",
      whatsappMessage: "Oi Pati! Estava vendo a página Brand & Print no site da Easy Byz Creator e tenho interesse em um projeto integrado da parceria Easy Byz + Geeprint.",
    },
    footer: {
      sloganTitle: "Software Sob Medida para Pequenos Negócios",
      sloganDesc: "Websites, PWAs, cardápios digitais, agendamento e Easy Kioski POS com as menores taxas de integração.",
      navigation: "Navegação",
      social: "Conexões",
      distributedBy: "PRESENÇA GLOBAL",
      rights: "Todos os direitos reservados.",
      madeWithLove: "Feito sob medida para impulsionar o seu negócio",
      developedBy: "Desenvolvido por",
    },
  },

  EN: {
    nav: {
      home: "HOME",
      about: "ABOUT",
      products: "SOLUTIONS",
      nossosProdutos: "OUR PRODUCTS",
      brandPrint: "BRAND & PRINT",
      partner: "GET A QUOTE",
      whereToFind: "GLOBAL REACH",
      contact: "CONTACT",
      installApp: "Install App",
      backToHome: "Back to Home",
      ourStory: "Our Story",
    },
    carousel: [
      {
        id: 1,
        scriptHeading: "Custom Software Built\nfor Your Business",
        subtitle: "We build bespoke websites, Progressive Web Apps (PWAs), digital menus, and tailored platforms for micro and small businesses.",
        scriptColor: "#ffffff",
        subtitleColor: "#fef3c7",
        bgImage: BRAND_MEDIA.heroCustomSoftware,
        buttonText: "EXPLORE SOLUTIONS",
        buttonTarget: "produtos",
        align: "center",
      },
      {
        id: 2,
        scriptHeading: "Discover Easy Kioski POS",
        subtitle: "Self-service kiosk and fast POS built to eliminate queues, speed up made-to-order prep, and slash payment integration fees.",
        scriptColor: "#ffffff",
        subtitleColor: "#ffffff",
        bgImage: BRAND_MEDIA.heroEasyKioski,
        buttonText: "VIEW EASY KIOSKI",
        buttonTarget: "produtos",
        align: "center",
      },
      {
        id: 3,
        scriptHeading: "Built for Street Fairs\n& Food Trucks",
        subtitle: "Ultra-fast checkout for high-traffic street fairs, farmers' markets, and food trucks that prepare orders on the spot.",
        scriptColor: "#ffffff",
        subtitleColor: "#fef3c7",
        bgImage: BRAND_MEDIA.heroStreetFairPos,
        buttonText: "REQUEST A QUOTE",
        buttonTarget: "parceiro",
        align: "center",
      },
      {
        id: 4,
        scriptHeading: "Global Reach\nLocal Precision",
        subtitle: "Serving active clients across the United States, Brazil, Portugal, and Australia with custom apps instead of rigid platforms.",
        scriptColor: "#ffffff",
        subtitleColor: "#ffffff",
        bgImage: BRAND_MEDIA.heroGlobalBusiness,
        buttonText: "GET IN TOUCH",
        buttonTarget: "contato",
        align: "center",
      },
    ],
    sobrePreview: {
      title: "Custom technology without rigid limits",
      p1: "Easy Byz Creator is a global software company serving small and micro businesses worldwide, with active clients in the United States, Brazil, Portugal, and Australia.",
      p2: "We build fully customized websites, Progressive Web Apps (PWAs), digital menus, booking platforms, and self-service POS/kiosk systems (Easy Kioski). Because every app is custom-built rather than locked into rigid third-party platforms, we help businesses minimize payment integration fees charged by traditional competitors.",
      button: "CONTINUE READING",
    },
    wafflePreview: {
      title: "From Web to Counter at Full Speed",
      description: "Beyond custom websites and PWAs, our Easy Kioski system turns counters and tablets into fast self-service kiosks and POS terminals — ideal for shops, cafés, events, food trucks, and high-traffic street fairs.",
      benefits: {
        queijo: {
          title: "Lowest Payment Fees",
          desc: "Custom-built apps with direct payment integrations minimize the fees charged by rigid platforms.",
        },
        conservantes: {
          title: "No Rigid Templates",
          desc: "Every screen, workflow, and order step is tailored to how your business actually operates.",
        },
        assar: {
          title: "Street Fair & Food Truck Ready",
          desc: "Engineered for high customer volume and instant made-to-order preparation.",
        },
      },
      viewAllBtn: "VIEW ALL SOLUTIONS",
    },
    differentials: [
      {
        id: "feiras-food-trucks",
        title: "FAIRS & FOOD TRUCKS",
        description: "Our Easy Kioski POS solutions handle high-traffic street fairs, farmers' markets, and food trucks with on-the-spot order prep.",
        image: BRAND_MEDIA.heroStreetFairPos,
        doodleRays: true,
      },
      {
        id: "menores-taxas",
        title: "LOWER PAYMENT FEES",
        description: "By building custom apps instead of locking you into rigid platforms, we minimize payment integration fees.",
        image: BRAND_MEDIA.cardKioskTerminal,
        doodleRays: false,
      },
      {
        id: "sob-medida",
        title: "100% TAILORED",
        description: "Websites, PWAs, digital menus, and booking apps crafted specifically for small businesses in 4 countries.",
        image: BRAND_MEDIA.cardDigitalMenu,
        doodleRays: true,
      },
    ],
    gallery: {
      title: "Solutions in Action",
      subtitle: "Built for real small business operations",
      clickToZoom: "Click to zoom",
      photos: [
        { id: 1, title: "Custom Websites & PWAs for Small Businesses", tag: "Websites & PWA" },
        { id: 2, title: "Easy Kioski Self-Service at Modern Cafés", tag: "Easy Kioski POS" },
        { id: 3, title: "Fast Checkout at Farmers' Markets & Food Trucks", tag: "High Volume" },
        { id: 4, title: "Digital Menus & Mobile Booking Apps", tag: "Mobile First" },
        { id: 5, title: "Direct Payment Integration with Lower Fees", tag: "Payments" },
        { id: 6, title: "Global Team Serving US, Brazil, Portugal & Australia", tag: "Global" },
      ],
    },
    contato: {
      badge: "GET IN TOUCH",
      title: "Bring Easy Byz Creator to Your Business",
      description: "Looking for a custom website, PWA, digital menu, booking platform, or Easy Kioski POS for your storefront, event, or food truck? Contact us and lower your processing fees!",
      namePlaceholder: "Your full name",
      emailPlaceholder: "Your email address",
      phonePlaceholder: "Phone / WhatsApp",
      msgPlaceholder: "Tell us about your business and goals",
      whatsappBtn: "Send Message",
      submitBtn: "SEND MESSAGE",
      sending: "SENDING...",
      successTitle: "Message received!",
      successMsg: "Thank you! We received your inquiry and will reply shortly.",
      distributedBy: "GLOBAL OPERATIONS",
      companyName: "Easy Byz Creator",
      companyCity: "United States · Brazil · Portugal · Australia",
    },
    sobrePage: {
      badge: "OUR STORY",
      subtitle: "Easy Byz Creator",
      title: "Bespoke Software for Real Businesses",
      intro: "We help micro and small business owners worldwide sell faster, serve better, and keep more of every sale.",
      creatorP1: "Easy Byz Creator is a global software company built to free small and micro businesses from rigid platforms and high commission fees, serving active clients in the United States, Brazil, Portugal, and Australia.",
      quote: "When software adapts to your workflow — instead of forcing you into a template — service speeds up and every transaction costs less.",
      creatorP2: "We craft custom websites, installable Progressive Web Apps (PWAs), digital menus, booking platforms, and Easy Kioski POS systems ready even for high-traffic street fairs and food trucks.",
      sinceText: "4 Countries",
      sinceSub: "US · Brazil · Portugal · Australia",
      pillarsHeading: "Our Core Pillars",
      pillars: [
        {
          pilar: "Custom-Built",
          description: "Every website, PWA, and kiosk flow is tailored to your exact operation.",
        },
        {
          pilar: "Easy Kioski POS",
          description: "Self-service and fast counter checkout for shops, street fairs, and food trucks.",
        },
        {
          pilar: "Lower Fees",
          description: "Direct payment integrations reduce fees compared to rigid platforms.",
        },
        {
          pilar: "Global Support",
          description: "Hands-on support in English, Portuguese, and Spanish across four markets.",
        },
      ],
      btnProducts: "Explore Our Solutions",
      btnBack: "Back to Home",
      founderSection: {
        eyebrow: "Leadership & Purpose",
        title: "The intersection of human mind, processes, and technology",
        name: "Patrícia Guimarães (Pati)",
        role: "Founder · Easy Byz Creator",
        quote: "Every small business has a unique way of delighting its customers. Our mission is to turn that essence into custom software—fast at the counter and light on the wallet.",
        p1: "Easy Byz Creator was born from the practical vision of Patrícia Guimarães (Pati) after working closely with micro and small business owners who needed agile, accessible technology truly tailored to their daily operations—without relying on rigid platforms or excessive fees.",
        p2: "With over 20 years leading high-complexity operations in educational tourism (Patitour), alongside her journey as a best-selling author and founder of Geração Literária, Pati brings razor-sharp organization, commercial clarity, and customer experience into the digital world. Her background in Psychoanalysis completes this foundation: before designing any screen or system, the focus is understanding human behavior and the real needs of both buyers and sellers.",
        p3: "From bustling street fairs and food trucks to cafés, clinics, and service providers across the United States, Brazil, Portugal, and Australia, Easy Byz Creator unites consumer psychology, process engineering, and minimalist international design. The result is bespoke apps, digital menus, and self-service systems that eliminate rework, give entrepreneurs their time back, and position every brand with autonomy and elegance.",
        photoLabel: "Patrícia Guimarães (Pati)",
        photoSub: "Founder · Easy Byz Creator",
      },
    },
    produtosPage: {
      heroBadge: "OUR SOLUTIONS",
      heroTitle: "Custom Solutions",
      heroSubtitle: "Websites, PWAs, Digital Menus, Booking Systems, and Easy Kioski POS with minimized fees",
      backToHome: "Back to Home",
      specsTitle: "SPECIFICATIONS & ADVANTAGES",
      specColResource: "CAPABILITY",
      specColIncluded: "DELIVERABLE",
      specColBenefit: "BUSINESS IMPACT",
      specsFootnote: "* Every solution is tailored to your branding, language, currency, and local payment gateway.",
      stackLabel: "What's included:",
      advantageLabel: "FEE ADVANTAGE:",
      idealForLabel: "Ideal for:",
      requestQuoteBtn: "REQUEST A CUSTOM QUOTE",
      tableMode: "Specifications",
      previewMode: "Preview",
      clickToZoom: "Click to zoom",
      closeModal: "Close",
      viewSolution: "View details",
      catalog: {
        "websites-pwa": {
          name: "Custom Websites & PWAs",
          subname: "Installable digital presence",
          badgeLabel: "WEBSITES & PWAS",
          deliveryTag: "100% Custom",
          idealFor: "Small & micro businesses in the US, Brazil, Portugal & Australia",
          description: "Custom websites and installable Progressive Web Apps built from scratch for your brand — fast, mobile-first, and ready to scale.",
          includedStack: "Bespoke design, custom domain, iOS & Android installable PWA, multilingual support (EN/PT/ES), and admin dashboard.",
          paymentAdvantage: "OWNED ARCHITECTURE: ZERO SALES COMMISSIONS OR RIGID PLATFORM LOCK-IN.",
          specs: [
            { label: "Visual Identity", included: "100% Custom", benefit: "No generic templates" },
            { label: "Mobile Experience", included: "Installable PWA", benefit: "Home screen icon" },
            { label: "Languages & Currency", included: "EN / PT / ES", benefit: "Built for global reach" },
            { label: "Speed & SEO", included: "High Performance", benefit: "Instant page loads" },
            { label: "Ownership", included: "Dedicated App", benefit: "Grows with your business" },
            { label: "Extra Fees", included: "Zero Commission", benefit: "Direct payment setup" },
          ],
        },
        "cardapio-digital": {
          name: "Digital Menus & Ordering",
          subname: "Fast ordering with zero marketplace cuts",
          badgeLabel: "DIGITAL MENU",
          deliveryTag: "QR Code & Pickup",
          idealFor: "Cafés, bakeries, restaurants, dessert shops & specialty markets",
          description: "Interactive menus with photos, modifiers, multi-language switching, and direct pickup or table ordering — protecting your profit margins.",
          includedStack: "Table QR codes, instant cart, item modifiers, real-time menu updates, and direct payment gateway checkout.",
          paymentAdvantage: "REAL SAVINGS: CUT INTERMEDIARY FEES BY CONNECTING YOUR OWN PAYMENT GATEWAY.",
          specs: [
            { label: "Table Access", included: "Dynamic QR Code", benefit: "No app store needed" },
            { label: "Customization", included: "Photos & Add-ons", benefit: "Higher average ticket" },
            { label: "Multilingual", included: "Instant Switch", benefit: "Serve locals & tourists" },
            { label: "Commissions", included: "0% Per Order", benefit: "Keep your margins" },
            { label: "Updates", included: "Real Time", benefit: "Edit prices anytime" },
            { label: "Checkout", included: "Direct Gateway", benefit: "Lowest integration fees" },
          ],
        },
        agendamento: {
          name: "Booking & Scheduling Platform",
          subname: "Smart 24/7 booking for service teams",
          badgeLabel: "ONLINE BOOKING",
          deliveryTag: "24/7 Scheduling",
          idealFor: "Salons, clinics, wellness studios, consultants & local services",
          description: "Clients pick their service, specialist, and time slot in seconds from their phone, cutting no-shows and manual back-and-forth.",
          includedStack: "Per-staff calendars, duration & buffer rules, automated confirmations, client directory, and optional deposits.",
          paymentAdvantage: "TOTAL FLEXIBILITY: COLLECT DEPOSITS OR FULL PAYMENTS WITH MINIMIZED FEES.",
          specs: [
            { label: "Availability", included: "24/7 Online", benefit: "Book after hours" },
            { label: "Staff Scheduling", included: "Multi-Provider", benefit: "Independent calendars" },
            { label: "Confirmations", included: "Guided Flow", benefit: "Fewer no-shows" },
            { label: "Client UX", included: "No Heavy Sign-Up", benefit: "3-tap booking" },
            { label: "Deposits", included: "Direct Payment", benefit: "Minimal transaction fees" },
            { label: "Admin View", included: "Daily Schedule", benefit: "Clear daily control" },
          ],
        },
        "easy-kioski": {
          name: "Easy Kioski (POS & Self-Service)",
          subname: "High-speed checkout for counters, street fairs & food trucks",
          badgeLabel: "EASY KIOSKI POS",
          deliveryTag: "High-Traffic Ready",
          idealFor: "Street fairs, farmers' markets, food trucks, events & quick-serve counters",
          description: "Our self-service kiosk and POS system built for peak rushes: customers self-order or staff ring up orders in seconds for immediate prep.",
          includedStack: "Self-service kiosk mode, fast counter POS for street fairs, live order prep queue, and lean payment gateway integration.",
          paymentAdvantage: "MINIMIZED PAYMENT FEES: DIRECT INTEGRATION WITHOUT COMPETITOR MARKUPS.",
          specs: [
            { label: "Queue Speed", included: "Rapid Checkout", benefit: "Built for busy rushes" },
            { label: "On-the-Spot Prep", included: "Live Order Queue", benefit: "Fast food truck flow" },
            { label: "Self-Service", included: "Kiosk Mode", benefit: "Customers order solo" },
            { label: "Portability", included: "Tablet or Mobile", benefit: "Ready for outdoor fairs" },
            { label: "Card Fees", included: "Direct Gateway", benefit: "Lower cost per sale" },
            { label: "Tailoring", included: "100% Custom", benefit: "Fits your exact flow" },
          ],
        },
      },
    },
    modals: {
      close: "Close",
      partnerTitle: "REQUEST A QUOTE",
      partnerSubtitle: "Tell us about your business and get a tailored software proposal.",
      partnerCall: "Want a custom website, PWA, digital menu, booking app, or Easy Kioski POS with lower payment fees?",
      nameEmpresaPlaceholder: "Your name & business name",
      whatsappPlaceholder: "Phone / WhatsApp",
      cityStatePlaceholder: "City / Country",
      partnerBtn: "SUBMIT REQUEST",
      buyForBusinessBtn: "VISIT EASYBYZCREATOR.COM",
      partnerGreeting: "Hello! I would like a custom quote from Easy Byz Creator.",
      successTitle: "Request Sent Successfully!",
      successMsg: "Your inquiry has been saved. Our team will reach out shortly!",
      whereToFindTitle: "GLOBAL REACH",
      whereToFindSubtitle: "Active small business clients across 4 countries",
      whereToFindText: "Easy Byz Creator serves small and micro businesses globally, adapting language, currency, and local payment integrations:",
      whereToFindWhatsAppBtn: "Contact Team",
      wantInMyStoreBtn: "I want a custom solution for my business!",
      locations: [
        { title: "United States", desc: "Local shops, cafés, service studios, and street fair food trucks." },
        { title: "Brazil", desc: "Retail stores, food businesses, clinics, and high-traffic venues." },
        { title: "Portugal", desc: "Local storefronts, hospitality, and multilingual service teams." },
        { title: "Australia", desc: "Cafés, markets, local services, and outdoor events." },
      ],
    },
    pwaModal: {
      title: "Install Easy Byz Creator",
      desc: "Install this web app on your device for instant access and the best experience:",
      step1: "Tap the Share button in your browser toolbar",
      step2: "Scroll down and tap 'Add to Home Screen'",
      step3: "Tap 'Add' in the top right corner. Done!",
      close: "Close",
    },
    contatoPage: {
      eyebrow: "GET IN TOUCH",
      title: "Human, Personalized Support",
      subtitle: "Talk directly with real specialists to map out the right software for your daily operation.",
      humanBadge: "Zero bots, real human care",
      humanHeadline: "Attentive listening, clarity, and software at your pace",
      humanSub: "Personalized support in English, Portuguese, and Spanish across the US, Brazil, Portugal, and Australia.",
      channelsTitle: "Our Official Channels",
      instagramLabel: "Instagram",
      instagramHandle: "@apps.easybyzcreator",
      facebookLabel: "Facebook",
      facebookHandle: "/apps.easybyzcreator",
      whatsappLabel: "Direct WhatsApp",
      emailLabel: "Email",
      linksLabel: "Hub & Links",
      linksSub: "links-easybyzcreator.vercel.app",
      talkToAgentBtn: "Talk to a specialist",
      scheduleMeetingBtn: "Schedule a meeting",
      whatsappGreeting: "Hi Pati! I was browsing the Easy Byz Creator Contact page and would like to speak with someone about custom solutions for my business.",
    },
    nossosProdutosPage: {
      heroBadge: "OUR PRODUCTS",
      heroTitle: "Tools Built by Niche",
      heroSubtitle: "Explore every Easy Byz Creator product crafted to streamline workflows in your exact industry.",
      allNiches: "All",
      readMoreBtn: "Read more details",
      idealForLabel: "Built for:",
      highlightsLabel: "How it helps daily:",
      practicalExamplesLabel: "Real-world practical possibilities",
      resultLabel: "Result:",
      acquireBtn: "I want this solution",
      whatsappBtn: "Ask on WhatsApp",
      whatsappProductPrefix: "Hi Pati! I was browsing Easy Byz Creator's product catalog and would like to learn more about",
      closeBtn: "Close",
      trySimulationBtn: "Try App Simulation",
      simulationModalBadge: "Interactive Demo",
      mobileViewLabel: "Mobile",
      tabletViewLabel: "Tablet / Desktop",
      openExternalTabBtn: "Open in new tab",
    },
    reviews: {
      eyebrow: "What our clients say",
      title: "Who has already transformed their business with Easy Byz Creator",
      scoreValue: "5.0",
      googleRatingText: "Top rated on Google",
      verifiedLabel: "Verified Google Review",
      readMore: "Read more",
      readLess: "Read less",
      moreReviewsBtn: "See more reviews on Google",
      leaveReviewBtn: "Leave your review too ★",
      prevAria: "Previous reviews",
      nextAria: "Next reviews",
    },
    brandPrintPage: {
      heroTag: "OFFICIAL PARTNERSHIP\nEASY BYZ CREATOR & GEEPRINT",
      heroTitle: "From Digital to Physical: Technology and Brand Presence in Sync",
      heroSubtitle: "We pair our custom apps, websites, and Easy Kioski POS with Geeprint’s (geeprint.com) excellence in printing, signage, and brand management to deliver a cohesive customer experience.",
      showcaseEyebrow: "Integrated Experience",
      showcaseTitle: "A consistent brand identity across every screen and physical touchpoint",
      showcaseDescription: "From app and Easy Kioski screen styling to high-precision signage, counter displays, packaging, and print collateral produced with technical prepress accuracy by Geeprint.",
      showcasePoints: [
        "Unified visual identity across mobile app, kiosk terminal, and storefront",
        "Commercial-grade printing backed by prepress file & color auditing",
        "QR Code counter displays guiding customers directly to orders & booking",
      ],
      showcaseSlotTitle: "Featured Visual Showcase Slot",
      showcaseSlotSubtitle: "Custom Easy Kioski terminal & branded commercial space",
      valueSectionTitle: "What Geeprint adds\nto your business",
      valueSectionSubtitle: "Print craftsmanship, commercial signage, and brand consistency built around Easy Byz Creator software.",
      valueCards: [
        {
          title: "Easy Kioski & POS Signage",
          description: "Physical customization for self-service kiosk stands, counter displays, banners, and QR code decals that guide customers smoothly at point of sale.",
        },
        {
          title: "Rebranding & Visual Consistency",
          description: "Visual identity refreshes, corporate stationery, art direction, and technical file auditing (prepress) with strict color and finish control.",
        },
        {
          title: "Packaging, Print & Merchandising",
          description: "Custom boxes, product labels, business cards, flyers, wood/acrylic/metal wall signs, and branded promo items that elevate daily brand recall.",
        },
      ],
      projectsSectionTitle: "Projects & Applications",
      projectsSectionSubtitle: "Practical ways digital systems and tactile print materials reinforce each other across your customer journey.",
      projectSlotLabel: "Prepared image space for real project photography",
      projects: [
        {
          id: "totens-pdv",
          title: "Kiosks & POS Displays",
          description: "Seamless visual integration between the Easy Kioski system and physical storefront signage.",
        },
        {
          id: "embalagens-papelaria",
          title: "Premium Packaging & Stationery",
          description: "Bespoke print packaging and branded stationery for food, retail, and service businesses.",
        },
        {
          id: "ambientacao-marca",
          title: "Space Styling & Brand Identity",
          description: "High-precision wall prints, architectural plaques, and polished commercial display materials.",
        },
      ],
      ctaTitle: "Ready to elevate your brand digitally and physically?",
      ctaSubtitle: "Talk with our team about an integrated project combining Easy Byz Creator software with Geeprint production.",
      ctaPrimaryBtn: "Discuss an Integrated Project",
      ctaSecondaryBtn: "Visit Geeprint Website",
      whatsappMessage: "Hi Pati! I was browsing the Brand & Print page on the Easy Byz Creator website and I'm interested in an integrated Easy Byz + Geeprint project.",
    },
    footer: {
      sloganTitle: "Custom Software for Small Businesses",
      sloganDesc: "Websites, PWAs, digital menus, booking platforms, and Easy Kioski POS with minimized payment fees.",
      navigation: "Navigation",
      social: "Connect",
      distributedBy: "GLOBAL PRESENCE",
      rights: "All rights reserved.",
      madeWithLove: "Custom-built to empower your business",
      developedBy: "Developed by",
    },
  },

  ES: {
    nav: {
      home: "INICIO",
      about: "NOSOTROS",
      products: "SOLUCIONES",
      nossosProdutos: "NUESTROS PRODUCTOS",
      brandPrint: "BRAND & PRINT",
      partner: "PRESUPUESTO",
      whereToFind: "ALCANCE GLOBAL",
      contact: "CONTACTO",
      installApp: "Instalar App",
      backToHome: "Volver al inicio",
      ourStory: "Nuestra Historia",
    },
    carousel: [
      {
        id: 1,
        scriptHeading: "Software a Medida\npara Tu Negocio",
        subtitle: "Desarrollamos sitios web, aplicaciones web (PWAs), menús digitales y plataformas personalizadas para micro y pequeñas empresas.",
        scriptColor: "#ffffff",
        subtitleColor: "#fef3c7",
        bgImage: BRAND_MEDIA.heroCustomSoftware,
        buttonText: "VER SOLUCIONES",
        buttonTarget: "produtos",
        align: "center",
      },
      {
        id: 2,
        scriptHeading: "Conoce Easy Kioski POS",
        subtitle: "Sistema de autoservicio y punto de venta rápido diseñado para agilizar filas, preparar pedidos al instante y reducir comisiones.",
        scriptColor: "#ffffff",
        subtitleColor: "#ffffff",
        bgImage: BRAND_MEDIA.heroEasyKioski,
        buttonText: "VER EASY KIOSKI",
        buttonTarget: "produtos",
        align: "center",
      },
      {
        id: 3,
        scriptHeading: "Ideal para Ferias\ny Food Trucks",
        subtitle: "Atención ultrarrápida en ferias callejeras, eventos y food trucks con alto flujo de clientes y menores tasas de pago.",
        scriptColor: "#ffffff",
        subtitleColor: "#fef3c7",
        bgImage: BRAND_MEDIA.heroStreetFairPos,
        buttonText: "PEDIR PRESUPUESTO",
        buttonTarget: "parceiro",
        align: "center",
      },
      {
        id: 4,
        scriptHeading: "Presencia Global\nSin Fronteras",
        subtitle: "Clientes activos en Estados Unidos, Brasil, Portugal y Australia con tecnología propia sin plataformas rígidas.",
        scriptColor: "#ffffff",
        subtitleColor: "#ffffff",
        bgImage: BRAND_MEDIA.heroGlobalBusiness,
        buttonText: "CONTACTAR",
        buttonTarget: "contato",
        align: "center",
      },
    ],
    sobrePreview: {
      title: "Tecnología a medida, sin ataduras",
      p1: "Easy Byz Creator es una empresa global de software que atiende a micro y pequeñas empresas en todo el mundo, con clientes activos en Estados Unidos, Brasil, Portugal y Australia.",
      p2: "Desarrollamos sitios web a medida, aplicaciones web (PWAs), menús digitales, plataformas de reservas y sistemas de autoservicio/POS (Easy Kioski). Al crear aplicaciones propias en lugar de plataformas rígidas, reducimos al mínimo las comisiones de integración de pagos.",
      button: "SEGUIR LEYENDO",
    },
    wafflePreview: {
      title: "Del Mundo Digital al Mostrador",
      description: "Además de sitios web y PWAs completos, Easy Kioski convierte mostradores y tablets en puntos de autoservicio y POS veloces para tiendas, cafés, eventos, food trucks y ferias.",
      benefits: {
        queijo: {
          title: "Menores Tasas de Pago",
          desc: "Aplicaciones personalizadas con integración directa para minimizar las comisiones de la competencia.",
        },
        conservantes: {
          title: "Sin Plataformas Rígidas",
          desc: "Cada pantalla y flujo de pedido se diseña exactamente según la operación de tu negocio.",
        },
        assar: {
          title: "Ágil en Ferias y Food Trucks",
          desc: "Pensado para alto flujo de público y preparación inmediata de pedidos al instante.",
        },
      },
      viewAllBtn: "VER TODAS LAS SOLUCIONES",
    },
    differentials: [
      {
        id: "feiras-food-trucks",
        title: "FERIAS Y FOOD TRUCKS",
        description: "Nuestras soluciones Easy Kioski POS atienden ferias callejeras de alto flujo, eventos y food trucks con pedidos al instante.",
        image: BRAND_MEDIA.heroStreetFairPos,
        doodleRays: true,
      },
      {
        id: "menores-taxas",
        title: "MENORES COMISIONES",
        description: "Al trabajar con aplicaciones personalizadas en lugar de plataformas rígidas, reducimos al máximo las tasas de pago.",
        image: BRAND_MEDIA.cardKioskTerminal,
        doodleRays: false,
      },
      {
        id: "sob-medida",
        title: "100% PERSONALIZADO",
        description: "Sitios web, PWAs, menús digitales y reservas creados a medida para pequeños negocios en 4 países.",
        image: BRAND_MEDIA.cardDigitalMenu,
        doodleRays: true,
      },
    ],
    gallery: {
      title: "Soluciones en Acción",
      subtitle: "Tecnología creada para negocios reales",
      clickToZoom: "Clic para ampliar",
      photos: [
        { id: 1, title: "Sitios Web y PWAs a Medida", tag: "Websites & PWA" },
        { id: 2, title: "Easy Kioski en Cafeterías y Tiendas", tag: "Easy Kioski POS" },
        { id: 3, title: "Agilidad en Ferias y Food Trucks", tag: "Alto Flujo" },
        { id: 4, title: "Menú Digital y Reservas Móviles", tag: "Mobile First" },
        { id: 5, title: "Terminal con Menores Tasas de Integración", tag: "Pagos" },
        { id: 6, title: "Equipo Global en EE.UU., Brasil, Portugal y Australia", tag: "Global" },
      ],
    },
    contato: {
      badge: "CONTÁCTANOS",
      title: "Lleva Easy Byz Creator a Tu Negocio",
      description: "¿Necesitas un sitio web a medida, PWA, menú digital, sistema de reservas o Easy Kioski POS para tu tienda, evento o food truck? ¡Escríbenos y reduce tus comisiones!",
      namePlaceholder: "Nombre completo",
      emailPlaceholder: "Correo electrónico",
      phonePlaceholder: "Teléfono / WhatsApp",
      msgPlaceholder: "Cuéntanos sobre tu negocio",
      whatsappBtn: "Enviar Mensaje",
      submitBtn: "ENVIAR MENSAJE",
      sending: "ENVIANDO...",
      successTitle: "¡Mensaje recibido!",
      successMsg: "¡Gracias! Hemos recibido tu consulta y te responderemos en breve.",
      distributedBy: "ALCANCE GLOBAL",
      companyName: "Easy Byz Creator",
      companyCity: "Estados Unidos · Brasil · Portugal · Australia",
    },
    sobrePage: {
      badge: "NUESTRA HISTORIA",
      subtitle: "Easy Byz Creator",
      title: "Software a Medida Para Negocios Reales",
      intro: "Ayudamos a micro y pequeños emprendedores a vender más rápido y reducir costos de transacción.",
      creatorP1: "Easy Byz Creator es una empresa global de software creada para liberar a pequeños negocios de plataformas rígidas, con clientes activos en Estados Unidos, Brasil, Portugal y Australia.",
      quote: "Cuando el software se adapta a tu negocio — y no al revés — atiendes más rápido y ahorras en cada venta.",
      creatorP2: "Creamos sitios web a medida, PWAs instalables, menús digitales, plataformas de reservas y sistemas Easy Kioski POS preparados incluso para ferias callejeras y food trucks.",
      sinceText: "4 Países",
      sinceSub: "EE.UU. · Brasil · Portugal · Australia",
      pillarsHeading: "Nuestros Pilares",
      pillars: [
        {
          pilar: "A Medida",
          description: "Cada sitio web, PWA y flujo POS se adapta exactamente a tu operación.",
        },
        {
          pilar: "Easy Kioski POS",
          description: "Autoservicio y caja rápida para tiendas, eventos, ferias y food trucks.",
        },
        {
          pilar: "Menores Tasas",
          description: "Integración directa de pagos que reduce comisiones frente a terceros.",
        },
        {
          pilar: "Soporte Global",
          description: "Atención cercana en español, portugués e inglés en cuatro mercados.",
        },
      ],
      btnProducts: "Conocer Soluciones",
      btnBack: "Volver al Inicio",
      founderSection: {
        eyebrow: "Liderazgo y Propósito",
        title: "La intersección entre mente humana, procesos y tecnología",
        name: "Patrícia Guimarães (Pati)",
        role: "Fundadora · Easy Byz Creator",
        quote: "Cada pequeño negocio tiene una forma única de encantar a sus clientes. Nuestra misión es transformar esa esencia en software a medida, ágil en el mostrador y ligero para el bolsillo.",
        p1: "Easy Byz Creator nació de la visión práctica de Patrícia Guimarães (Pati) al acompañar de cerca a micro y pequeños emprendedores que necesitaban tecnología ágil, accesible y realmente adaptada a su día a día, sin depender de plataformas rígidas ni comisiones abusivas.",
        p2: "Con más de 20 años liderando operaciones de alta complejidad en turismo pedagógico (Patitour), además de su trayectoria como autora best-seller y fundadora de Geração Literária, Pati aporta al mundo digital organización milimétrica, claridad comercial y experiencia de cliente. Su formación en Psicoanálisis complementa este enfoque: antes de diseñar cualquier pantalla, el foco es comprender el comportamiento humano y las necesidades reales de quien compra y vende.",
        p3: "Desde ferias callejeras y food trucks hasta cafeterías, clínicas y servicios en Estados Unidos, Brasil, Portugal y Australia, Easy Byz Creator une psicología del consumo, ingeniería de procesos y diseño minimalista internacional, creando apps, menús digitales y sistemas de autoservicio a medida que devuelven tiempo al emprendedor.",
        photoLabel: "Patrícia Guimarães (Pati)",
        photoSub: "Fundadora · Easy Byz Creator",
      },
    },
    produtosPage: {
      heroBadge: "NUESTRAS SOLUCIONES",
      heroTitle: "Soluciones a Medida",
      heroSubtitle: "Sitios Web, PWAs, Menús Digitales, Reservas y Easy Kioski POS con menores comisiones",
      backToHome: "Volver al inicio",
      specsTitle: "ESPECIFICACIONES Y VENTAJAS",
      specColResource: "RECURSO",
      specColIncluded: "ENTREGA",
      specColBenefit: "IMPACTO",
      specsFootnote: "* Todas las soluciones se adaptan a tu marca, idioma, moneda y pasarela de pagos local.",
      stackLabel: "Qué incluye:",
      advantageLabel: "VENTAJA FINANCIERA:",
      idealForLabel: "Ideal para:",
      requestQuoteBtn: "SOLICITAR PRESUPUESTO",
      tableMode: "Especificaciones",
      previewMode: "Vista previa",
      clickToZoom: "Clic para ampliar",
      closeModal: "Cerrar",
      viewSolution: "Ver detalles",
      catalog: {
        "websites-pwa": {
          name: "Sitios Web y PWAs a Medida",
          subname: "Presencia digital instalable",
          badgeLabel: "WEBSITES & PWAS",
          deliveryTag: "100% Personalizado",
          idealFor: "Micro y pequeñas empresas en EE.UU., Brasil, Portugal y Australia",
          description: "Sitios web y Progressive Web Apps (PWAs) creados desde cero para tu marca — rápidos, responsivos e instalables directo en el móvil.",
          includedStack: "Diseño a medida, dominio propio, PWA instalable en iOS y Android, soporte multilingüe (ES/PT/EN) y panel de control.",
          paymentAdvantage: "ARQUITECTURA PROPIA: CERO COMISIONES POR VENTA NI BLOQUEOS DE PLATAFORMA.",
          specs: [
            { label: "Identidad Visual", included: "100% A Medida", benefit: "Sin plantillas rígidas" },
            { label: "Experiencia Móvil", included: "PWA Instalable", benefit: "Ícono en pantalla" },
            { label: "Idiomas y Monedas", included: "ES / PT / EN", benefit: "Alcance global" },
            { label: "Velocidad y SEO", included: "Alto Rendimiento", benefit: "Carga instantánea" },
            { label: "Propiedad", included: "Código Dedicado", benefit: "Crece contigo" },
            { label: "Comisiones Extra", included: "Cero Comisión", benefit: "Pago directo" },
          ],
        },
        "cardapio-digital": {
          name: "Menú Digital y Pedidos",
          subname: "Pedidos rápidos sin comisiones de marketplace",
          badgeLabel: "MENÚ DIGITAL",
          deliveryTag: "QR y Retiro",
          idealFor: "Cafeterías, panaderías, restaurantes y tiendas gourmet",
          description: "Menú interactivo con fotos, modificadores, cambio de idioma y envío directo de pedidos para cuidar tu margen de ganancia.",
          includedStack: "QR para mesas, carrito rápido, opciones y extras, edición en tiempo real e integración directa de pago.",
          paymentAdvantage: "AHORRO REAL: REDUCE COMISIONES CONECTANDO TU PROPIA PASARELA DE PAGO.",
          specs: [
            { label: "Acceso en Mesa", included: "QR Dinámico", benefit: "Sin descargar apps" },
            { label: "Personalización", included: "Fotos y Extras", benefit: "Mayor ticket promedio" },
            { label: "Multilingüe", included: "Automático", benefit: "Locales y turistas" },
            { label: "Comisiones", included: "0% por Pedido", benefit: "Más rentabilidad" },
            { label: "Actualizaciones", included: "Tiempo Real", benefit: "Precios al instante" },
            { label: "Checkout", included: "Pasarela Directa", benefit: "Menores tasas" },
          ],
        },
        agendamento: {
          name: "Plataforma de Reservas",
          subname: "Agenda inteligente 24/7 para servicios",
          badgeLabel: "RESERVAS ONLINE",
          deliveryTag: "Agenda 24h",
          idealFor: "Salones, clínicas, estética, consultorías y servicios locales",
          description: "Tus clientes eligen servicio, profesional y horario en segundos desde el móvil, reduciendo ausencias y coordinación manual.",
          includedStack: "Calendario por profesional, duraciones, confirmaciones guiadas, ficha de clientes y señas opcionales.",
          paymentAdvantage: "FLEXIBILIDAD TOTAL: COBRA SEÑAS O SERVICIOS CON LAS MENORES TASAS.",
          specs: [
            { label: "Disponibilidad", included: "24/7 Online", benefit: "Reserva todo el día" },
            { label: "Equipo", included: "Multi-Profesional", benefit: "Agendas separadas" },
            { label: "Confirmación", included: "Flujo Guiado", benefit: "Menos ausencias" },
            { label: "Experiencia", included: "Sin Registro Largo", benefit: "Reserva en 3 toques" },
            { label: "Pagos / Señas", included: "Integración Directa", benefit: "Tasas mínimas" },
            { label: "Panel Admin", included: "Vista Diaria", benefit: "Control total" },
          ],
        },
        "easy-kioski": {
          name: "Easy Kioski (POS y Autoservicio)",
          subname: "Máxima rapidez para mostrador, ferias y food trucks",
          badgeLabel: "EASY KIOSKI POS",
          deliveryTag: "Alto Flujo y Eventos",
          idealFor: "Ferias callejeras, mercados, food trucks, eventos y mostradores",
          description: "Nuestro sistema POS y autoservicio creado para horas pico: pedidos en segundos para preparar al instante sin frenar la fila.",
          includedStack: "Modo Kiosko autoservicio, Modo Caja Rápida para ferias, cola de preparación en cocina y pasarela directa.",
          paymentAdvantage: "MENORES COMISIONES DE PAGO: INTEGRACIÓN DIRECTA SIN SOBRECOSTOS.",
          specs: [
            { label: "Velocidad", included: "Cobro en Segundos", benefit: "Ideal en horas pico" },
            { label: "Preparo al Instante", included: "Cola de Pedidos", benefit: "Food truck ágil" },
            { label: "Autoservicio", included: "Modo Kiosk", benefit: "Cliente pide solo" },
            { label: "Movilidad", included: "Tablet o Móvil", benefit: "Listo para ferias" },
            { label: "Tasas de Tarjeta", included: "Integración Directa", benefit: "Menor costo" },
            { label: "Personalización", included: "100% A Medida", benefit: "Según tu flujo" },
          ],
        },
      },
    },
    modals: {
      close: "Cerrar",
      partnerTitle: "PEDIR PRESUPUESTO",
      partnerSubtitle: "Cuéntanos cómo opera tu negocio y recibe una propuesta a medida.",
      partnerCall: "¿Buscas un sitio web, PWA, menú digital, reservas o Easy Kioski POS con menores comisiones?",
      nameEmpresaPlaceholder: "Tu nombre y nombre del negocio",
      whatsappPlaceholder: "Teléfono / WhatsApp",
      cityStatePlaceholder: "Ciudad / País",
      partnerBtn: "ENVIAR SOLICITUD",
      buyForBusinessBtn: "VISITAR EASYBYZCREATOR.COM",
      partnerGreeting: "¡Hola! Quiero solicitar un presupuesto a medida con Easy Byz Creator.",
      successTitle: "¡Solicitud Recibida!",
      successMsg: "Tu consulta se guardó con éxito. ¡Nuestro equipo te contactará pronto!",
      whereToFindTitle: "ALCANCE GLOBAL",
      whereToFindSubtitle: "Clientes activos en 4 países alrededor del mundo",
      whereToFindText: "Easy Byz Creator atiende a pequeños negocios globalmente, adaptando idioma, moneda y pagos locales:",
      whereToFindWhatsAppBtn: "Hablar con el equipo",
      wantInMyStoreBtn: "¡Quiero una solución para mi negocio!",
      locations: [
        { title: "Estados Unidos", desc: "Tiendas locales, cafeterías, servicios y food trucks en ferias." },
        { title: "Brasil", desc: "Comercios, gastronomía, clínicas y operaciones de alto flujo." },
        { title: "Portugal", desc: "Negocios locales, hostelería y servicios multilingües." },
        { title: "Australia", desc: "Cafeterías, mercados, servicios y eventos al aire libre." },
      ],
    },
    pwaModal: {
      title: "Instalar Easy Byz Creator",
      desc: "Instala esta aplicación web en tu dispositivo para un acceso rápido y práctico:",
      step1: "Toca el botón Compartir en la barra del navegador",
      step2: "Desplázate y selecciona 'Agregar a Inicio'",
      step3: "Toca 'Agregar' en la esquina superior derecha. ¡Listo!",
      close: "Cerrar",
    },
    contatoPage: {
      eyebrow: "CONTÁCTANOS",
      title: "Atención Humana y Personalizada",
      subtitle: "Conversa con personas reales para definir juntos la tecnología ideal para el día a día de tu negocio.",
      humanBadge: "Sin robots ni respuestas genéricas",
      humanHeadline: "Escucha cercana, claridad y software a tu medida",
      humanSub: "Atención personalizada en Español, Portugués e Inglés para EE.UU., Brasil, Portugal y Australia.",
      channelsTitle: "Nuestros Canales Oficiales",
      instagramLabel: "Instagram",
      instagramHandle: "@apps.easybyzcreator",
      facebookLabel: "Facebook",
      facebookHandle: "/apps.easybyzcreator",
      whatsappLabel: "WhatsApp Directo",
      emailLabel: "Correo Electrónico",
      linksLabel: "Portal y Enlaces",
      linksSub: "links-easybyzcreator.vercel.app",
      talkToAgentBtn: "Quiero hablar con un asesor",
      scheduleMeetingBtn: "Quiero agendar una reunión",
      whatsappGreeting: "¡Hola Pati! Estaba navegando en la página de Contacto de Easy Byz Creator y me gustaría hablar con un asesor sobre soluciones para mi negocio.",
    },
    nossosProdutosPage: {
      heroBadge: "NUESTROS PRODUCTOS",
      heroTitle: "Herramientas por Nicho",
      heroSubtitle: "Conoce cada producto de Easy Byz Creator diseñado para simplificar la operación de tu sector.",
      allNiches: "Todos",
      readMoreBtn: "Leer más información",
      idealForLabel: "Ideal para:",
      highlightsLabel: "Qué resuelve en la práctica:",
      practicalExamplesLabel: "Ejemplos reales de posibilidades prácticas",
      resultLabel: "Resultado:",
      acquireBtn: "Quiero adquirir",
      whatsappBtn: "Consultar por WhatsApp",
      whatsappProductPrefix: "¡Hola Pati! Estaba viendo los productos en el sitio web de Easy Byz Creator y quiero saber más sobre",
      closeBtn: "Cerrar",
      trySimulationBtn: "Probar Simulación del App",
      simulationModalBadge: "Simulación Interactiva",
      mobileViewLabel: "Móvil",
      tabletViewLabel: "Tablet / Escritorio",
      openExternalTabBtn: "Abrir en nueva pestaña",
    },
    reviews: {
      eyebrow: "Lo que dicen nuestros clientes",
      title: "Quienes ya transformaron su negocio con Easy Byz Creator",
      scoreValue: "5,0",
      googleRatingText: "Calificación máxima en Google",
      verifiedLabel: "Reseña verificada en Google",
      readMore: "Leer más",
      readLess: "Leer menos",
      moreReviewsBtn: "Ver más reseñas en Google",
      leaveReviewBtn: "Deja tu reseña también ★",
      prevAria: "Reseñas anteriores",
      nextAria: "Siguientes reseñas",
    },
    brandPrintPage: {
      heroTag: "ALIANZA OFICIAL\nEASY BYZ CREATOR & GEEPRINT",
      heroTitle: "De lo Digital a lo Físico: Tecnología y Presencia de Marca en Sintonía",
      heroSubtitle: "Unimos nuestras aplicaciones, sitios web y el tótem Easy Kioski con la excelencia en impresión, señalética y gestión de marca de Geeprint (geeprint.com) para ofrecer una experiencia integral.",
      showcaseEyebrow: "Experiencia Integrada",
      showcaseTitle: "Tu marca coherente en cada pantalla y en cada punto de contacto físico",
      showcaseDescription: "Desde la estética de tu app y tótem Easy Kioski hasta cartelería, displays de mostrador, packaging e impresos de alta precisión producidos por Geeprint.",
      showcasePoints: [
        "Identidad visual unificada entre app, tótem y espacio comercial",
        "Calidad gráfica profesional con auditoría técnica de archivos y color",
        "Displays con códigos QR para guiar pedidos y reservas en segundos",
      ],
      showcaseSlotTitle: "Espacio preparado para foto principal",
      showcaseSlotSubtitle: "Tótem Easy Kioski personalizado y ambientación comercial",
      valueSectionTitle: "Qué aporta Geeprint\na tu negocio",
      valueSectionSubtitle: "Impresión, señalética comercial y consistencia de marca alineadas con los sistemas de Easy Byz Creator.",
      valueCards: [
        {
          title: "Easy Kioski y Señalética PDV",
          description: "Personalización física para tótems de autoservicio, displays de mostrador, banners y adhesivos con QR Code para guiar a tus clientes.",
        },
        {
          title: "Rebranding y Consistencia Visual",
          description: "Renovación de identidad visual, papelería corporativa, dirección de arte y auditoría técnica de archivos (prepress) con rigor cromático.",
        },
        {
          title: "Packaging, Impresos y Merchandising",
          description: "Cajas personalizadas, etiquetas, tarjetas, folletos, cuadros en madera, acrílico o metal y artículos promocionales que refuerzan tu marca.",
        },
      ],
      projectsSectionTitle: "Proyectos y Aplicaciones",
      projectsSectionSubtitle: "Formas reales en las que tecnología e impresión trabajan juntas en la operación diaria de tu empresa.",
      projectSlotLabel: "Espacio reservado para fotografía real del proyecto",
      projects: [
        {
          id: "totens-pdv",
          title: "Tótems y Displays PDV",
          description: "Integración visual entre el sistema Easy Kioski y la señalética física de tu local.",
        },
        {
          id: "embalagens-papelaria",
          title: "Packaging y Papelería Premium",
          description: "Soluciones gráficas a medida para gastronomía, comercios minoristas y servicios.",
        },
        {
          id: "ambientacao-marca",
          title: "Ambientación e Identidad de Marca",
          description: "Impresiones de alta gama, cuadros decorativos y materiales de apoyo comercial.",
        },
      ],
      ctaTitle: "¿Listo para elevar tu marca en lo digital y en lo físico?",
      ctaSubtitle: "Conversa con nuestro equipo sobre un proyecto integrado que una el software Easy Byz Creator y la gráfica de Geeprint.",
      ctaPrimaryBtn: "Hablar sobre Proyecto Integrado",
      ctaSecondaryBtn: "Visitar sitio de Geeprint",
      whatsappMessage: "¡Hola Pati! Estaba viendo la página Brand & Print en el sitio web de Easy Byz Creator y me interesa un proyecto integrado de la alianza Easy Byz + Geeprint.",
    },
    footer: {
      sloganTitle: "Software a Medida para Pequeños Negocios",
      sloganDesc: "Sitios web, PWAs, menús digitales, reservas y Easy Kioski POS con menores tasas de integración.",
      navigation: "Navegación",
      social: "Conexiones",
      distributedBy: "PRESENCIA GLOBAL",
      rights: "Todos los derechos reservados.",
      madeWithLove: "Hecho a medida para impulsar tu negocio",
      developedBy: "Desarrollado por",
    },
  },
};
