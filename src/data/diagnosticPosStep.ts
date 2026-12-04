import { Language } from '../types';

export interface PosAndClosingCopy {
  step4Short: string;
  stepLabel4: (step: number) => string;
  headerSubtitle4: string;
  patiBubble: Record<1 | 2 | 3 | 4, string>;
  posToggle: {
    question: string;
    yesLabel: string;
    yesSub: string;
    noLabel: string;
    noSub: string;
  };
  posQuestions: {
    sectionTitle: string;
    sectionSub: string;
    ownPosLabel: string;
    yes: string;
    no: string;
    terminalsLabel: string;
    terminalsOptions: string[];
    volumeLabel: string;
    volumeOptions: string[];
    posTypeLabel: string;
    posTypeOptions: { id: string; label: string }[];
    cardProcessingLabel: string;
    cardProcessingHint: string;
  };
  step4: {
    title: string;
    subtitle: string;
    timelineLabel: string;
    timelineOptions: { id: string; label: string }[];
    demoLabel: string;
    demoOptions: string[];
    errorRequired: string;
  };
  summaryLabels: {
    posHeader: string;
    needsPos: string;
    ownPos: string;
    terminals: string;
    volume: string;
    posType: string;
    cardProcessing: string;
    step4Header: string;
    timeline: string;
    demo: string;
    interestedProduct: string;
  };
}

