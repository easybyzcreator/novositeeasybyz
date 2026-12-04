import React, { useState, useRef } from 'react';
import {
  X,
  ArrowRight,
  ArrowLeft,
  Check,
  Send,
  UtensilsCrossed,
  Sparkles,
  Compass,
  Home,
  HeartHandshake,
  Layers,
  CheckCircle2,
  AlertCircle,
  MonitorSmartphone,
  Tablet,
  Laptop,
  HelpCircle,
  Clock,
  CreditCard,
  XCircle,
} from 'lucide-react';
import { Language } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { saveLead } from '../utils/leadsStore';
import { BRAND_INFO } from '../data/mockData';
import { DIAGNOSTIC_POS_AND_CLOSING } from '../data/diagnosticPosStep';
import { EasyByzLightbulbIcon } from './common/Doodles';

interface DiagnosticQuoteModalProps {
  onClose: () => void;
  mode?: 'modal' | 'page';
  closeButtonLabel?: string;
  preselectedContext?: string | null;
}

type SegmentId = '1' | '2' | '3' | '4' | '5' | '6';

interface Step3Question {
  id: string;
  label: string;
  type: 'single' | 'multi' | 'text';
  placeholder?: string;
  options?: string[];
}

interface SegmentConfig {
  id: SegmentId;
  title: string;
  questions: Step3Question[];
}

interface DiagnosticCopy {
  headerTitle: string;
  headerSubtitle: string;
  stepLabel: (step: number) => string;
  stepsShort: [string, string, string];
  step1: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    whatsappLabel: string;
    whatsappPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    locationLabel: string;
    locationPlaceholder: string;
    instagramLabel: string;
    instagramPlaceholder: string;
    websiteLabel: string;
    websitePlaceholder: string;
    stageLabel: string;
    stageOptions: string[];
  };
  step2: {
    title: string;
    subtitle: string;
  };
  step3: {
    title: string;
    subtitle: string;
    extraLabel: string;
    extraPlaceholder: string;
    multiHint: string;
  };
  buttons: {
    back: string;
    next: string;
    submitDiagnostic: string;
    close: string;
  };
  errors: {
    step1Required: string;
    step2Required: string;
    step3Required: string;
  };
  success: {
    title: string;
    desc: string;
  };
  segments: SegmentConfig[];
  summaryLabels: {
    header: string;
    step1: string;
    name: string;
    whatsapp: string;
    company: string;
    location: string;
    instagram: string;
    website: string;
    stage: string;
    step2: string;
    step3: string;
    extra: string;
    notInformed: string;
  };
}