export const DIAGNOSTIC_POS_AND_CLOSING: Record<Language, PosAndClosingCopy> = {
  PT: {
    step4Short: 'Prazo & Demo',
    stepLabel4: (step) => `Etapa ${step} de 4`,
    headerSubtitle4: 'Diagnóstico inteligente em 4 etapas para uma proposta sob medida',
    patiBubble: {
      1: 'Oi, eu sou a Pati! Responda 4 passos rápidos e vamos desenhar a solução ideal para o seu negócio.',
      2: 'Em qual segmento você atua hoje? Isso define as perguntas exatas para a sua rotina.',
      3: 'Conte como funciona a sua operação hoje — e se precisar de POS/Caixa, detalhamos aqui também.',
      4: 'Quase pronto! Só me diga qual o seu prazo ideal para começarmos.',
    },
    posToggle: {
      question: 'Sua operação também precisa de sistema POS / Autoatendimento presencial (Easy Kioski)?',
      yesLabel: 'Sim, preciso de POS / Totem',
      yesSub: 'Vendas no balcão, feira, loja ou food truck',
      noLabel: 'Não preciso de POS no momento',
      noSub: 'Quero apenas site, app, cardápio ou agenda',
    },
    posQuestions: {
      sectionTitle: 'Detalhes do Sistema POS / Autoatendimento',
      sectionSub: 'Essas respostas ajudam a indicar o formato certo com as menores taxas.',
      ownPosLabel: 'Você já possui algum sistema POS hoje?',
      yes: 'Sim',
      no: 'Não',
      terminalsLabel: 'Quantos terminais ou pontos de atendimento precisa?',
      terminalsOptions: ['1', '2', '3 – 5', 'Mais de 5'],
      volumeLabel: 'Qual volume mensal estimado pretende processar?',
      volumeOptions: [
        'Acima de 100.000/mês',
        'De 40.000 a 100.000/mês',
        'De 10.000 a 40.000/mês',
        'De 1.000 a 10.000/mês',
        'Abaixo de 1.000/mês',
        'Ainda não sei / Começando agora',
      ],
      posTypeLabel: 'Qual formato de sistema POS você procura?',
      posTypeOptions: [
        { id: 'complete', label: 'Sistema POS Completo' },
        { id: 'tablet', label: 'Sistema em Tablet / iPad' },
        { id: 'software', label: 'Apenas Software POS' },
        { id: 'unsure', label: 'Não sei, quero orientação' },
      ],
      cardProcessingLabel: 'Também tem interesse em processamento de cartão com taxas reduzidas?',
      cardProcessingHint:
        'Por criarmos software próprio em vez de plataformas engessadas, conectamos gateways diretos para aceitar cartões com segurança e menor custo por venda.',
    },
    step4: {
      title: 'Prazo & Demonstração',
      subtitle: 'Falta só escolher quando deseja iniciar e se gostaria de ver uma demonstração.',
      timelineLabel: 'Para quando você precisa da sua solução?',
      timelineOptions: [
        { id: 'asap', label: 'O quanto antes' },
        { id: '1-3m', label: '1 a 3 meses' },
        { id: '4-6m', label: '4 a 6 meses' },
      ],
      demoLabel: 'Gostaria de ver uma demonstração gratuita?',
      demoOptions: ['Sim', 'Não', 'Talvez'],
      errorRequired: 'Por favor, informe o prazo desejado e se gostaria de uma demonstração.',
    },
    summaryLabels: {
      posHeader: 'DETALHES POS / EASY KIOSKI',
      needsPos: 'Precisa de sistema POS',
      ownPos: 'Já possui POS hoje',
      terminals: 'Quantidade de terminais',
      volume: 'Volume mensal estimado',
      posType: 'Formato desejado',
      cardProcessing: 'Interesse em processamento de cartão',
      step4Header: 'ETAPA 4 — PRAZO E DEMONSTRAÇÃO',
      timeline: 'Prazo desejado',
      demo: 'Interesse em demonstração gratuita',
      interestedProduct: 'Produto de interesse selecionado',
    },
  },

  EN: {
    step4Short: 'Timeline & Demo',
    stepLabel4: (step) => `Step ${step} of 4`,
    headerSubtitle4: 'Smart 4-step diagnostic for a tailored software proposal',
    patiBubble: {
      1: 'Hi, I’m Pati! Complete 4 quick steps and our team will craft the right solution for your business.',
      2: 'Which industry are you in? This tailors the next questions to your exact operation.',
      3: 'Tell us how your operation runs today — and let us know if you also need in-person POS.',
      4: 'Almost done! Share your target timeline so we can prioritize your proposal.',
    },
    posToggle: {
      question: 'Do you also need an in-person POS / Self-Service Kiosk system (Easy Kioski)?',
      yesLabel: 'Yes, I need POS / Kiosk',
      yesSub: 'Counter sales, street fairs, stores or food trucks',
      noLabel: 'No POS needed right now',
      noSub: 'Just looking for website, app, menu or booking',
    },
    posQuestions: {
      sectionTitle: 'POS / Self-Service Kiosk Details',
      sectionSub: 'Helps us match the ideal setup with minimized payment integration fees.',
      ownPosLabel: 'Do you currently own a POS system?',
      yes: 'Yes',
      no: 'No',
      terminalsLabel: 'How many terminals do you require?',
      terminalsOptions: ['1', '2', '3 – 5', 'Over 5'],
      volumeLabel: 'How much do you aim to process each month?',
      volumeOptions: [
        'Over $100,000',
        '$40,000 – $100,000',
        '$10,000 – $40,000',
        '$1,000 – $10,000',
        'Under $1,000',
        'None or unsure',
      ],
      posTypeLabel: 'What sort of POS system do you require?',
      posTypeOptions: [
        { id: 'complete', label: 'Complete POS System' },
        { id: 'tablet', label: 'Tablet / iPad Based System' },
        { id: 'software', label: 'POS Software Only' },
        { id: 'unsure', label: 'Unsure, experts will advise' },
      ],
      cardProcessingLabel: 'Are you also interested in credit card processing?',
      cardProcessingHint:
        'Because we build custom software instead of rigid platforms, we connect direct payment gateways so your business accepts cards securely with lower integration fees.',
    },
    step4: {
      title: 'Timeline & Free Demo',
      subtitle: 'Let us know your target launch window and whether you would like a walkthrough.',
      timelineLabel: 'When do you need your new solution?',
      timelineOptions: [
        { id: 'asap', label: 'ASAP' },
        { id: '1-3m', label: '1–3 months' },
        { id: '4-6m', label: '4–6 months' },
      ],
      demoLabel: 'Would you be interested in a free demo?',
      demoOptions: ['Yes', 'No', 'Maybe'],
      errorRequired: 'Please select your desired timeline and demo preference to submit.',
    },
    summaryLabels: {
      posHeader: 'POS / EASY KIOSKI DETAILS',
      needsPos: 'Needs POS / Kiosk',
      ownPos: 'Currently owns a POS',
      terminals: 'Terminals required',
      volume: 'Estimated monthly volume',
      posType: 'POS format required',
      cardProcessing: 'Card processing interest',
      step4Header: 'STEP 4 — TIMELINE & DEMO',
      timeline: 'Target timeline',
      demo: 'Free demo interest',
      interestedProduct: 'Pre-selected product',
    },
  },

  ES: {
    step4Short: 'Plazo y Demo',
    stepLabel4: (step) => `Paso ${step} de 4`,
    headerSubtitle4: 'Diagnóstico inteligente en 4 pasos para una propuesta a medida',
    patiBubble: {
      1: '¡Hola, soy Pati! Completa 4 pasos rápidos y prepararemos la solución ideal para tu negocio.',
      2: '¿Cuál es tu sector principal? Esto adapta las preguntas a tu operación real.',
      3: 'Cuéntanos cómo trabajas hoy — y si necesitas POS o autoservicio presencial, inclúyelo aquí.',
      4: '¡Último paso! Indícanos tu plazo ideal y si deseas ver una demostración gratuita.',
    },
    posToggle: {
      question: '¿Tu operación también necesita un sistema POS / Autoservicio presencial (Easy Kioski)?',
      yesLabel: 'Sí, necesito POS / Kiosko',
      yesSub: 'Ventas en mostrador, ferias, tiendas o food trucks',
      noLabel: 'No necesito POS por ahora',
      noSub: 'Solo busco sitio web, app, menú o reservas',
    },
    posQuestions: {
      sectionTitle: 'Detalles del Sistema POS / Autoservicio',
      sectionSub: 'Nos ayuda a recomendarte la configuración ideal con menores comisiones.',
      ownPosLabel: '¿Ya cuentas con un sistema POS actualmente?',
      yes: 'Sí',
      no: 'No',
      terminalsLabel: '¿Cuántos terminales o puntos de cobro necesitas?',
      terminalsOptions: ['1', '2', '3 – 5', 'Más de 5'],
      volumeLabel: '¿Cuánto estimas procesar mensualmente?',
      volumeOptions: [
        'Más de 100.000/mes',
        'De 40.000 a 100.000/mes',
        'De 10.000 a 40.000/mes',
        'De 1.000 a 10.000/mes',
        'Menos de 1.000/mes',
        'Aún no estoy seguro',
      ],
      posTypeLabel: '¿Qué tipo de sistema POS prefieres?',
      posTypeOptions: [
        { id: 'complete', label: 'Sistema POS Completo' },
        { id: 'tablet', label: 'Sistema en Tablet / iPad' },
        { id: 'software', label: 'Solo Software POS' },
        { id: 'unsure', label: 'No estoy seguro, quiero asesoría' },
      ],
      cardProcessingLabel: '¿También te interesa el procesamiento de tarjetas con bajas tasas?',
      cardProcessingHint:
        'Al desarrollar software a medida en lugar de plataformas rígidas, integramos pasarelas directas para cobrar con tarjeta de forma segura y económica.',
    },
    step4: {
      title: 'Plazo y Demostración',
      subtitle: 'Cuéntanos cuándo necesitas comenzar y si deseas ver una demo.',
      timelineLabel: '¿Para cuándo necesitas tu nueva solución?',
      timelineOptions: [
        { id: 'asap', label: 'Lo antes posible' },
        { id: '1-3m', label: '1 a 3 meses' },
        { id: '4-6m', label: '4 a 6 meses' },
      ],
      demoLabel: '¿Te interesaría ver una demostración gratuita?',
      demoOptions: ['Sí', 'No', 'Tal vez'],
      errorRequired: 'Por favor selecciona tu plazo deseado y preferencia de demostración.',
    },
    summaryLabels: {
      posHeader: 'DETALLES POS / EASY KIOSKI',
      needsPos: 'Necesita sistema POS',
      ownPos: 'Posee POS actualmente',
      terminals: 'Terminales requeridos',
      volume: 'Volumen mensual estimado',
      posType: 'Formato POS elegido',
      cardProcessing: 'Interés en cobro con tarjeta',
      step4Header: 'PASO 4 — PLAZO Y DEMOSTRACIÓN',
      timeline: 'Plazo estimado',
      demo: 'Interés en demo gratuita',
      interestedProduct: 'Producto de interés seleccionado',
    },
  },
};