const DIAGNOSTIC_COPY: Record<Language, DiagnosticCopy> = {
  PT: {
    headerTitle: 'SOLICITAR ORÇAMENTO',
    headerSubtitle: 'Diagnóstico inteligente em 3 etapas para uma proposta sob medida',
    stepLabel: (step) => `Etapa ${step} de 3`,
    stepsShort: ['Sobre Você', 'Segmento', 'Diagnóstico'],
    step1: {
      title: 'Sobre Você e Sua Marca',
      subtitle: 'Preencha seus dados para prepararmos uma proposta alinhada ao seu momento.',
      nameLabel: 'Nome completo',
      namePlaceholder: 'Seu nome completo',
      whatsappLabel: 'WhatsApp com código do país / DDI',
      whatsappPlaceholder: 'Ex: +1, +55, +351...',
      companyLabel: 'Nome da empresa ou projeto',
      companyPlaceholder: 'Nome da sua marca ou projeto',
      locationLabel: 'Cidade e País onde atua',
      locationPlaceholder: 'Ex: Orlando (EUA), São Paulo (Brasil), Lisboa (Portugal)...',
      instagramLabel: 'Instagram (opcional)',
      instagramPlaceholder: 'Ex: @suamarca',
      websiteLabel: 'Website atual (opcional)',
      websitePlaceholder: 'Ex: www.seusite.com',
      stageLabel: 'Tempo de atuação no mercado',
      stageOptions: [
        'Estou estruturando para lançar agora',
        'Menos de 1 ano',
        'De 1 a 3 anos',
        'Mais de 3 anos',
      ],
    },
    step2: {
      title: 'Qual é o seu segmento principal?',
      subtitle: 'Selecione 1 opção para personalizarmos as próximas perguntas para o seu negócio.',
    },
    step3: {
      title: 'Diagnóstico Rápido',
      subtitle: 'Responda de acordo com a rotina real da sua operação.',
      extraLabel: 'Quer contar algum detalhe extra sobre o seu negócio ou projeto? (opcional)',
      extraPlaceholder: 'Ex: prazo desejado, integrações específicas, ideias ou desafios...',
      multiHint: 'Pode marcar mais de uma opção',
    },
    buttons: {
      back: 'Voltar',
      next: 'Continuar',
      submitDiagnostic: 'Enviar Diagnóstico',
      close: 'Fechar',
    },
    errors: {
      step1Required: 'Por favor, preencha seu nome completo, WhatsApp com DDI e nome da empresa/projeto.',
      step2Required: 'Selecione seu segmento principal para continuar.',
      step3Required: 'Responda às perguntas do diagnóstico acima para concluir o envio.',
    },
    success: {
      title: 'Diagnóstico concluído!',
      desc: 'Recebemos todas as informações sobre o seu negócio. Nossa equipe analisará o seu diagnóstico e entrará em contato em até 24 horas.',
    },
    segments: [
      {
        id: '1',
        title: 'Gastronomia, Confeitaria, Food Truck ou Eventos',
        questions: [
          {
            id: 'gastro_foco',
            label: '1. Qual o foco principal da sua operação?',
            type: 'single',
            options: [
              'Restaurante, Cafeteria ou Marmitaria',
              'Confeitaria Artesanal, Bolos ou Doces',
              'Food Truck, Feira de Rua ou Eventos de Alto Fluxo',
            ],
          },
          {
            id: 'gastro_pedidos',
            label: '2. Como você recebe e atende pedidos hoje?',
            type: 'multi',
            options: [
              'Recebo pedidos manualmente pelo WhatsApp ou Direct',
              'Uso aplicativos de entrega (iFood, DoorDash, etc.) e pago taxas altas',
              'Tenho atendimento presencial no balcão/caixa e preciso agilizar filas',
            ],
          },
          {
            id: 'gastro_volume',
            label: '3. Qual o volume médio de pedidos por dia?',
            type: 'single',
            options: [
              'Começando agora / sob encomenda pontual',
              'Até 20 pedidos/dia',
              'De 20 a 80 pedidos/dia',
              'Mais de 80 pedidos/dia (alto fluxo)',
            ],
          },
        ],
      },
      {
        id: '2',
        title: 'Beleza, Estética, Barbearia, Unhas ou Depilação',
        questions: [
          {
            id: 'beleza_esp',
            label: '1. Qual é a sua especialidade?',
            type: 'single',
            options: [
              'Barbearia',
              'Nail Designer / Esmalteria / Manicure',
              'Estúdio de Depilação / Waxing',
              'Clínica de Estética, Salão Completo ou Sobrancelhas/Cílios',
            ],
          },
          {
            id: 'beleza_equipe',
            label: '2. Quantos profissionais atendem no seu espaço?',
            type: 'single',
            options: [
              'Apenas eu',
              'De 2 a 5 profissionais',
              'Mais de 5 profissionais',
            ],
          },
          {
            id: 'beleza_gargalo',
            label: '3. Qual o maior gargalo na sua rotina hoje?',
            type: 'multi',
            options: [
              'Perco muito tempo respondendo mensagens para agendar e remarcar',
              'Sofro com faltas e horários vagos de última hora',
              'Quero um aplicativo de agendamento próprio com a cara da minha marca',
            ],
          },
        ],
      },
      {
        id: '3',
        title: 'Agência de Turismo & Viagens em Grupo',
        questions: [
          {
            id: 'turismo_tipo',
            label: '1. Que tipo de viagem você organiza?',
            type: 'multi',
            options: [
              'Turismo pedagógico e excursões escolares',
              'Excursões de lazer, viagens em grupo ou corporativas',
              'Roteiros personalizados',
            ],
          },
          {
            id: 'turismo_entrega',
            label: '2. Como você entrega roteiros, horários e vouchers hoje?',
            type: 'single',
            options: [
              'Envio arquivos PDF e mensagens repetidas nos grupos de WhatsApp',
              'Uso planilhas ou e-mails',
              'Estou estruturando a agência agora',
            ],
          },
          {
            id: 'turismo_objetivo',
            label: '3. O que você busca resolver com tecnologia?',
            type: 'multi',
            options: [
              'Reduzir perguntas repetidas no WhatsApp antes e durante a viagem',
              'Centralizar QR Codes, bilhetes, checklists e roteiro dia a dia em um app próprio da agência',
              'Ter um website institucional moderno para captar novos grupos',
            ],
          },
        ],
      },
      {
        id: '4',
        title: 'Imóveis de Temporada & Hospedagem',
        questions: [
          {
            id: 'imoveis_tipo',
            label: '1. Quais tipos de imóveis você administra?',
            type: 'multi',
            options: [
              'Chácara ou Sítio',
              'Casa de Praia ou Casa de Campo',
              'Apartamento / Studio de Temporada',
            ],
          },
          {
            id: 'imoveis_qtd',
            label: '2. Quantos imóveis você gerencia?',
            type: 'single',
            options: [
              '1 imóvel',
              'De 2 a 5 imóveis',
              'Mais de 5 imóveis',
            ],
          },
          {
            id: 'imoveis_desafio',
            label: '3. Qual o seu maior desafio hoje?',
            type: 'multi',
            options: [
              'Dependo muito de Airbnb/Booking e quero receber reservas diretas sem taxas',
              'Perco tempo simulando datas, conferindo pagamentos e enviando regras de check-in no WhatsApp',
              'Preciso de um site/app próprio para profissionalizar o aluguel do meu imóvel',
            ],
          },
        ],
      },
      {
        id: '5',
        title: 'Neuropsicopedagogia, Clínicas, Escolas ou Famílias Atípicas (TDAH / TEA)',
        questions: [
          {
            id: 'neuro_perfil',
            label: '1. Qual é o seu perfil?',
            type: 'single',
            options: [
              'Neuropsicopedagoga(o), Terapeuta ou Clínica Especializada',
              'Escola, AEE ou Instituição de Ensino',
              'Pai, mãe ou responsável por criança/adolescente atípico (TDAH / TEA)',
              'Espaço recreativo, academia ou rede de apoio',
            ],
          },
          {
            id: 'neuro_ferramenta',
            label: '2. Qual ferramenta faz mais sentido para a sua rotina hoje?',
            type: 'multi',
            options: [
              'Mapeamento de perfil sensorial e gatilhos antes do primeiro atendimento ou adaptação escolar',
              'Organização visual de rotina diária, tarefas e previsibilidade para crianças/famílias',
              'Website institucional para apresentar minha clínica, escola ou trabalho profissional',
            ],
          },
        ],
      },
      {
        id: '6',
        title: 'Outro Negócio, Comércio ou Projeto Sob Medida',
        questions: [
          {
            id: 'outro_precisa',
            label: '1. O que você precisa construir hoje?',
            type: 'multi',
            options: [
              'Website Institucional ou Landing Page de alta conversão',
              'Aplicativo Web ou Sistema Customizado criado do zero para a rotina da minha empresa',
              'Sistema de Autoatendimento / POS para vendas rápidas no balcão ou eventos',
              'Ainda não sei — quero a consultoria da Easy Byz para indicar a melhor solução',
            ],
          },
          {
            id: 'outro_descricao',
            label: '2. Conte em poucas palavras o que sua empresa oferece e como atende seus clientes hoje',
            type: 'text',
            placeholder: 'Descreva brevemente seus serviços/produtos e como funciona o atendimento...',
          },
        ],
      },
    ],
    summaryLabels: {
      header: 'DIAGNÓSTICO DE PROJETO — EASY BYZ CREATOR',
      step1: 'ETAPA 1 — SOBRE A MARCA',
      name: 'Nome',
      whatsapp: 'WhatsApp',
      company: 'Empresa/Projeto',
      location: 'Cidade/País',
      instagram: 'Instagram',
      website: 'Website',
      stage: 'Tempo de atuação',
      step2: 'ETAPA 2 — SEGMENTO PRINCIPAL',
      step3: 'ETAPA 3 — DIAGNÓSTICO DO NEGÓCIO',
      extra: 'Detalhes extras',
      notInformed: 'Não informado',
    },
  },

  EN: {
    headerTitle: 'REQUEST A QUOTE',
    headerSubtitle: 'Smart 3-step diagnostic for a tailored software proposal',
    stepLabel: (step) => `Step ${step} of 3`,
    stepsShort: ['About You', 'Segment', 'Diagnostic'],
    step1: {
      title: 'About You & Your Brand',
      subtitle: 'Share your details so we can craft a proposal aligned with your stage.',
      nameLabel: 'Full name',
      namePlaceholder: 'Your full name',
      whatsappLabel: 'WhatsApp with country code',
      whatsappPlaceholder: 'Ex: +1, +55, +351...',
      companyLabel: 'Company or project name',
      companyPlaceholder: 'Your brand or project name',
      locationLabel: 'City & Country of operation',
      locationPlaceholder: 'Ex: Austin (USA), Lisbon (Portugal), Sydney (Australia)...',
      instagramLabel: 'Instagram (optional)',
      instagramPlaceholder: 'Ex: @yourbrand',
      websiteLabel: 'Current Website (optional)',
      websitePlaceholder: 'Ex: www.yoursite.com',
      stageLabel: 'Time in business',
      stageOptions: [
        'Structuring to launch now',
        'Less than 1 year',
        '1 to 3 years',
        'More than 3 years',
      ],
    },
    step2: {
      title: 'What is your main segment?',
      subtitle: 'Pick 1 option to customize the diagnostic questions for your business.',
    },
    step3: {
      title: 'Quick Diagnostic',
      subtitle: 'Answer based on how your day-to-day operation runs.',
      extraLabel: 'Any extra details you would like to share about your business or project? (optional)',
      extraPlaceholder: 'Ex: desired timeline, integrations, specific goals or challenges...',
      multiHint: 'Select all that apply',
    },
    buttons: {
      back: 'Back',
      next: 'Continue',
      submitDiagnostic: 'Submit Diagnostic',
      close: 'Close',
    },
    errors: {
      step1Required: 'Please enter your full name, WhatsApp with country code, and business/project name.',
      step2Required: 'Please choose your main segment to continue.',
      step3Required: 'Please answer the diagnostic questions above to finish submitting.',
    },
    success: {
      title: 'Diagnostic complete!',
      desc: 'We have received all your business details. Our team will review your diagnostic and get in touch within 24 hours.',
    },
    segments: [
      {
        id: '1',
        title: 'Food, Bakery, Food Truck or Events',
        questions: [
          {
            id: 'gastro_foco',
            label: '1. What is the main focus of your operation?',
            type: 'single',
            options: [
              'Restaurant, Café or Meal Prep',
              'Artisan Bakery, Cakes or Sweets',
              'Food Truck, Street Fair or High-Volume Events',
            ],
          },
          {
            id: 'gastro_pedidos',
            label: '2. How do you take and handle orders today?',
            type: 'multi',
            options: [
              'Manually via WhatsApp or Instagram DM',
              'Using delivery apps (DoorDash, UberEats, etc.) with high fees',
              'In-person counter service and I need faster queues',
            ],
          },
          {
            id: 'gastro_volume',
            label: '3. What is your average daily order volume?',
            type: 'single',
            options: [
              'Just starting / occasional custom orders',
              'Up to 20 orders/day',
              '20 to 80 orders/day',
              '80+ orders/day (high volume)',
            ],
          },
        ],
      },
      {
        id: '2',
        title: 'Beauty, Aesthetics, Barbershop, Nails or Waxing',
        questions: [
          {
            id: 'beleza_esp',
            label: '1. What is your specialty?',
            type: 'single',
            options: [
              'Barbershop',
              'Nail Studio / Manicure',
              'Waxing Studio',
              'Aesthetics Clinic, Full Salon or Brows/Lashes',
            ],
          },
          {
            id: 'beleza_equipe',
            label: '2. How many specialists work at your space?',
            type: 'single',
            options: [
              'Just me',
              '2 to 5 specialists',
              'More than 5 specialists',
            ],
          },
          {
            id: 'beleza_gargalo',
            label: '3. What is your biggest daily bottleneck?',
            type: 'multi',
            options: [
              'Spending too much time texting to book and reschedule',
              'No-shows and last-minute empty slots',
              'Wanting a custom booking app branded for my studio',
            ],
          },
        ],
      },
      {
        id: '3',
        title: 'Travel Agency & Group Tours',
        questions: [
          {
            id: 'turismo_tipo',
            label: '1. What type of trips do you organize?',
            type: 'multi',
            options: [
              'Educational tourism and school field trips',
              'Leisure group tours or corporate travel',
              'Custom itineraries',
            ],
          },
          {
            id: 'turismo_entrega',
            label: '2. How do you deliver schedules and vouchers today?',
            type: 'single',
            options: [
              'Sending PDFs and repeated messages in WhatsApp groups',
              'Using spreadsheets or emails',
              'Structuring the agency right now',
            ],
          },
          {
            id: 'turismo_objetivo',
            label: '3. What do you want technology to solve?',
            type: 'multi',
            options: [
              'Reduce repeated WhatsApp questions before and during trips',
              'Centralize QR codes, tickets, checklists, and day-by-day itineraries in an agency app',
              'Have a modern website to attract new groups',
            ],
          },
        ],
      },
      {
        id: '4',
        title: 'Vacation Rentals & Hospitality',
        questions: [
          {
            id: 'imoveis_tipo',
            label: '1. Which property types do you manage?',
            type: 'multi',
            options: [
              'Country Retreat / Ranch',
              'Beach House or Countryside Home',
              'Vacation Apartment / Studio',
            ],
          },
          {
            id: 'imoveis_qtd',
            label: '2. How many properties do you manage?',
            type: 'single',
            options: [
              '1 property',
              '2 to 5 properties',
              'More than 5 properties',
            ],
          },
          {
            id: 'imoveis_desafio',
            label: '3. What is your biggest challenge today?',
            type: 'multi',
            options: [
              'Relying heavily on Airbnb/Booking and wanting fee-free direct bookings',
              'Wasting time quoting dates, checking payments, and sending check-in rules on WhatsApp',
              'Needing my own website/app to professionalize rentals',
            ],
          },
        ],
      },
      {
        id: '5',
        title: 'Neuropsychopedagogy, Clinics, Schools or Neurodivergent Families (ADHD / ASD)',
        questions: [
          {
            id: 'neuro_perfil',
            label: '1. What is your profile?',
            type: 'single',
            options: [
              'Neuropsychopedagogue, Therapist or Specialized Clinic',
              'School, Special Ed or Educational Institution',
              'Parent or guardian of a neurodivergent child/teen (ADHD / ASD)',
              'Recreational space, studio or support network',
            ],
          },
          {
            id: 'neuro_ferramenta',
            label: '2. Which tool fits your routine best today?',
            type: 'multi',
            options: [
              'Sensory profile & trigger mapping prior to first session or school onboarding',
              'Visual daily routine, task organization, and predictability for kids/families',
              'Institutional website to showcase my clinic, school, or practice',
            ],
          },
        ],
      },
      {
        id: '6',
        title: 'Other Business, Retail or Custom Project',
        questions: [
          {
            id: 'outro_precisa',
            label: '1. What do you need to build today?',
            type: 'multi',
            options: [
              'High-converting Website or Landing Page',
              'Custom Web App or System tailored from scratch for my operations',
              'Self-Service Kiosk / Fast POS for counters or events',
              'Not sure yet — I want Easy Byz consulting to recommend the best solution',
            ],
          },
          {
            id: 'outro_descricao',
            label: '2. Briefly describe what your company offers and how you serve clients today',
            type: 'text',
            placeholder: 'Share a short overview of your services/products and workflow...',
          },
        ],
      },
    ],
    summaryLabels: {
      header: 'PROJECT DIAGNOSTIC — EASY BYZ CREATOR',
      step1: 'STEP 1 — ABOUT THE BRAND',
      name: 'Name',
      whatsapp: 'WhatsApp',
      company: 'Business/Project',
      location: 'City/Country',
      instagram: 'Instagram',
      website: 'Website',
      stage: 'Time in business',
      step2: 'STEP 2 — MAIN SEGMENT',
      step3: 'STEP 3 — BUSINESS DIAGNOSTIC',
      extra: 'Extra details',
      notInformed: 'Not provided',
    },
  },

  ES: {
    headerTitle: 'SOLICITAR PRESUPUESTO',
    headerSubtitle: 'Diagnóstico inteligente en 3 pasos para una propuesta a medida',
    stepLabel: (step) => `Paso ${step} de 3`,
    stepsShort: ['Sobre Ti', 'Segmento', 'Diagnóstico'],
    step1: {
      title: 'Sobre Ti y Tu Marca',
      subtitle: 'Completa tus datos para preparar una propuesta alineada a tu negocio.',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Tu nombre completo',
      whatsappLabel: 'WhatsApp con código de país',
      whatsappPlaceholder: 'Ej: +1, +55, +351...',
      companyLabel: 'Nombre de empresa o proyecto',
      companyPlaceholder: 'Nombre de tu marca o proyecto',
      locationLabel: 'Ciudad y País donde operas',
      locationPlaceholder: 'Ej: Madrid (España), Miami (EE.UU.), São Paulo...',
      instagramLabel: 'Instagram (opcional)',
      instagramPlaceholder: 'Ej: @tumarca',
      websiteLabel: 'Sitio Web actual (opcional)',
      websitePlaceholder: 'Ej: www.tusitio.com',
      stageLabel: 'Tiempo de trayectoria',
      stageOptions: [
        'Estructurando para lanzar ahora',
        'Menos de 1 año',
        'De 1 a 3 años',
        'Más de 3 años',
      ],
    },
    step2: {
      title: '¿Cuál es tu segmento principal?',
      subtitle: 'Elige 1 opción para adaptar las siguientes preguntas a tu negocio.',
    },
    step3: {
      title: 'Diagnóstico Rápido',
      subtitle: 'Responde según la operación real de tu negocio.',
      extraLabel: '¿Quieres contar algún detalle extra sobre tu negocio o proyecto? (opcional)',
      extraPlaceholder: 'Ej: plazos deseados, integraciones, metas o desafíos...',
      multiHint: 'Puedes elegir varias opciones',
    },
    buttons: {
      back: 'Volver',
      next: 'Continuar',
      submitDiagnostic: 'Enviar Diagnóstico',
      close: 'Cerrar',
    },
    errors: {
      step1Required: 'Por favor completa tu nombre, WhatsApp con código de país y nombre de la empresa.',
      step2Required: 'Selecciona tu segmento principal para continuar.',
      step3Required: 'Responde las preguntas del diagnóstico para finalizar.',
    },
    success: {
      title: '¡Diagnóstico completado!',
      desc: 'Recibimos toda la información sobre tu negocio. Nuestro equipo analizará tu diagnóstico y se pondrá en contacto contigo en un plazo de hasta 24 horas.',
    },
    segments: [
      {
        id: '1',
        title: 'Gastronomía, Repostería, Food Truck o Eventos',
        questions: [
          {
            id: 'gastro_foco',
            label: '1. ¿Cuál es el foco principal de tu operación?',
            type: 'single',
            options: [
              'Restaurante, Cafetería o Viandas',
              'Repostería Artesanal, Pasteles o Dulces',
              'Food Truck, Feria Callejera o Eventos de Alto Flujo',
            ],
          },
          {
            id: 'gastro_pedidos',
            label: '2. ¿Cómo recibes y atiendes pedidos hoy?',
            type: 'multi',
            options: [
              'Manualmente por WhatsApp o Instagram Direct',
              'Uso apps de entrega (iFood, DoorDash, etc.) y pago altas comisiones',
              'Atiendo en mostrador/caja y necesito agilizar filas',
            ],
          },
          {
            id: 'gastro_volume',
            label: '3. ¿Cuál es tu volumen promedio diario de pedidos?',
            type: 'single',
            options: [
              'Empezando ahora / bajo pedido puntual',
              'Hasta 20 pedidos/día',
              'De 20 a 80 pedidos/día',
              'Más de 80 pedidos/día (alto flujo)',
            ],
          },
        ],
      },
      {
        id: '2',
        title: 'Belleza, Estética, Barbería, Uñas o Depilación',
        questions: [
          {
            id: 'beleza_esp',
            label: '1. ¿Cuál es tu especialidad?',
            type: 'single',
            options: [
              'Barbería',
              'Nail Designer / Manicura',
              'Estudio de Depilación / Waxing',
              'Clínica de Estética, Salón Completo o Cejas/Pestañas',
            ],
          },
          {
            id: 'beleza_equipe',
            label: '2. ¿Cuántos profesionales atienden en tu espacio?',
            type: 'single',
            options: [
              'Solo yo',
              'De 2 a 5 profesionales',
              'Más de 5 profesionales',
            ],
          },
          {
            id: 'beleza_gargalo',
            label: '3. ¿Cuál es tu mayor cuello de botella hoy?',
            type: 'multi',
            options: [
              'Pierdo mucho tiempo respondiendo mensajes para agendar y reprogramar',
              'Sufro con inasistencias y horarios vacíos de último minuto',
              'Quiero una app de reservas propia con la identidad de mi marca',
            ],
          },
        ],
      },
      {
        id: '3',
        title: 'Agencia de Turismo y Viajes en Grupo',
        questions: [
          {
            id: 'turismo_tipo',
            label: '1. ¿Qué tipo de viaje organizas?',
            type: 'multi',
            options: [
              'Turismo pedagógico y excursiones escolares',
              'Excursiones de ocio, viajes grupales o corporativos',
              'Itinerarios personalizados',
            ],
          },
          {
            id: 'turismo_entrega',
            label: '2. ¿Cómo entregas itinerarios, horarios y vouchers hoy?',
            type: 'single',
            options: [
              'Envío archivos PDF y mensajes repetidos en grupos de WhatsApp',
              'Uso planillas o correos electrónicos',
              'Estoy estructurando la agencia ahora',
            ],
          },
          {
            id: 'turismo_objetivo',
            label: '3. ¿Qué buscas resolver con tecnología?',
            type: 'multi',
            options: [
              'Reducir preguntas repetidas en WhatsApp antes y durante el viaje',
              'Centralizar QR Codes, tickets, checklists e itinerario diario en una app propia',
              'Tener un sitio web moderno para captar nuevos grupos',
            ],
          },
        ],
      },
      {
        id: '4',
        title: 'Alquiler Temporario y Hospedaje',
        questions: [
          {
            id: 'imoveis_tipo',
            label: '1. ¿Qué tipos de propiedades administras?',
            type: 'multi',
            options: [
              'Casa Quinta o Finca',
              'Casa de Playa o Casa de Campo',
              'Departamento / Studio Temporario',
            ],
          },
          {
            id: 'imoveis_qtd',
            label: '2. ¿Cuántas propiedades gestionas?',
            type: 'single',
            options: [
              '1 propiedad',
              'De 2 a 5 propiedades',
              'Más de 5 propiedades',
            ],
          },
          {
            id: 'imoveis_desafio',
            label: '3. ¿Cuál es tu mayor desafío hoy?',
            type: 'multi',
            options: [
              'Dependo mucho de Airbnb/Booking y quiero reservas directas sin comisiones',
              'Pierdo tiempo simulando fechas, revisando pagos y enviando reglas por WhatsApp',
              'Necesito un sitio/app propio para profesionalizar mi alquiler',
            ],
          },
        ],
      },
      {
        id: '5',
        title: 'Neuropsicopedagogía, Clínicas, Escuelas o Familias Atípicas (TDAH / TEA)',
        questions: [
          {
            id: 'neuro_perfil',
            label: '1. ¿Cuál es tu perfil?',
            type: 'single',
            options: [
              'Neuropsicopedagoga(o), Terapeuta o Clínica Especializada',
              'Escuela, AEE o Institución Educativa',
              'Padre, madre o tutor de niño/adolescente atípico (TDAH / TEA)',
              'Espacio recreativo, gimnasio o red de apoyo',
            ],
          },
          {
            id: 'neuro_ferramenta',
            label: '2. ¿Qué herramienta tiene más sentido para tu rutina hoy?',
            type: 'multi',
            options: [
              'Mapeo de perfil sensorial y detonantes antes de la primera sesión o adaptación escolar',
              'Organización visual de rutina diaria, tareas y previsibilidad para niños/familias',
              'Sitio web institucional para presentar mi clínica, escuela o trabajo',
            ],
          },
        ],
      },
      {
        id: '6',
        title: 'Otro Negocio, Comercio o Proyecto a Medida',
        questions: [
          {
            id: 'outro_precisa',
            label: '1. ¿Qué necesitas construir hoy?',
            type: 'multi',
            options: [
              'Sitio Web Institucional o Landing Page de alta conversión',
              'Aplicación Web o Sistema Personalizado creado desde cero',
              'Sistema de Autoservicio / POS para ventas rápidas en mostrador o eventos',
              'Aún no sé — quiero la asesoría de Easy Byz para indicar la mejor solución',
            ],
          },
          {
            id: 'outro_descricao',
            label: '2. Cuéntanos brevemente qué ofrece tu empresa y cómo atiende hoy',
            type: 'text',
            placeholder: 'Describe brevemente tus productos/servicios y cómo funciona la atención...',
          },
        ],
      },
    ],
    summaryLabels: {
      header: 'DIAGNÓSTICO DE PROYECTO — EASY BYZ CREATOR',
      step1: 'PASO 1 — SOBRE LA MARCA',
      name: 'Nombre',
      whatsapp: 'WhatsApp',
      company: 'Empresa/Proyecto',
      location: 'Ciudad/País',
      instagram: 'Instagram',
      website: 'Sitio Web',
      stage: 'Trayectoria',
      step2: 'PASO 2 — SEGMENTO PRINCIPAL',
      step3: 'PASO 3 — DIAGNÓSTICO DEL NEGOCIO',
      extra: 'Detalles adicionales',
      notInformed: 'No informado',
    },
  },
};

const SEGMENT_ICONS: Record<SegmentId, React.ComponentType<{ className?: string }>> = {
  '1': UtensilsCrossed,
  '2': Sparkles,
  '3': Compass,
  '4': Home,
  '5': HeartHandshake,
  '6': Layers,
};

export const DiagnosticQuoteModal: React.FC<DiagnosticQuoteModalProps> = ({
  onClose,
  mode = 'modal',
  closeButtonLabel,
  preselectedContext,
}) => {
  const { language } = useLanguage();
  const copy = DIAGNOSTIC_COPY[language] || DIAGNOSTIC_COPY.PT;
  const posCopy = DIAGNOSTIC_POS_AND_CLOSING[language] || DIAGNOSTIC_POS_AND_CLOSING.PT;
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const parsedContext = React.useMemo(() => {
    if (!preselectedContext) return { segId: null as SegmentId | null, productName: '' };
    const [rawSeg, ...rest] = preselectedContext.split('::');
    const validSeg = (['1', '2', '3', '4', '5', '6'] as SegmentId[]).includes(rawSeg as SegmentId)
      ? (rawSeg as SegmentId)
      : null;
    return {
      segId: validSeg,
      productName: rest.join('::').trim(),
    };
  }, [preselectedContext]);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // Step 1 state
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [cityCountry, setCityCountry] = useState('');
  const [instagram, setInstagram] = useState('');
  const [website, setWebsite] = useState('');
  const [marketStage, setMarketStage] = useState('');

  // Step 2 state
  const [segmentId, setSegmentId] = useState<SegmentId | null>(parsedContext.segId);

  // Step 3 state
  const [singleAnswers, setSingleAnswers] = useState<Record<string, string>>({});
  const [multiAnswers, setMultiAnswers] = useState<Record<string, string[]>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});

  // Conditional POS questions inside Step 3
  const [needsPos, setNeedsPos] = useState<'yes' | 'no' | ''>(
    parsedContext.productName.toLowerCase().includes('kioski') ? 'yes' : ''
  );
  const [ownsPos, setOwnsPos] = useState<'yes' | 'no' | ''>('');
  const [terminalsCount, setTerminalsCount] = useState('');
  const [monthlyVolume, setMonthlyVolume] = useState('');
  const [posType, setPosType] = useState('');
  const [cardProcessing, setCardProcessing] = useState<'yes' | 'no' | ''>('');

  // Step 4 state (Timeline, Demo, Extra Notes)
  const [timeline, setTimeline] = useState('');
  const [demoInterest, setDemoInterest] = useState('');
  const [extraNotes, setExtraNotes] = useState('');

  React.useEffect(() => {
    if (parsedContext.segId) {
      setSegmentId(parsedContext.segId);
    }
    if (parsedContext.productName.toLowerCase().includes('kioski')) {
      setNeedsPos('yes');
    }
  }, [parsedContext]);

  const selectedSegment = copy.segments.find((s) => s.id === segmentId) || null;

  const scrollTop = () => {
    if (mode === 'page') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSegment = (id: SegmentId) => {
    if (id !== segmentId) {
      setSegmentId(id);
      setSingleAnswers({});
      setMultiAnswers({});
      setTextAnswers({});
    }
    setErrorMsg('');
  };

  const toggleMultiOption = (qId: string, option: string) => {
    setErrorMsg('');
    setMultiAnswers((prev) => {
      const current = prev[qId] || [];
      const exists = current.includes(option);
      return {
        ...prev,
        [qId]: exists ? current.filter((item) => item !== option) : [...current, option],
      };
    });
  };

  const handleNext = () => {
    setErrorMsg('');
    if (step === 1) {
      if (!fullName.trim() || !whatsapp.trim() || !companyName.trim()) {
        setErrorMsg(copy.errors.step1Required);
        scrollTop();
        return;
      }
      setStep(2);
      scrollTop();
      return;
    }

    if (step === 2) {
      if (!segmentId) {
        setErrorMsg(copy.errors.step2Required);
        scrollTop();
        return;
      }
      setStep(3);
      scrollTop();
      return;
    }

    if (step === 3) {
      if (!selectedSegment) {
        setErrorMsg(copy.errors.step2Required);
        scrollTop();
        return;
      }

      const hasMissingQuestion = selectedSegment.questions.some((q) => {
        if (q.type === 'single') return !singleAnswers[q.id];
        if (q.type === 'multi') return (multiAnswers[q.id] || []).length === 0;
        if (q.type === 'text') return !(textAnswers[q.id] || '').trim();
        return false;
      });

      if (hasMissingQuestion) {
        setErrorMsg(copy.errors.step3Required);
        scrollTop();
        return;
      }

      setStep(4);
      scrollTop();
    }
  };

  const handleBack = () => {
    setErrorMsg('');
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
    if (step === 4) setStep(3);
    scrollTop();
  };

  const buildDiagnosticSummary = (): string => {
    const L = copy.summaryLabels;
    const PL = posCopy.summaryLabels;
    const lines: string[] = [];

    if (parsedContext.productName) {
      lines.push(`• ${PL.interestedProduct}: ${parsedContext.productName}`, '');
    }

    lines.push(
      L.step1,
      `• ${L.name}: ${fullName.trim()}`,
      `• ${L.whatsapp}: ${whatsapp.trim()}`,
      `• ${L.company}: ${companyName.trim()}`,
      `• ${L.location}: ${cityCountry.trim() || L.notInformed}`
    );

    if (instagram.trim()) {
      lines.push(`• ${L.instagram}: ${instagram.trim()}`);
    }
    if (website.trim()) {
      lines.push(`• ${L.website}: ${website.trim()}`);
    }
    if (marketStage) {
      lines.push(`• ${L.stage}: ${marketStage}`);
    }

    if (selectedSegment) {
      lines.push('', L.step2, `• ${selectedSegment.title}`);
      lines.push('', L.step3);

      selectedSegment.questions.forEach((q) => {
        if (q.type === 'single') {
          const val = singleAnswers[q.id];
          if (val) {
            lines.push(`• ${q.label}\n  → ${val}`);
          }
        } else if (q.type === 'multi') {
          const vals = multiAnswers[q.id] || [];
          if (vals.length > 0) {
            lines.push(`• ${q.label}\n  → ${vals.join(' | ')}`);
          }
        } else if (q.type === 'text') {
          const val = (textAnswers[q.id] || '').trim();
          if (val) {
            lines.push(`• ${q.label}\n  → ${val}`);
          }
        }
      });
    }

    if (needsPos) {
      lines.push(
        '',
        PL.posHeader,
        `• ${PL.needsPos}: ${needsPos === 'yes' ? posCopy.posQuestions.yes : posCopy.posQuestions.no}`
      );
      if (needsPos === 'yes') {
        if (ownsPos) {
          lines.push(
            `• ${PL.ownPos}: ${ownsPos === 'yes' ? posCopy.posQuestions.yes : posCopy.posQuestions.no}`
          );
        }
        if (terminalsCount) lines.push(`• ${PL.terminals}: ${terminalsCount}`);
        if (monthlyVolume) lines.push(`• ${PL.volume}: ${monthlyVolume}`);
        if (posType) lines.push(`• ${PL.posType}: ${posType}`);
        if (cardProcessing) {
          lines.push(
            `• ${PL.cardProcessing}: ${
              cardProcessing === 'yes' ? posCopy.posQuestions.yes : posCopy.posQuestions.no
            }`
          );
        }
      }
    }

    lines.push('', PL.step4Header);
    if (timeline) lines.push(`• ${PL.timeline}: ${timeline}`);
    if (demoInterest) lines.push(`• ${PL.demo}: ${demoInterest}`);

    if (extraNotes.trim()) {
      lines.push('', `• ${L.extra}:\n  → ${extraNotes.trim()}`);
    }

    return lines.join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedSegment) {
      setErrorMsg(copy.errors.step2Required);
      return;
    }

    if (!timeline || !demoInterest) {
      setErrorMsg(posCopy.step4.errorRequired);
      scrollTop();
      return;
    }

    const diagnosticSummary = buildDiagnosticSummary();

    saveLead({
      type: 'parceiro',
      name: `${fullName.trim()} (${companyName.trim()})`,
      contact: whatsapp.trim(),
      phone: whatsapp.trim(),
      cityState: cityCountry.trim() || 'Global',
      message: diagnosticSummary,
    });

    setSubmitted(true);
    scrollTop();
  };

  const progressPercent = submitted ? 100 : (step / 4) * 100;
  const allStepsShort = [
    copy.stepsShort[0],
    copy.stepsShort[1],
    copy.stepsShort[2],
    posCopy.step4Short,
  ];

  const cardContent = (
    <div
      className={
        mode === 'page'
          ? 'relative w-full max-w-3xl mx-auto flex flex-col bg-white rounded-2xl shadow-2xl border border-amber-200/80 overflow-hidden text-stone-900'
          : 'relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl border border-amber-200/80 overflow-hidden text-stone-900 animate-in zoom-in-95'
      }
    >
        {/* Brand Header */}
        <div className="bg-gradient-to-r from-[#412213] via-[#4d2817] to-[#2e170d] px-5 sm:px-7 py-4 sm:py-5 text-white shrink-0 relative">
          {mode === 'modal' && (
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-black/30 hover:bg-black/50 text-white transition cursor-pointer"
              aria-label={copy.buttons.close}
            >
              <X className="w-5 h-5" />
            </button>
          )}

          <div className={`flex items-center gap-3 ${mode === 'modal' ? 'pr-8' : ''}`}>
            <EasyByzLightbulbIcon className="w-6 h-9 shrink-0" color="#ffffff" />
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h3
                  id="diagnostic-modal-title"
                  className="font-brand font-black text-base sm:text-xl uppercase tracking-wide text-[#de8a27]"
                >
                  {copy.headerTitle}
                </h3>
                {!submitted && (
                  <span className="text-[11px] font-brand font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-amber-200">
                    {posCopy.stepLabel4(step)}
                  </span>
                )}
              </div>
              <p className="text-[11px] sm:text-xs text-amber-100/90 font-medium leading-relaxed mt-0.5">
                {posCopy.headerSubtitle4}
              </p>
            </div>
          </div>
        </div>

        {/* Minimalist Progress Bar (4 steps) */}
        <div className="bg-[#faf5ec] border-b border-stone-200/80 px-5 sm:px-7 py-2.5 shrink-0">
          <div className="flex items-center justify-between text-[11px] font-brand font-bold uppercase tracking-wider mb-1.5 gap-2">
            {allStepsShort.map((label, idx) => {
              const stepNum = (idx + 1) as 1 | 2 | 3 | 4;
              const isActive = !submitted && step === stepNum;
              const isDone = submitted || step > stepNum;
              return (
                <span
                  key={label}
                  className={`flex items-center gap-1 transition-colors ${
                    isActive
                      ? 'text-[#de8a27]'
                      : isDone
                      ? 'text-[#412213]'
                      : 'text-stone-400'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full inline-flex items-center justify-center text-[10px] font-black shrink-0 ${
                      isActive
                        ? 'bg-[#de8a27] text-white'
                        : isDone
                        ? 'bg-[#412213] text-white'
                        : 'bg-stone-200 text-stone-500'
                    }`}
                  >
                    {isDone && !isActive ? <Check className="w-2.5 h-2.5" /> : stepNum}
                  </span>
                  <span className="hidden xs:inline sm:inline truncate">{label}</span>
                </span>
              );
            })}
          </div>
          <div className="w-full h-1.5 bg-stone-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#de8a27] rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Scrollable Body */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col flex-1 min-h-0"
        >
          <div
            ref={scrollContainerRef}
            className={
              mode === 'page'
                ? 'p-5 sm:p-8 space-y-5'
                : 'flex-1 overflow-y-auto p-5 sm:p-7 space-y-5'
            }
          >
            {/* Friendly Pati conversational banner */}
            {!submitted && (
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#faf5ec] border border-amber-200/80">
                <img
                  src={BRAND_INFO.founderImageUrl}
                  alt="Pati - Easy Byz Creator"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-full object-cover object-top border-2 border-[#de8a27] shrink-0"
                />
                <div className="min-w-0">
                  <span className="block font-brand font-black text-[11px] uppercase tracking-wider text-[#de8a27]">
                    Pati · Easy Byz Creator
                  </span>
                  <p className="text-xs sm:text-sm text-[#412213] font-medium leading-snug mt-0.5">
                    {posCopy.patiBubble[step]}
                  </p>
                </div>
              </div>
            )}

            {parsedContext.productName && !submitted && (
              <div className="px-3.5 py-2.5 rounded-xl bg-amber-50/90 border border-[#de8a27]/40 text-xs font-brand font-bold text-[#412213] flex items-center justify-between gap-2">
                <span>
                  {posCopy.summaryLabels.interestedProduct}:{' '}
                  <strong className="text-[#de8a27]">{parsedContext.productName}</strong>
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-[#de8a27]/40 text-[#412213] flex items-start gap-2.5 text-xs sm:text-sm font-medium">
                <AlertCircle className="w-4 h-4 text-[#de8a27] shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {submitted ? (
              <div className="py-8 sm:py-10 text-center flex flex-col items-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-green-100 text-green-700 flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-2 max-w-md">
                  <h4 className="font-brand font-black text-xl sm:text-2xl text-[#412213]">
                    {copy.success.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {copy.success.desc}
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-8 py-3 rounded-xl bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md transition cursor-pointer"
                  >
                    {closeButtonLabel || copy.buttons.close}
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* ETAPA 1 */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-brand font-black text-base sm:text-lg text-[#412213]">
                        {copy.step1.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                        {copy.step1.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="diag-full-name"
                          className="block text-[11px] font-brand font-bold uppercase tracking-wider text-[#412213] mb-1"
                        >
                          {copy.step1.nameLabel} <span className="text-[#de8a27]">*</span>
                        </label>
                        <input
                          id="diag-full-name"
                          type="text"
                          required
                          placeholder={copy.step1.namePlaceholder}
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="diag-whatsapp"
                          className="block text-[11px] font-brand font-bold uppercase tracking-wider text-[#412213] mb-1"
                        >
                          {copy.step1.whatsappLabel} <span className="text-[#de8a27]">*</span>
                        </label>
                        <input
                          id="diag-whatsapp"
                          type="tel"
                          required
                          inputMode="tel"
                          placeholder={copy.step1.whatsappPlaceholder}
                          value={whatsapp}
                          onChange={(e) => {
                            setWhatsapp(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition font-mono"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="diag-company"
                          className="block text-[11px] font-brand font-bold uppercase tracking-wider text-[#412213] mb-1"
                        >
                          {copy.step1.companyLabel} <span className="text-[#de8a27]">*</span>
                        </label>
                        <input
                          id="diag-company"
                          type="text"
                          required
                          placeholder={copy.step1.companyPlaceholder}
                          value={companyName}
                          onChange={(e) => {
                            setCompanyName(e.target.value);
                            if (errorMsg) setErrorMsg('');
                          }}
                          className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="diag-location"
                          className="block text-[11px] font-brand font-bold uppercase tracking-wider text-[#412213] mb-1"
                        >
                          {copy.step1.locationLabel}
                        </label>
                        <input
                          id="diag-location"
                          type="text"
                          placeholder={copy.step1.locationPlaceholder}
                          value={cityCountry}
                          onChange={(e) => setCityCountry(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="diag-instagram"
                          className="block text-[11px] font-brand font-bold uppercase tracking-wider text-[#412213] mb-1"
                        >
                          {copy.step1.instagramLabel}
                        </label>
                        <input
                          id="diag-instagram"
                          type="text"
                          placeholder={copy.step1.instagramPlaceholder}
                          value={instagram}
                          onChange={(e) => setInstagram(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="diag-website"
                          className="block text-[11px] font-brand font-bold uppercase tracking-wider text-[#412213] mb-1"
                        >
                          {copy.step1.websiteLabel}
                        </label>
                        <input
                          id="diag-website"
                          type="text"
                          placeholder={copy.step1.websitePlaceholder}
                          value={website}
                          onChange={(e) => setWebsite(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition"
                        />
                      </div>
                    </div>

                    <div>
                      <span className="block text-[11px] font-brand font-bold uppercase tracking-wider text-[#412213] mb-2">
                        {copy.step1.stageLabel}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {copy.step1.stageOptions.map((option) => {
                          const active = marketStage === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setMarketStage(option)}
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition flex items-center justify-between gap-2 cursor-pointer ${
                                active
                                  ? 'bg-amber-50 border-[#de8a27] text-[#412213] font-bold shadow-xs'
                                  : 'bg-stone-50/70 border-stone-200 text-stone-700 hover:border-[#de8a27]/50 hover:bg-white'
                              }`}
                            >
                              <span>{option}</span>
                              <span
                                className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                                  active
                                    ? 'bg-[#de8a27] border-[#de8a27] text-white'
                                    : 'border-stone-300 bg-white'
                                }`}
                              >
                                {active && <Check className="w-2.5 h-2.5" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* ETAPA 2 */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-brand font-black text-base sm:text-lg text-[#412213]">
                        {copy.step2.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                        {copy.step2.subtitle}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {copy.segments.map((seg) => {
                        const IconComp = SEGMENT_ICONS[seg.id];
                        const active = segmentId === seg.id;
                        return (
                          <button
                            key={seg.id}
                            type="button"
                            onClick={() => handleSelectSegment(seg.id)}
                            className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3 cursor-pointer ${
                              active
                                ? 'bg-amber-50/90 border-[#de8a27] ring-1 ring-[#de8a27]/40 shadow-sm'
                                : 'bg-stone-50/70 border-stone-200 hover:border-[#de8a27]/50 hover:bg-white'
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg shrink-0 transition ${
                                active
                                  ? 'bg-[#de8a27] text-white'
                                  : 'bg-white border border-stone-200 text-[#412213]'
                              }`}
                            >
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <span
                                className={`block text-xs sm:text-sm leading-snug ${
                                  active
                                    ? 'font-brand font-black text-[#412213]'
                                    : 'font-brand font-bold text-stone-800'
                                }`}
                              >
                                {seg.title}
                              </span>
                            </div>
                            <span
                              className={`w-4 h-4 rounded-full border shrink-0 mt-0.5 flex items-center justify-center ${
                                active
                                  ? 'bg-[#de8a27] border-[#de8a27] text-white'
                                  : 'border-stone-300 bg-white'
                              }`}
                            >
                              {active && <Check className="w-2.5 h-2.5" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ETAPA 3 */}
                {step === 3 && selectedSegment && (
                  <div className="space-y-5">
                    <div className="pb-3 border-b border-stone-100">
                      <span className="inline-block text-[11px] font-brand font-black uppercase tracking-wider text-[#de8a27]">
                        {selectedSegment.title}
                      </span>
                      <h4 className="font-brand font-black text-base sm:text-lg text-[#412213] mt-0.5">
                        {copy.step3.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                        {copy.step3.subtitle}
                      </p>
                    </div>

                    {selectedSegment.questions.map((q) => (
                      <div key={q.id} className="space-y-2">
                        <div className="flex items-baseline justify-between gap-2 flex-wrap">
                          <label className="block text-xs sm:text-sm font-brand font-extrabold text-[#412213]">
                            {q.label}
                          </label>
                          {q.type === 'multi' && (
                            <span className="text-[11px] font-medium text-stone-400">
                              {copy.step3.multiHint}
                            </span>
                          )}
                        </div>

                        {q.type === 'single' && q.options && (
                          <div className="space-y-2">
                            {q.options.map((opt) => {
                              const active = singleAnswers[q.id] === opt;
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => {
                                    setErrorMsg('');
                                    setSingleAnswers((prev) => ({ ...prev, [q.id]: opt }));
                                  }}
                                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between gap-3 cursor-pointer ${
                                    active
                                      ? 'bg-amber-50 border-[#de8a27] text-[#412213] font-bold shadow-xs'
                                      : 'bg-stone-50/70 border-stone-200 text-stone-700 hover:border-[#de8a27]/50 hover:bg-white'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  <span
                                    className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                                      active
                                        ? 'bg-[#de8a27] border-[#de8a27] text-white'
                                        : 'border-stone-300 bg-white'
                                    }`}
                                  >
                                    {active && <Check className="w-2.5 h-2.5" />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {q.type === 'multi' && q.options && (
                          <div className="space-y-2">
                            {q.options.map((opt) => {
                              const active = (multiAnswers[q.id] || []).includes(opt);
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => toggleMultiOption(q.id, opt)}
                                  className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between gap-3 cursor-pointer ${
                                    active
                                      ? 'bg-amber-50 border-[#de8a27] text-[#412213] font-bold shadow-xs'
                                      : 'bg-stone-50/70 border-stone-200 text-stone-700 hover:border-[#de8a27]/50 hover:bg-white'
                                  }`}
                                >
                                  <span>{opt}</span>
                                  <span
                                    className={`w-4 h-4 rounded border shrink-0 flex items-center justify-center ${
                                      active
                                        ? 'bg-[#de8a27] border-[#de8a27] text-white'
                                        : 'border-stone-300 bg-white'
                                    }`}
                                  >
                                    {active && <Check className="w-2.5 h-2.5" />}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {q.type === 'text' && (
                          <textarea
                            rows={3}
                            placeholder={q.placeholder}
                            value={textAnswers[q.id] || ''}
                            onChange={(e) => {
                              setErrorMsg('');
                              setTextAnswers((prev) => ({ ...prev, [q.id]: e.target.value }));
                            }}
                            className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition resize-none"
                          />
                        )}
                      </div>
                    ))}

                    {/* Conditional In-Person POS / Self-Service Kiosk Section */}
                    <div className="pt-4 border-t border-stone-200 space-y-4">
                      <div>
                        <label className="block text-xs sm:text-sm font-brand font-extrabold text-[#412213] mb-2.5">
                          {posCopy.posToggle.question}
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setNeedsPos('yes');
                              setErrorMsg('');
                            }}
                            className={`text-left p-4 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                              needsPos === 'yes'
                                ? 'bg-amber-50 border-[#de8a27] ring-1 ring-[#de8a27]/40 shadow-sm'
                                : 'bg-stone-50/70 border-stone-200 hover:border-[#de8a27]/50 hover:bg-white'
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg shrink-0 ${
                                needsPos === 'yes'
                                  ? 'bg-[#de8a27] text-white'
                                  : 'bg-white border border-stone-200 text-[#412213]'
                              }`}
                            >
                              <MonitorSmartphone className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <span className="block font-brand font-black text-xs sm:text-sm text-[#412213]">
                                {posCopy.posToggle.yesLabel}
                              </span>
                              <span className="block text-[11px] text-stone-500 mt-0.5 leading-snug">
                                {posCopy.posToggle.yesSub}
                              </span>
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setNeedsPos('no');
                              setErrorMsg('');
                            }}
                            className={`text-left p-4 rounded-xl border transition flex items-start gap-3 cursor-pointer ${
                              needsPos === 'no'
                                ? 'bg-amber-50 border-[#de8a27] ring-1 ring-[#de8a27]/40 shadow-sm'
                                : 'bg-stone-50/70 border-stone-200 hover:border-[#de8a27]/50 hover:bg-white'
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg shrink-0 ${
                                needsPos === 'no'
                                  ? 'bg-[#de8a27] text-white'
                                  : 'bg-white border border-stone-200 text-[#412213]'
                              }`}
                            >
                              <XCircle className="w-5 h-5" />
                            </div>
                            <div className="min-w-0">
                              <span className="block font-brand font-black text-xs sm:text-sm text-[#412213]">
                                {posCopy.posToggle.noLabel}
                              </span>
                              <span className="block text-[11px] text-stone-500 mt-0.5 leading-snug">
                                {posCopy.posToggle.noSub}
                              </span>
                            </div>
                          </button>
                        </div>
                      </div>

                      {needsPos === 'yes' && (
                        <div className="p-4 sm:p-5 rounded-xl bg-[#faf5ec] border border-amber-200/80 space-y-4">
                          <div className="border-b border-amber-200/70 pb-2.5">
                            <h5 className="font-brand font-black text-xs sm:text-sm uppercase tracking-wider text-[#de8a27]">
                              {posCopy.posQuestions.sectionTitle}
                            </h5>
                            <p className="text-[11px] sm:text-xs text-stone-600 mt-0.5">
                              {posCopy.posQuestions.sectionSub}
                            </p>
                          </div>

                          {/* Already own POS? */}
                          <div>
                            <label className="block text-xs font-brand font-extrabold text-[#412213] mb-2">
                              {posCopy.posQuestions.ownPosLabel}
                            </label>
                            <div className="grid grid-cols-2 gap-2.5">
                              {(['yes', 'no'] as const).map((val) => {
                                const active = ownsPos === val;
                                return (
                                  <button
                                    key={val}
                                    type="button"
                                    onClick={() => setOwnsPos(val)}
                                    className={`py-2.5 px-4 rounded-xl border text-xs sm:text-sm font-brand font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                                      active
                                        ? 'bg-white border-[#de8a27] text-[#412213] ring-1 ring-[#de8a27]/40 shadow-xs'
                                        : 'bg-white/70 border-stone-200 text-stone-700 hover:border-[#de8a27]/50'
                                    }`}
                                  >
                                    {val === 'yes' ? (
                                      <CheckCircle2 className="w-4 h-4 text-[#de8a27]" />
                                    ) : (
                                      <XCircle className="w-4 h-4 text-stone-400" />
                                    )}
                                    <span>
                                      {val === 'yes' ? posCopy.posQuestions.yes : posCopy.posQuestions.no}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Terminals + Monthly Volume */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-xs font-brand font-extrabold text-[#412213] mb-2">
                                {posCopy.posQuestions.terminalsLabel}
                              </label>
                              <div className="grid grid-cols-2 gap-2">
                                {posCopy.posQuestions.terminalsOptions.map((opt) => {
                                  const active = terminalsCount === opt;
                                  return (
                                    <button
                                      key={opt}
                                      type="button"
                                      onClick={() => setTerminalsCount(opt)}
                                      className={`py-2 px-3 rounded-lg border text-xs font-brand font-bold transition cursor-pointer ${
                                        active
                                          ? 'bg-[#412213] border-[#412213] text-[#de8a27]'
                                          : 'bg-white border-stone-200 text-stone-700 hover:border-[#de8a27]/50'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-brand font-extrabold text-[#412213] mb-2">
                                {posCopy.posQuestions.volumeLabel}
                              </label>
                              <select
                                value={monthlyVolume}
                                onChange={(e) => setMonthlyVolume(e.target.value)}
                                className="w-full px-3 py-2.5 rounded-lg border border-stone-200 bg-white text-xs sm:text-sm text-stone-800 font-medium focus:border-[#de8a27] focus:outline-none"
                              >
                                <option value="">—</option>
                                {posCopy.posQuestions.volumeOptions.map((vol) => (
                                  <option key={vol} value={vol}>
                                    {vol}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Format of POS System */}
                          <div>
                            <label className="block text-xs font-brand font-extrabold text-[#412213] mb-2">
                              {posCopy.posQuestions.posTypeLabel}
                            </label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {posCopy.posQuestions.posTypeOptions.map((item) => {
                                const active = posType === item.label;
                                const IconComp =
                                  item.id === 'complete'
                                    ? MonitorSmartphone
                                    : item.id === 'tablet'
                                    ? Tablet
                                    : item.id === 'software'
                                    ? Laptop
                                    : HelpCircle;
                                return (
                                  <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setPosType(item.label)}
                                    className={`p-3 rounded-xl border text-left transition flex items-center gap-2.5 cursor-pointer ${
                                      active
                                        ? 'bg-white border-[#de8a27] text-[#412213] font-bold ring-1 ring-[#de8a27]/40 shadow-xs'
                                        : 'bg-white/70 border-stone-200 text-stone-700 hover:border-[#de8a27]/50'
                                    }`}
                                  >
                                    <IconComp className="w-4 h-4 text-[#de8a27] shrink-0" />
                                    <span className="text-xs leading-snug">{item.label}</span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* Card processing interest */}
                          <div>
                            <label className="block text-xs font-brand font-extrabold text-[#412213] mb-2">
                              {posCopy.posQuestions.cardProcessingLabel}
                            </label>
                            <div className="grid grid-cols-2 gap-2.5 mb-2">
                              {(['yes', 'no'] as const).map((val) => {
                                const active = cardProcessing === val;
                                return (
                                  <button
                                    key={val}
                                    type="button"
                                    onClick={() => setCardProcessing(val)}
                                    className={`py-2 px-3 rounded-xl border text-xs sm:text-sm font-brand font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                                      active
                                        ? 'bg-white border-[#de8a27] text-[#412213] ring-1 ring-[#de8a27]/40 shadow-xs'
                                        : 'bg-white/70 border-stone-200 text-stone-700 hover:border-[#de8a27]/50'
                                    }`}
                                  >
                                    {val === 'yes' && <CreditCard className="w-4 h-4 text-[#de8a27]" />}
                                    <span>
                                      {val === 'yes' ? posCopy.posQuestions.yes : posCopy.posQuestions.no}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                            <p className="text-[11px] text-stone-500 leading-relaxed">
                              {posCopy.posQuestions.cardProcessingHint}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* ETAPA 4: PRAZO, DEMONSTRAÇÃO & DETALHES FINAIS */}
                {step === 4 && (
                  <div className="space-y-5">
                    <div>
                      <h4 className="font-brand font-black text-base sm:text-lg text-[#412213]">
                        {posCopy.step4.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                        {posCopy.step4.subtitle}
                      </p>
                    </div>

                    {/* Timeline Question with visual cards */}
                    <div>
                      <label className="block text-xs sm:text-sm font-brand font-extrabold text-[#412213] mb-2.5">
                        {posCopy.step4.timelineLabel} <span className="text-[#de8a27]">*</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {posCopy.step4.timelineOptions.map((item) => {
                          const active = timeline === item.label;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                setTimeline(item.label);
                                if (errorMsg) setErrorMsg('');
                              }}
                              className={`p-4 rounded-xl border text-left transition flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 cursor-pointer ${
                                active
                                  ? 'bg-amber-50 border-[#de8a27] ring-1 ring-[#de8a27]/40 shadow-sm'
                                  : 'bg-stone-50/70 border-stone-200 hover:border-[#de8a27]/50 hover:bg-white'
                              }`}
                            >
                              <div
                                className={`p-2 rounded-lg shrink-0 ${
                                  active
                                    ? 'bg-[#de8a27] text-white'
                                    : 'bg-white border border-stone-200 text-[#de8a27]'
                                }`}
                              >
                                <Clock className="w-4 h-4" />
                              </div>
                              <span
                                className={`text-xs sm:text-sm font-brand ${
                                  active ? 'font-black text-[#412213]' : 'font-bold text-stone-800'
                                }`}
                              >
                                {item.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Free Demo Question */}
                    <div>
                      <label className="block text-xs sm:text-sm font-brand font-extrabold text-[#412213] mb-2.5">
                        {posCopy.step4.demoLabel} <span className="text-[#de8a27]">*</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {posCopy.step4.demoOptions.map((opt) => {
                          const active = demoInterest === opt;
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => {
                                setDemoInterest(opt);
                                if (errorMsg) setErrorMsg('');
                              }}
                              className={`px-4 py-3 rounded-xl border text-xs sm:text-sm font-brand transition flex items-center justify-between gap-2 cursor-pointer ${
                                active
                                  ? 'bg-amber-50 border-[#de8a27] text-[#412213] font-black shadow-xs'
                                  : 'bg-stone-50/70 border-stone-200 text-stone-700 font-bold hover:border-[#de8a27]/50 hover:bg-white'
                              }`}
                            >
                              <span>{opt}</span>
                              <span
                                className={`w-4 h-4 rounded-full border shrink-0 flex items-center justify-center ${
                                  active
                                    ? 'bg-[#de8a27] border-[#de8a27] text-white'
                                    : 'border-stone-300 bg-white'
                                }`}
                              >
                                {active && <Check className="w-2.5 h-2.5" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Optional Extra Notes */}
                    <div className="pt-3 border-t border-stone-100">
                      <label
                        htmlFor="diag-extra-notes"
                        className="block text-xs sm:text-sm font-brand font-bold text-[#412213] mb-1.5"
                      >
                        {copy.step3.extraLabel}
                      </label>
                      <textarea
                        id="diag-extra-notes"
                        rows={3}
                        placeholder={copy.step3.extraPlaceholder}
                        value={extraNotes}
                        onChange={(e) => setExtraNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl text-xs sm:text-sm text-stone-900 placeholder-stone-400 border border-stone-200 focus:border-[#de8a27] focus:bg-white focus:outline-none transition resize-none"
                      />
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Modal Navigation Footer */}
          {!submitted && (
            <div className="px-5 sm:px-7 py-4 bg-[#faf5ec] border-t border-stone-200/80 flex items-center justify-between gap-3 shrink-0">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-4 py-2.5 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-700 font-brand font-bold text-xs sm:text-sm uppercase tracking-wider transition flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>{copy.buttons.back}</span>
                </button>
              ) : (
                <div />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-xl bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition flex items-center gap-2 cursor-pointer"
                >
                  <span>{copy.buttons.next}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-[#de8a27] hover:bg-[#c9781b] text-white font-brand font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{copy.buttons.submitDiagnostic}</span>
                </button>
              )}
            </div>
          )}
        </form>
      </div>
  );

  if (mode === 'page') {
    return cardContent;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="diagnostic-modal-title"
    >
      {cardContent}
    </div>
  );
};
