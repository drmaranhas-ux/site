export type Language = 'pt' | 'en' | 'es' | 'fr';

export interface Translations {
  langName: string;
  nav: {
    home: string;
    about: string;
    aboutStory: string;
    aboutTeam: string;
    aboutLocations: string;
    aboutTour: string;
    services: string;
    testimonials: string;
    contact: string;
    bookCta: string;
    admin: string;
  };
  hero: {
    kicker: string;
    titleLine1: string;
    titleEmphasis: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
    badgeLabel: string;
    badgeValue: string;
  };
  services: {
    heading: string;
    headingAccent: string;
    subheading: string;
    learnMore: string;
    bookSpecialty: string;
    closeModal: string;
    items: {
      consultation: {
        title: string;
        short: string;
        description: string;
        highlights: string[];
      };
      knee: {
        title: string;
        short: string;
        description: string;
        highlights: string[];
      };
      fracture: {
        title: string;
        short: string;
        description: string;
        highlights: string[];
      };
      spine: {
        title: string;
        short: string;
        description: string;
        highlights: string[];
      };
    };
  };
  about: {
    kicker: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    metric1Value: string;
    metric1Label: string;
    metric2Value: string;
    metric2Label: string;
    metric3Value: string;
    metric3Label: string;
    teamTitle: string;
    teamSubtitle: string;
    doctorRole: string;
    doctorBio: string;
    driveCta: string;
    teamCard1Title: string;
    teamCard1Desc: string;
    teamCard2Title: string;
    teamCard2Desc: string;
    locationsTitle: string;
    cmrbTitle: string;
    cmrbDesc: string;
    cmrbAddress: string;
    cmrbHoursTitle: string;
    cmrbSiteCta: string;
    unimedTitle: string;
    unimedBadge: string;
    unimedDesc: string;
    unimedNote: string;
  };
  tour: {
    kicker: string;
    title: string;
    subtitle: string;
    dragHint: string;
    autoRotateOn: string;
    autoRotateOff: string;
    resetView: string;
    externalPhotos: string;
    stations: {
      reception: { label: string; desc: string };
      office: { label: string; desc: string };
      assessment: { label: string; desc: string };
      spine: { label: string; desc: string };
    };
  };
  booking: {
    kicker: string;
    title: string;
    subtitle: string;
    scheduleCardTitle: string;
    mon: string;
    tueThu: string;
    wedFri: string;
    weekendNote: string;
    cmrbAvailabilityNote: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    serviceLabel: string;
    dateLabel: string;
    timeLabel: string;
    selectDateFirst: string;
    noSlotsDay: string;
    insuranceLabel: string;
    insurancePlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successMsg: string;
    codeLabel: string;
    whatsappConfirm: string;
    newBooking: string;
    errorInvalid: string;
    errorSave: string;
  };
  testimonials: {
    kicker: string;
    title: string;
    subtitle: string;
    leaveReviewBtn: string;
    formTitle: string;
    authorLabel: string;
    treatmentLabel: string;
    ratingLabel: string;
    commentLabel: string;
    submitReview: string;
    reviewSuccess: string;
    emptyState: string;
    verifiedPatient: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    whatsappBtn: string;
    cmrbLink: string;
    unimedLabel: string;
    unimedValue: string;
  };
  footer: {
    rights: string;
    crm: string;
    disclaimer: string;
    adminPortal: string;
  };
  chat: {
    title: string;
    subtitle: string;
    placeholder: string;
    send: string;
    welcome: string;
    quick1: string;
    quick2: string;
    quick3: string;
    quick4: string;
    voiceAsk: string;
    readReply: string;
    disclaimer: string;
    whatsappTooltip: string;
  };
  a11y: {
    buttonLabel: string;
    panelTitle: string;
    themeLabel: string;
    themeAuto: string;
    themeLight: string;
    themeDark: string;
    contrastLabel: string;
    contrastNormal: string;
    contrastHigh: string;
    contrastSoft: string;
    fontSizeLabel: string;
    spacingLabel: string;
    spacingNormal: string;
    spacingWide: string;
    screenReader: string;
    readPageBtn: string;
    stopReadingBtn: string;
    librasBtn: string;
    librasTitle: string;
    librasDesc: string;
    librasNote: string;
    voiceNavBtn: string;
    voiceListening: string;
    voiceUnsupported: string;
    voiceCommandsHint: string;
    gestureLabel: string;
    gestureHint: string;
    scrollTop: string;
    updateAvailable: string;
    updateBtn: string;
  };
  admin: {
    title: string;
    loginSubtitle: string;
    signInBtn: string;
    signOutBtn: string;
    notAuthorized: string;
    tabAppointments: string;
    tabTestimonials: string;
    tabUpdates: string;
    emptyAppointments: string;
    emptyTestimonials: string;
    seedTestimonialsBtn: string;
    approve: string;
    hide: string;
    remove: string;
    statusPending: string;
    statusConfirmed: string;
    statusCompleted: string;
    statusCancelled: string;
    publishUpdateTitle: string;
    publishVersionLabel: string;
    publishMessageLabel: string;
    publishBtn: string;
    publishSuccess: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  pt: {
    langName: 'Português',
    nav: {
      home: 'INÍCIO',
      about: 'SOBRE',
      aboutStory: 'Quem Sou?',
      aboutTeam: '+40 Anos de Experiência',
      aboutLocations: 'Onde Atuo',
      aboutTour: 'Tour em Vídeo',
      services: 'SERVIÇOS',
      testimonials: 'DEPOIMENTOS',
      contact: 'CONTATO',
      bookCta: 'Agendar Consulta',
      admin: 'Painel Admin',
    },
    hero: {
      kicker: 'Ortopedia e Traumatologia · CRM-MG 16833',
      titleLine1: 'Cuidado ortopédico',
      titleEmphasis: 'preciso, humano e seguro',
      subtitle:
        'Atendimento especializado com o Dr. José Roberto Maranhas Júnior no Centro Médico Rio Branco, em Juiz de Fora. Diagnóstico criterioso, foco na preservação articular e recuperação da sua mobilidade.',
      primaryCta: 'Agendar Consulta Online',
      secondaryCta: 'Assistir Tour em Vídeo',
      pillar1Title: 'Diagnóstico Preciso',
      pillar1Desc: 'Avaliação clínica minuciosa integrada a exames de imagem.',
      pillar2Title: 'Tratamento Personalizado',
      pillar2Desc: 'Condutas conservadoras e cirúrgicas com foco no paciente.',
      pillar3Title: 'Apoio Hospitalar Completo',
      pillar3Desc: 'Consultas no CMRB e plantão no Hospital Unimed.',
      badgeLabel: 'Registro Profissional',
      badgeValue: 'CRM-MG 16833',
    },
    services: {
      heading: 'Tudo o que você precisa para uma',
      headingAccent: 'saúde ortopédica melhor',
      subheading:
        'Da avaliação preventiva ao acompanhamento de lesões complexas, com tecnologia diagnóstica e atenção individualizada em cada etapa.',
      learnMore: 'Ver detalhes',
      bookSpecialty: 'Agendar esta especialidade',
      closeModal: 'Fechar',
      items: {
        consultation: {
          title: 'Consulta Ortopédica',
          short: 'Avaliação completa, escuta atenta e plano de cuidado individualizado.',
          description:
            'Consulta detalhada para investigação de dores articulares, musculares, alterações posturais e acompanhamento preventivo, com análise integrada de exames de imagem.',
          highlights: [
            'Exame físico ortopédico completo',
            'Revisão de radiografias, ressonâncias e tomografias',
            'Plano terapêutico claro e compartilhado com o paciente',
          ],
        },
        knee: {
          title: 'Joelho e Articulações',
          short: 'Alívio da dor, preservação articular e recuperação da mobilidade.',
          description:
            'Cuidado especializado para lesões de menisco, ligamentos, cartilagem, condromalácia e osteoartrose, priorizando o retorno seguro às atividades diárias e esportivas.',
          highlights: [
            'Avaliação de lesões ligamentares e meniscais',
            'Tratamento conservador e infiltração guiada quando indicado',
            'Orientação cirúrgica e acompanhamento pós-operatório',
          ],
        },
        fracture: {
          title: 'Trauma e Fraturas',
          short: 'Conduta segura para fraturas, entorses e lesões agudas.',
          description:
            'Atendimento traumatológico ágil e criterioso para fraturas, luxações, rupturas tendíneas e entorses, desde o primeiro diagnóstico até a consolidação e reabilitação.',
          highlights: [
            'Acompanhamento de fraturas e imobilizações ortopédicas',
            'Reabilitação funcional integrada à fisioterapia',
            'Cobertura de urgência via plantão no Hospital Unimed',
          ],
        },
        spine: {
          title: 'Coluna e Postura',
          short: 'Abordagem cuidadosa para dores lombares, cervicais e postura.',
          description:
            'Investigação das causas de dores na coluna vertebral, ciatalgia, hérnias discais e sobrecargas posturais, promovendo equilíbrio biomecânico e qualidade de vida.',
          highlights: [
            'Diagnóstico diferencial de lombalgia e cervicalgia',
            'Orientação ergonômica e reeducação postural',
            'Encaminhamento integrado para fisioterapia e pilates clínico',
          ],
        },
      },
    },
    about: {
      kicker: 'Sobre o Consultório',
      storyTitle: 'História da Clínica & Tradição em Juiz de Fora',
      storyP1:
        'Com atendimento consolidado no Centro Médico Rio Branco (CMRB) — instituição de referência na Av. Barão do Rio Branco desde 1992 — o consultório une experiência médica sólida, estrutura moderna e um ambiente pensado para acolher cada paciente com serenidade.',
      storyP2:
        'Do diagnóstico por imagem no próprio local à integração com Hospital-Dia e fisioterapia especializada, cada etapa é conduzida com clareza ética e foco no retorno seguro à sua rotina.',
      metric1Value: '1992',
      metric1Label: 'Tradição CMRB',
      metric2Value: '30+',
      metric2Label: 'Especialidades integradas',
      metric3Value: '2 Locais',
      metric3Label: 'CMRB & Hospital Unimed',
      teamTitle: 'Equipe Médica & Corpo Técnico',
      teamSubtitle:
        'Atuação colaborativa liderada pelo Dr. José Roberto Maranhas Júnior junto a especialistas em imagem, anestesiologia e reabilitação.',
      doctorRole: 'Ortopedista e Traumatologista · CRM-MG 16833',
      doctorBio:
        'Médico dedicado à ortopedia clínica e traumatológica, reconhecido pelo atendimento atencioso, escuta clara e condução criteriosa em consultas eletivas no Centro Médico Rio Branco e atendimentos de plantão no Hospital Unimed Juiz de Fora.',
      driveCta: 'Abrir galeria e materiais da equipe',
      teamCard1Title: 'Diagnóstico Integrado',
      teamCard1Desc:
        'Apoio ágil com radiologia digital, exames complementares e discussão multidisciplinar dentro do CMRB.',
      teamCard2Title: 'Reabilitação & Fisioterapia',
      teamCard2Desc:
        'Alinhamento direto com fisioterapeutas e programas de recuperação funcional personalizados.',
      locationsTitle: 'Onde Atua',
      cmrbTitle: 'Centro Médico Rio Branco (Consultório)',
      cmrbDesc:
        'Consultas agendadas, avaliações de retorno, acompanhamento pós-tratamento e acesso ao Pronto Atendimento Ortopédico e Hospital-Dia.',
      cmrbAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG · CEP 36035-000',
      cmrbHoursTitle: 'Horários de consulta',
      cmrbSiteCta: 'Visitar site oficial do CMRB',
      unimedTitle: 'Hospital Unimed Juiz de Fora',
      unimedBadge: 'Atuação em Plantão',
      unimedDesc:
        'O Dr. José Roberto Maranhas Júnior integra a escala de plantão ortopédico e traumatológico no Hospital Unimed Juiz de Fora.',
      unimedNote:
        'Para urgências, traumas agudos ou quedas fora dos horários de consultório, procure o atendimento de pronto-socorro.',
    },
    tour: {
      kicker: 'Apresentação em Vídeo',
      title: 'Tour em Vídeo pela Clínica',
      subtitle:
        'Assista ao vídeo de apresentação e conheça os ambientes e a estrutura do consultório antes da sua consulta.',
      dragHint: 'Arraste para girar 360º',
      autoRotateOn: 'Pausar rotação',
      autoRotateOff: 'Rotação suave',
      resetView: 'Centralizar',
      externalPhotos: 'Ver galeria oficial no cmrbjf.com.br',
      stations: {
        reception: {
          label: 'Recepção & Lounge',
          desc: 'Ambiente amplo, iluminado e acolhedor no Centro Médico Rio Branco.',
        },
        office: {
          label: 'Consultório Médico',
          desc: 'Espaço reservado com recursos digitais para análise clara de exames.',
        },
        assessment: {
          label: 'Avaliação Articular',
          desc: 'Exame clínico cuidadoso para diagnóstico de joelho e articulações.',
        },
        spine: {
          label: 'Diagnóstico de Coluna',
          desc: 'Monitor de alta definição para visualização detalhada da coluna vertebral.',
        },
      },
    },
    booking: {
      kicker: 'Agendamento Online',
      title: 'Agende sua consulta no Centro Médico Rio Branco',
      subtitle:
        'Escolha o melhor dia e horário dentro da agenda oficial do consultório. Seu pedido é registrado imediatamente no sistema e confirmado pela nossa equipe.',
      scheduleCardTitle: 'Agenda Oficial · CMRB',
      mon: 'Segunda-feira: 16h às 18h',
      tueThu: 'Terça e Quinta: 8h30 às 12h',
      wedFri: 'Quarta e Sexta: 10h às 12h',
      weekendNote:
        'Sábados, domingos e feriados: sem atendimento de consultório. Em caso de urgência, procure o plantão no Hospital Unimed.',
      cmrbAvailabilityNote:
        'Aguarde a confirmação: o Centro Médico Rio Branco (CMRB) receberá sua solicitação de agendamento para verificação da possibilidade de vagas remanescentes.',
      formTitle: 'Solicitar Horário',
      nameLabel: 'Nome completo',
      namePlaceholder: 'Ex.: Maria Aparecida Silva',
      phoneLabel: 'Telefone / WhatsApp',
      phonePlaceholder: '(32) 99999-9999',
      emailLabel: 'E-mail',
      emailPlaceholder: 'paciente@email.com',
      serviceLabel: 'Especialidade / Motivo',
      dateLabel: 'Data desejada',
      timeLabel: 'Horário disponível',
      selectDateFirst: 'Selecione uma data útil para visualizar os horários.',
      noSlotsDay: 'Não há consultas neste dia. Escolha de segunda a sexta-feira.',
      insuranceLabel: 'Convênio ou Particular (opcional)',
      insurancePlaceholder: 'Ex.: Unimed, Particular, Bradesco Saúde...',
      notesLabel: 'Breve relato (opcional)',
      notesPlaceholder: 'Descreva brevemente o motivo da consulta ou região da dor.',
      submitBtn: 'Confirmar Solicitação',
      submitting: 'Registrando agendamento...',
      successTitle: 'Solicitação registrada com sucesso',
      successMsg:
        'Sua solicitação foi enviada ao consultório do Dr. José Roberto Maranhas Júnior. Nossa equipe confirmará o atendimento em breve.',
      codeLabel: 'Código de referência',
      whatsappConfirm: 'Enviar confirmação pelo WhatsApp',
      newBooking: 'Fazer novo agendamento',
      errorInvalid: 'Verifique os campos obrigatórios (nome, telefone, e-mail, data e horário).',
      errorSave: 'Não foi possível salvar agora. Tente novamente ou agende pelo WhatsApp (32) 3228-9999.',
    },
    testimonials: {
      kicker: 'Prova Social',
      title: 'Depoimentos de Pacientes',
      subtitle:
        'Relatos reais de quem confia na experiência, clareza e cuidado do Dr. José Roberto Maranhas Júnior.',
      leaveReviewBtn: 'Enviar depoimento',
      formTitle: 'Compartilhe sua experiência',
      authorLabel: 'Seu nome',
      treatmentLabel: 'Tipo de atendimento',
      ratingLabel: 'Avaliação',
      commentLabel: 'Seu depoimento',
      submitReview: 'Enviar para moderação',
      reviewSuccess: 'Obrigado! Seu depoimento foi enviado e será exibido após aprovação da clínica.',
      emptyState: 'Seja o primeiro a compartilhar sua experiência conosco.',
      verifiedPatient: 'Paciente atendido',
    },
    contact: {
      kicker: 'Contato & Localização',
      title: 'Estamos prontos para atender você',
      subtitle:
        'Entre em contato com o consultório no Centro Médico Rio Branco ou fale diretamente pelo WhatsApp.',
      addressLabel: 'Endereço',
      phoneLabel: 'Telefone & WhatsApp',
      emailLabel: 'E-mail',
      hoursLabel: 'Horários no CMRB',
      whatsappBtn: 'Falar pelo WhatsApp',
      cmrbLink: 'Site oficial CMRB',
      unimedLabel: 'Urgências / Plantão',
      unimedValue: 'Hospital Unimed Juiz de Fora',
    },
    footer: {
      rights: 'Todos os direitos reservados.',
      crm: 'Dr. José Roberto Maranhas Júnior · Ortopedia e Traumatologia · CRM-MG 16833',
      disclaimer:
        'As informações deste site possuem caráter educativo e não substituem a consulta médica presencial.',
      adminPortal: 'Área Administrativa',
    },
    chat: {
      title: 'Assistente Virtual',
      subtitle: 'Consultório Dr. Maranhas Jr.',
      placeholder: 'Escreva sua dúvida sobre horários, serviços...',
      send: 'Enviar',
      welcome:
        'Olá! Sou a assistente virtual do consultório do Dr. José Roberto Maranhas Júnior (CRM-MG 16833). Posso ajudar com horários no Centro Médico Rio Branco, informações sobre especialidades, plantão no Hospital Unimed ou como agendar sua consulta.',
      quick1: 'Horários de consulta',
      quick2: 'Como agendar online?',
      quick3: 'Plantão Hospital Unimed',
      quick4: 'Endereço CMRB',
      voiceAsk: 'Perguntar por voz',
      readReply: 'Ouvir resposta',
      disclaimer: 'Assistente informativo — não substitui avaliação médica.',
      whatsappTooltip: 'Agendar via WhatsApp',
    },
    a11y: {
      buttonLabel: 'Acessibilidade',
      panelTitle: 'Central de Acessibilidade',
      themeLabel: 'Tema de exibição',
      themeAuto: 'Automático',
      themeLight: 'Claro',
      themeDark: 'Escuro',
      contrastLabel: 'Contraste',
      contrastNormal: 'Normal',
      contrastHigh: 'Alto',
      contrastSoft: 'Suave',
      fontSizeLabel: 'Tamanho do texto',
      spacingLabel: 'Espaçamento de leitura',
      spacingNormal: 'Padrão',
      spacingWide: 'Ampliado',
      screenReader: 'Leitor de tela',
      readPageBtn: 'Ouvir resumo da página',
      stopReadingBtn: 'Parar leitura',
      librasBtn: 'Central LIBRAS',
      librasTitle: 'Acessibilidade em LIBRAS',
      librasDesc:
        'Utilize o tradutor oficial em Língua Brasileira de Sinais (VLibras) ou consulte nosso guia rápido de comunicação para pacientes surdos.',
      librasNote:
        'Nosso consultório também aceita agendamento escrito pelo WhatsApp (32) 3228-9999 para total autonomia do paciente.',
      voiceNavBtn: 'Navegação por voz',
      voiceListening: 'Ouvindo comando...',
      voiceUnsupported: 'Reconhecimento de voz não suportado neste navegador.',
      voiceCommandsHint: 'Exemplos: "início", "sobre", "serviços", "tour", "agendar", "depoimentos", "contato", "topo", "escuro", "claro", "chat".',
      gestureLabel: 'Navegação por gestos',
      gestureHint: 'Deslize para a esquerda ou direita em telas sensíveis ao toque para navegar entre seções, ou arraste no Tour 360º.',
      scrollTop: 'Voltar ao topo',
      updateAvailable: 'Nova atualização disponível',
      updateBtn: 'Atualizar agora',
    },
    admin: {
      title: 'Painel Administrativo',
      loginSubtitle:
        'Acesso restrito ao Dr. José Roberto Maranhas Júnior (drmaranhas@gmail.com) para gerenciar agendamentos, depoimentos e atualizações do site.',
      signInBtn: 'Entrar com Google',
      signOutBtn: 'Sair',
      notAuthorized:
        'Esta conta Google não possui permissão de administrador. Entre com drmaranhas@gmail.com.',
      tabAppointments: 'Agendamentos',
      tabTestimonials: 'Depoimentos',
      tabUpdates: 'Atualizações',
      emptyAppointments: 'Nenhum agendamento recebido ainda.',
      emptyTestimonials: 'Nenhum depoimento cadastrado no banco ainda.',
      seedTestimonialsBtn: 'Publicar depoimentos iniciais',
      approve: 'Aprovar',
      hide: 'Ocultar',
      remove: 'Excluir',
      statusPending: 'Pendente',
      statusConfirmed: 'Confirmado',
      statusCompleted: 'Concluído',
      statusCancelled: 'Cancelado',
      publishUpdateTitle: 'Publicar nova versão de conteúdo',
      publishVersionLabel: 'Versão / Tag',
      publishMessageLabel: 'Resumo da novidade para os pacientes',
      publishBtn: 'Publicar atualização',
      publishSuccess: 'Atualização publicada! Visitantes verão a seta de atualização.',
    },
  },
  en: {
    langName: 'English',
    nav: {
      home: 'HOME',
      about: 'ABOUT',
      aboutStory: 'Who Am I?',
      aboutTeam: '+40 Years of Experience',
      aboutLocations: 'Where I Practice',
      aboutTour: 'Video Tour',
      services: 'SERVICES',
      testimonials: 'TESTIMONIALS',
      contact: 'CONTACT',
      bookCta: 'Book Appointment',
      admin: 'Admin Panel',
    },
    hero: {
      kicker: 'Orthopedics & Traumatology · CRM-MG 16833',
      titleLine1: 'Orthopedic care that is',
      titleEmphasis: 'precise, human & safe',
      subtitle:
        'Specialized care by Dr. José Roberto Maranhas Júnior at Centro Médico Rio Branco in Juiz de Fora, Brazil. Careful diagnosis, joint preservation, and safe mobility recovery.',
      primaryCta: 'Book Online Now',
      secondaryCta: 'Watch Clinic Video Tour',
      pillar1Title: 'Accurate Diagnosis',
      pillar1Desc: 'Thorough clinical assessment integrated with digital imaging.',
      pillar2Title: 'Personalized Care',
      pillar2Desc: 'Conservative and surgical options centered on the patient.',
      pillar3Title: 'Full Hospital Support',
      pillar3Desc: 'Consultations at CMRB and on-call shifts at Hospital Unimed.',
      badgeLabel: 'Medical License',
      badgeValue: 'CRM-MG 16833',
    },
    services: {
      heading: 'Everything you need for',
      headingAccent: 'better orthopedic health',
      subheading:
        'From preventive evaluations to complex trauma follow-up, backed by diagnostic imaging and individualized care.',
      learnMore: 'View details',
      bookSpecialty: 'Book this specialty',
      closeModal: 'Close',
      items: {
        consultation: {
          title: 'Orthopedic Consultation',
          short: 'Comprehensive evaluation, attentive listening, and a clear care plan.',
          description:
            'Detailed assessment for joint pain, muscle complaints, posture issues, and preventive monitoring with integrated review of imaging exams.',
          highlights: [
            'Complete orthopedic physical exam',
            'Review of X-rays, MRIs, and CT scans',
            'Clear treatment plan shared with the patient',
          ],
        },
        knee: {
          title: 'Knee & Joint Care',
          short: 'Pain relief, joint preservation, and long-term mobility.',
          description:
            'Focused treatment for meniscus, ligament, cartilage, and osteoarthritis conditions, helping you return safely to daily and athletic routines.',
          highlights: [
            'Assessment of ligament and meniscus injuries',
            'Conservative care and targeted joint procedures',
            'Surgical guidance and post-op follow-up',
          ],
        },
        fracture: {
          title: 'Trauma & Fractures',
          short: 'Safe management of fractures, sprains, and acute injuries.',
          description:
            'Responsive traumatology care for fractures, dislocations, tendon injuries, and sprains from initial diagnosis through full rehabilitation.',
          highlights: [
            'Fracture follow-up and orthopedic immobilization',
            'Functional recovery aligned with physical therapy',
            'Urgent care coverage via Hospital Unimed on-call shifts',
          ],
        },
        spine: {
          title: 'Spine & Posture',
          short: 'Thoughtful care for lower back, neck pain, and posture.',
          description:
            'Investigation of spinal pain, sciatica, disc herniation, and postural overload to restore biomechanical balance and comfort.',
          highlights: [
            'Differential diagnosis for lumbar and cervical pain',
            'Ergonomic and postural re-education',
            'Coordinated physical therapy referral',
          ],
        },
      },
    },
    about: {
      kicker: 'About the Practice',
      storyTitle: 'Clinic History & Tradition in Juiz de Fora',
      storyP1:
        'Based at Centro Médico Rio Branco (CMRB) — a respected medical center on Av. Barão do Rio Branco since 1992 — the practice combines decades of clinical experience with a calm, modern setting.',
      storyP2:
        'With on-site imaging diagnostics, Day-Hospital infrastructure, and physical therapy integration, every step is guided with clarity and ethics.',
      metric1Value: '1992',
      metric1Label: 'CMRB Tradition',
      metric2Value: '30+',
      metric2Label: 'Integrated Specialties',
      metric3Value: '2 Sites',
      metric3Label: 'CMRB & Hospital Unimed',
      teamTitle: 'Medical Team & Care Network',
      teamSubtitle:
        'Collaborative orthopedic care led by Dr. José Roberto Maranhas Júnior alongside imaging, anesthesia, and rehabilitation specialists.',
      doctorRole: 'Orthopedic Surgeon & Traumatologist · CRM-MG 16833',
      doctorBio:
        'Dedicated to clinical orthopedics and traumatology, valued for attentive listening, clear explanations, and careful judgment at CMRB and Hospital Unimed Juiz de Fora.',
      driveCta: 'Open team gallery & materials',
      teamCard1Title: 'Integrated Diagnostics',
      teamCard1Desc:
        'Seamless access to digital radiology and complementary exams directly at CMRB.',
      teamCard2Title: 'Rehabilitation & Physio',
      teamCard2Desc:
        'Close collaboration with physical therapists for safe, personalized recovery.',
      locationsTitle: 'Where He Practices',
      cmrbTitle: 'Centro Médico Rio Branco (Clinic)',
      cmrbDesc:
        'Scheduled appointments, follow-ups, post-treatment monitoring, and access to orthopedic urgent care and Day-Hospital.',
      cmrbAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG · ZIP 36035-000',
      cmrbHoursTitle: 'Consultation hours',
      cmrbSiteCta: 'Visit official CMRB website',
      unimedTitle: 'Hospital Unimed Juiz de Fora',
      unimedBadge: 'On-Call Shifts',
      unimedDesc:
        'Dr. José Roberto Maranhas Júnior serves on the orthopedic and trauma on-call team at Hospital Unimed Juiz de Fora.',
      unimedNote:
        'For acute trauma or emergencies outside office hours, please proceed to the emergency department.',
    },
    tour: {
      kicker: 'Clinic Video Presentation',
      title: 'Clinic Video Tour',
      subtitle:
        'Watch the presentation video to explore our welcoming spaces and structure before your visit.',
      dragHint: 'Drag to rotate 360°',
      autoRotateOn: 'Pause rotation',
      autoRotateOff: 'Auto rotate',
      resetView: 'Center view',
      externalPhotos: 'View official gallery at cmrbjf.com.br',
      stations: {
        reception: {
          label: 'Reception & Lounge',
          desc: 'Spacious, sunlit, welcoming lobby at Centro Médico Rio Branco.',
        },
        office: {
          label: 'Consultation Suite',
          desc: 'Private room equipped with digital screens for clear exam review.',
        },
        assessment: {
          label: 'Joint Assessment',
          desc: 'Gentle clinical exam space for knee and joint evaluation.',
        },
        spine: {
          label: 'Spine Diagnostics',
          desc: 'High-definition medical display for detailed spinal analysis.',
        },
      },
    },
    booking: {
      kicker: 'Online Scheduling',
      title: 'Book your appointment at Centro Médico Rio Branco',
      subtitle:
        'Choose your preferred date and time from the official clinic schedule. Your request is logged immediately and confirmed by our staff.',
      scheduleCardTitle: 'Official Schedule · CMRB',
      mon: 'Monday: 16:00 – 18:00',
      tueThu: 'Tuesday & Thursday: 08:30 – 12:00',
      wedFri: 'Wednesday & Friday: 10:00 – 12:00',
      weekendNote:
        'Weekends & holidays: closed for scheduled clinic visits. For emergencies, visit Hospital Unimed ER.',
      cmrbAvailabilityNote:
        'Please wait for confirmation: Centro Médico Rio Branco (CMRB) will receive your booking request to check for remaining slot availability.',
      formTitle: 'Request Time Slot',
      nameLabel: 'Full name',
      namePlaceholder: 'e.g. John Silva',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+55 (32) 99999-9999',
      emailLabel: 'Email address',
      emailPlaceholder: 'patient@email.com',
      serviceLabel: 'Specialty / Reason',
      dateLabel: 'Preferred date',
      timeLabel: 'Available time slot',
      selectDateFirst: 'Select a weekday to view available times.',
      noSlotsDay: 'No clinic hours on this day. Please choose Monday–Friday.',
      insuranceLabel: 'Insurance or Private (optional)',
      insurancePlaceholder: 'e.g. Unimed, Private, Bradesco Saúde...',
      notesLabel: 'Brief notes (optional)',
      notesPlaceholder: 'Share a short description of your symptoms or inquiry.',
      submitBtn: 'Submit Request',
      submitting: 'Saving appointment...',
      successTitle: 'Request received successfully',
      successMsg:
        'Your booking request has been saved for Dr. José Roberto Maranhas Júnior. Our team will confirm shortly.',
      codeLabel: 'Reference code',
      whatsappConfirm: 'Confirm via WhatsApp',
      newBooking: 'Book another visit',
      errorInvalid: 'Please complete all required fields (name, phone, email, date, time).',
      errorSave: 'Could not save right now. Please try again or reach us on WhatsApp (32) 3228-9999.',
    },
    testimonials: {
      kicker: 'Social Proof',
      title: 'Patient Testimonials',
      subtitle:
        'Real feedback from patients who trust Dr. José Roberto Maranhas Júnior for clarity and attentive care.',
      leaveReviewBtn: 'Share testimonial',
      formTitle: 'Tell us about your visit',
      authorLabel: 'Your name',
      treatmentLabel: 'Type of care',
      ratingLabel: 'Rating',
      commentLabel: 'Your testimonial',
      submitReview: 'Submit for review',
      reviewSuccess: 'Thank you! Your testimonial was submitted and awaits clinic approval.',
      emptyState: 'Be the first to share your experience.',
      verifiedPatient: 'Verified patient',
    },
    contact: {
      kicker: 'Contact & Location',
      title: 'We are ready to assist you',
      subtitle:
        'Reach our practice at Centro Médico Rio Branco or message us directly on WhatsApp.',
      addressLabel: 'Address',
      phoneLabel: 'Phone & WhatsApp',
      emailLabel: 'Email',
      hoursLabel: 'CMRB Hours',
      whatsappBtn: 'Chat on WhatsApp',
      cmrbLink: 'Official CMRB website',
      unimedLabel: 'Emergencies / On-Call',
      unimedValue: 'Hospital Unimed Juiz de Fora',
    },
    footer: {
      rights: 'All rights reserved.',
      crm: 'Dr. José Roberto Maranhas Júnior · Orthopedics & Traumatology · CRM-MG 16833',
      disclaimer:
        'Website content is educational and does not replace an in-person medical evaluation.',
      adminPortal: 'Admin Area',
    },
    chat: {
      title: 'Virtual Assistant',
      subtitle: 'Dr. Maranhas Jr. Clinic',
      placeholder: 'Ask about hours, specialties, location...',
      send: 'Send',
      welcome:
        'Hello! I am the virtual assistant for Dr. José Roberto Maranhas Júnior (CRM-MG 16833). Ask me about consultation hours, specialties, Hospital Unimed shifts, or how to book online.',
      quick1: 'Clinic hours',
      quick2: 'How to book online?',
      quick3: 'Hospital Unimed ER',
      quick4: 'CMRB Address',
      voiceAsk: 'Ask by voice',
      readReply: 'Read aloud',
      disclaimer: 'Informational assistant — does not replace medical advice.',
      whatsappTooltip: 'Book via WhatsApp',
    },
    a11y: {
      buttonLabel: 'Accessibility',
      panelTitle: 'Accessibility Center',
      themeLabel: 'Display theme',
      themeAuto: 'Auto',
      themeLight: 'Light',
      themeDark: 'Dark',
      contrastLabel: 'Contrast',
      contrastNormal: 'Normal',
      contrastHigh: 'High',
      contrastSoft: 'Soft',
      fontSizeLabel: 'Text size',
      spacingLabel: 'Reading spacing',
      spacingNormal: 'Standard',
      spacingWide: 'Wide',
      screenReader: 'Screen reader',
      readPageBtn: 'Read page summary',
      stopReadingBtn: 'Stop reading',
      librasBtn: 'LIBRAS Guide',
      librasTitle: 'LIBRAS Sign Language Support',
      librasDesc:
        'Access Brazilian Sign Language (VLibras) or view our quick visual communication guide for deaf patients.',
      librasNote:
        'Patients may also schedule in writing via WhatsApp +55 (32) 3228-9999.',
      voiceNavBtn: 'Voice navigation',
      voiceListening: 'Listening...',
      voiceUnsupported: 'Speech recognition is not supported in this browser.',
      voiceCommandsHint: 'Say: "home", "about", "services", "tour", "book", "testimonials", "contact", "top", "dark", "light", "chat".',
      gestureLabel: 'Gesture navigation',
      gestureHint: 'Swipe left or right on touch devices to jump between sections, or drag inside the 360° Tour.',
      scrollTop: 'Back to top',
      updateAvailable: 'New update available',
      updateBtn: 'Update now',
    },
    admin: {
      title: 'Admin Panel',
      loginSubtitle:
        'Restricted to Dr. José Roberto Maranhas Júnior (drmaranhas@gmail.com) to manage bookings, testimonials, and site updates.',
      signInBtn: 'Sign in with Google',
      signOutBtn: 'Sign out',
      notAuthorized:
        'This Google account does not have administrator permissions. Sign in with drmaranhas@gmail.com.',
      tabAppointments: 'Appointments',
      tabTestimonials: 'Testimonials',
      tabUpdates: 'Updates',
      emptyAppointments: 'No appointments submitted yet.',
      emptyTestimonials: 'No testimonials stored yet.',
      seedTestimonialsBtn: 'Publish initial testimonials',
      approve: 'Approve',
      hide: 'Hide',
      remove: 'Delete',
      statusPending: 'Pending',
      statusConfirmed: 'Confirmed',
      statusCompleted: 'Completed',
      statusCancelled: 'Cancelled',
      publishUpdateTitle: 'Publish new content update',
      publishVersionLabel: 'Version / Tag',
      publishMessageLabel: 'Short update message for visitors',
      publishBtn: 'Publish update',
      publishSuccess: 'Update published! Visitors will see the refresh arrow.',
    },
  },
  es: {
    langName: 'Español',
    nav: {
      home: 'INICIO',
      about: 'SOBRE',
      aboutStory: '¿Quién Soy?',
      aboutTeam: '+40 Años de Experiencia',
      aboutLocations: 'Dónde Atiendo',
      aboutTour: 'Tour en Video',
      services: 'SERVICIOS',
      testimonials: 'TESTIMONIOS',
      contact: 'CONTACTO',
      bookCta: 'Agendar Consulta',
      admin: 'Panel Admin',
    },
    hero: {
      kicker: 'Ortopedia y Traumatología · CRM-MG 16833',
      titleLine1: 'Cuidado ortopédico',
      titleEmphasis: 'preciso, humano y seguro',
      subtitle:
        'Atención especializada con el Dr. José Roberto Maranhas Júnior en el Centro Médico Rio Branco, Juiz de Fora. Diagnóstico preciso, preservación articular y recuperación de la movilidad.',
      primaryCta: 'Agendar Consulta Online',
      secondaryCta: 'Ver Tour en Video',
      pillar1Title: 'Diagnóstico Preciso',
      pillar1Desc: 'Evaluación clínica minuciosa integrada con imágenes.',
      pillar2Title: 'Tratamiento Personalizado',
      pillar2Desc: 'Opciones conservadoras y quirúrgicas enfocadas en el paciente.',
      pillar3Title: 'Soporte Hospitalario',
      pillar3Desc: 'Consultas en CMRB y guardias en el Hospital Unimed.',
      badgeLabel: 'Registro Médico',
      badgeValue: 'CRM-MG 16833',
    },
    services: {
      heading: 'Todo lo que necesita para una',
      headingAccent: 'mejor salud ortopédica',
      subheading:
        'Desde la evaluación preventiva hasta el seguimiento de lesiones complejas con atención individualizada.',
      learnMore: 'Ver detalles',
      bookSpecialty: 'Agendar esta especialidad',
      closeModal: 'Cerrar',
      items: {
        consultation: {
          title: 'Consulta Ortopédica',
          short: 'Evaluación completa, escucha atenta y plan personalizado.',
          description:
            'Consulta detallada para dolores articulares, musculares y postura, con revisión integrada de estudios por imagen.',
          highlights: [
            'Examen físico ortopédico completo',
            'Revisión de radiografías, resonancias y tomografías',
            'Plan terapéutico claro y compartido',
          ],
        },
        knee: {
          title: 'Rodilla y Articulaciones',
          short: 'Alivio del dolor, preservación articular y movilidad.',
          description:
            'Atención especializada en lesiones de menisco, ligamentos, cartílago y artrosis para un retorno seguro a sus actividades.',
          highlights: [
            'Evaluación ligamentaria y meniscal',
            'Tratamiento conservador e infiltración indicada',
            'Orientación quirúrgica y seguimiento',
          ],
        },
        fracture: {
          title: 'Trauma y Fracturas',
          short: 'Manejo seguro de fracturas, esguinces y lesiones agudas.',
          description:
            'Atención traumatológica ágil desde el diagnóstico inicial hasta la rehabilitación funcional completa.',
          highlights: [
            'Seguimiento de fracturas e inmovilizaciones',
            'Rehabilitación coordinada con fisioterapia',
            'Guardias de urgencia en el Hospital Unimed',
          ],
        },
        spine: {
          title: 'Columna y Postura',
          short: 'Enfoque cuidadoso para dolores lumbares, cervicales y postura.',
          description:
            'Investigación de lumbalgia, ciática y hernias discales promoviendo equilibrio biomecánico y bienestar.',
          highlights: [
            'Diagnóstico diferencial lumbar y cervical',
            'Orientación ergonómica y postural',
            'Derivación integrada a fisioterapia',
          ],
        },
      },
    },
    about: {
      kicker: 'Sobre la Clínica',
      storyTitle: 'Historia de la Clínica en Juiz de Fora',
      storyP1:
        'Ubicado en el Centro Médico Rio Branco (CMRB) — referente médico desde 1992 — el consultorio combina experiencia sólida con una estructura moderna y acogedora.',
      storyP2:
        'Con diagnóstico por imagen, Hospital-Día y fisioterapia integrados, cada paso se guía con ética y claridad.',
      metric1Value: '1992',
      metric1Label: 'Tradición CMRB',
      metric2Value: '30+',
      metric2Label: 'Especialidades',
      metric3Value: '2 Sedes',
      metric3Label: 'CMRB y Unimed',
      teamTitle: 'Equipo Médico',
      teamSubtitle:
        'Atención colaborativa encabezada por el Dr. José Roberto Maranhas Júnior junto a especialistas en imagen y rehabilitación.',
      doctorRole: 'Ortopedista y Traumatólogo · CRM-MG 16833',
      doctorBio:
        'Dedicado a la ortopedia clínica y traumatológica en el Centro Médico Rio Branco y guardias en el Hospital Unimed Juiz de Fora.',
      driveCta: 'Abrir galería y materiales del equipo',
      teamCard1Title: 'Diagnóstico Integrado',
      teamCard1Desc: 'Radiología digital y exámenes complementarios en el mismo edificio.',
      teamCard2Title: 'Rehabilitación y Fisioterapia',
      teamCard2Desc: 'Coordinación directa con fisioterapeutas para una recuperación segura.',
      locationsTitle: 'Dónde Atiende',
      cmrbTitle: 'Centro Médico Rio Branco (Consultorio)',
      cmrbDesc: 'Consultas programadas, controles y acceso a pronto atendimiento ortopédico.',
      cmrbAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG · CEP 36035-000',
      cmrbHoursTitle: 'Horarios de consulta',
      cmrbSiteCta: 'Visitar sitio oficial CMRB',
      unimedTitle: 'Hospital Unimed Juiz de Fora',
      unimedBadge: 'Guardias',
      unimedDesc:
        'El Dr. José Roberto Maranhas Júnior forma parte del equipo de guardias traumatológicas en el Hospital Unimed.',
      unimedNote: 'Para emergencias fuera de horario de consultorio, acuda a urgencias.',
    },
    tour: {
      kicker: 'Presentación en Video',
      title: 'Tour en Video de la Clínica',
      subtitle: 'Vea el video de presentación para conocer los espacios y la estructura antes de su consulta.',
      dragHint: 'Arrastre para girar 360º',
      autoRotateOn: 'Pausar rotación',
      autoRotateOff: 'Rotación suave',
      resetView: 'Centrar',
      externalPhotos: 'Ver galería oficial en cmrbjf.com.br',
      stations: {
        reception: { label: 'Recepción y Lounge', desc: 'Espacio luminoso y acogedor en el CMRB.' },
        office: { label: 'Consultorio Médico', desc: 'Ambiente privado con pantallas digitales de diagnóstico.' },
        assessment: { label: 'Evaluación Articular', desc: 'Espacio dedicado al examen de rodilla y articulaciones.' },
        spine: { label: 'Diagnóstico de Columna', desc: 'Visualización digital de alta definición de la columna.' },
      },
    },
    booking: {
      kicker: 'Agenda Online',
      title: 'Agende su consulta en el Centro Médico Rio Branco',
      subtitle: 'Seleccione el día y horario disponible en la agenda oficial.',
      scheduleCardTitle: 'Agenda Oficial · CMRB',
      mon: 'Lunes: 16:00 – 18:00',
      tueThu: 'Martes y Jueves: 08:30 – 12:00',
      wedFri: 'Miércoles y Viernes: 10:00 – 12:00',
      weekendNote: 'Fines de semana y feriados: sin consultorio. Urgencias en Hospital Unimed.',
      cmrbAvailabilityNote:
        'Aguarde confirmación: el Centro Médico Rio Branco (CMRB) recibirá su solicitud para verificar la disponibilidad de cupos remanentes.',
      formTitle: 'Solicitar Horario',
      nameLabel: 'Nombre completo',
      namePlaceholder: 'Ej.: María Silva',
      phoneLabel: 'Teléfono / WhatsApp',
      phonePlaceholder: '(32) 99999-9999',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'paciente@email.com',
      serviceLabel: 'Especialidad',
      dateLabel: 'Fecha deseada',
      timeLabel: 'Horario disponible',
      selectDateFirst: 'Seleccione un día hábil para ver los horarios.',
      noSlotsDay: 'Sin atención este día. Elija de lunes a viernes.',
      insuranceLabel: 'Seguro o Particular (opcional)',
      insurancePlaceholder: 'Ej.: Unimed, Particular...',
      notesLabel: 'Breve nota (opcional)',
      notesPlaceholder: 'Describa brevemente su consulta.',
      submitBtn: 'Confirmar Solicitud',
      submitting: 'Guardando...',
      successTitle: 'Solicitud registrada con éxito',
      successMsg: 'Su solicitud fue enviada. Nuestro equipo confirmará a la brevedad.',
      codeLabel: 'Código de referencia',
      whatsappConfirm: 'Confirmar por WhatsApp',
      newBooking: 'Nuevo agendamiento',
      errorInvalid: 'Complete todos los campos obligatorios.',
      errorSave: 'Error al guardar. Escríbanos por WhatsApp (32) 3228-9999.',
    },
    testimonials: {
      kicker: 'Prueba Social',
      title: 'Testimonios de Pacientes',
      subtitle: 'Experiencias de quienes confían en el cuidado del Dr. José Roberto Maranhas Júnior.',
      leaveReviewBtn: 'Enviar testimonio',
      formTitle: 'Comparta su experiencia',
      authorLabel: 'Su nombre',
      treatmentLabel: 'Tipo de atención',
      ratingLabel: 'Calificación',
      commentLabel: 'Su testimonio',
      submitReview: 'Enviar para revisión',
      reviewSuccess: '¡Gracias! Su testimonio será publicado tras aprobación.',
      emptyState: 'Sea el primero en compartir su experiencia.',
      verifiedPatient: 'Paciente atendido',
    },
    contact: {
      kicker: 'Contacto',
      title: 'Estamos listos para ayudarle',
      subtitle: 'Comuníquese con el Centro Médico Rio Branco o escríbanos por WhatsApp.',
      addressLabel: 'Dirección',
      phoneLabel: 'Teléfono y WhatsApp',
      emailLabel: 'Correo',
      hoursLabel: 'Horarios CMRB',
      whatsappBtn: 'Hablar por WhatsApp',
      cmrbLink: 'Sitio oficial CMRB',
      unimedLabel: 'Urgencias / Guardia',
      unimedValue: 'Hospital Unimed Juiz de Fora',
    },
    footer: {
      rights: 'Todos los derechos reservados.',
      crm: 'Dr. José Roberto Maranhas Júnior · Ortopedia y Traumatología · CRM-MG 16833',
      disclaimer: 'Información educativa; no sustituye la evaluación médica presencial.',
      adminPortal: 'Área Administrativa',
    },
    chat: {
      title: 'Asistente Virtual',
      subtitle: 'Consultorio Dr. Maranhas Jr.',
      placeholder: 'Escriba su consulta sobre horarios o servicios...',
      send: 'Enviar',
      welcome:
        '¡Hola! Soy la asistente virtual del Dr. José Roberto Maranhas Júnior (CRM-MG 16833). ¿Cómo puedo ayudarle hoy?',
      quick1: 'Horarios de consulta',
      quick2: '¿Cómo agendar?',
      quick3: 'Guardia Unimed',
      quick4: 'Dirección CMRB',
      voiceAsk: 'Preguntar por voz',
      readReply: 'Escuchar respuesta',
      disclaimer: 'Asistente informativo — no sustituye consulta médica.',
      whatsappTooltip: 'Agendar por WhatsApp',
    },
    a11y: {
      buttonLabel: 'Accesibilidad',
      panelTitle: 'Central de Accesibilidad',
      themeLabel: 'Tema visual',
      themeAuto: 'Automático',
      themeLight: 'Claro',
      themeDark: 'Oscuro',
      contrastLabel: 'Contraste',
      contrastNormal: 'Normal',
      contrastHigh: 'Alto',
      contrastSoft: 'Suave',
      fontSizeLabel: 'Tamaño del texto',
      spacingLabel: 'Espaciado de lectura',
      spacingNormal: 'Estándar',
      spacingWide: 'Amplio',
      screenReader: 'Lector de pantalla',
      readPageBtn: 'Leer resumen',
      stopReadingBtn: 'Detener lectura',
      librasBtn: 'Soporte LIBRAS',
      librasTitle: 'Accesibilidad en Lengua de Señas',
      librasDesc: 'Acceda a VLibras o consulte nuestra guía rápida de comunicación accesible.',
      librasNote: 'También atendemos agendamientos escritos por WhatsApp (32) 3228-9999.',
      voiceNavBtn: 'Navegación por voz',
      voiceListening: 'Escuchando...',
      voiceUnsupported: 'Voz no soportada en este navegador.',
      voiceCommandsHint: 'Diga: "inicio", "sobre", "servicios", "tour", "agendar", "testimonios", "contacto", "arriba".',
      gestureLabel: 'Navegación por gestos',
      gestureHint: 'Deslice izquierda o derecha para navegar entre secciones.',
      scrollTop: 'Volver arriba',
      updateAvailable: 'Nueva actualización disponible',
      updateBtn: 'Actualizar ahora',
    },
    admin: {
      title: 'Panel Administrativo',
      loginSubtitle: 'Acceso exclusivo para drmaranhas@gmail.com.',
      signInBtn: 'Entrar con Google',
      signOutBtn: 'Salir',
      notAuthorized: 'Esta cuenta no tiene permiso de administrador.',
      tabAppointments: 'Agendamientos',
      tabTestimonials: 'Testimonios',
      tabUpdates: 'Actualizaciones',
      emptyAppointments: 'Aún no hay agendamientos.',
      emptyTestimonials: 'Aún no hay testimonios.',
      seedTestimonialsBtn: 'Publicar testimonios iniciales',
      approve: 'Aprobar',
      hide: 'Ocultar',
      remove: 'Eliminar',
      statusPending: 'Pendiente',
      statusConfirmed: 'Confirmado',
      statusCompleted: 'Completado',
      statusCancelled: 'Cancelado',
      publishUpdateTitle: 'Publicar nueva versión',
      publishVersionLabel: 'Versión',
      publishMessageLabel: 'Resumen de la actualización',
      publishBtn: 'Publicar',
      publishSuccess: '¡Actualización publicada!',
    },
  },
  fr: {
    langName: 'Français',
    nav: {
      home: 'ACCUEIL',
      about: 'À PROPOS',
      aboutStory: 'Qui Suis-je ?',
      aboutTeam: '+40 Ans d’Expérience',
      aboutLocations: 'Où J’exerce',
      aboutTour: 'Visite en Vidéo',
      services: 'SERVICES',
      testimonials: 'TÉMOIGNAGES',
      contact: 'CONTACT',
      bookCta: 'Prendre RDV',
      admin: 'Admin',
    },
    hero: {
      kicker: 'Orthopédie et Traumatologie · CRM-MG 16833',
      titleLine1: 'Des soins orthopédiques',
      titleEmphasis: 'précis, humains et sûrs',
      subtitle:
        'Suivi spécialisé par le Dr José Roberto Maranhas Júnior au Centro Médico Rio Branco à Juiz de Fora, Brésil. Diagnostic rigoureux et préservation de la mobilité.',
      primaryCta: 'Réserver en ligne',
      secondaryCta: 'Voir la visite en vidéo',
      pillar1Title: 'Diagnostic Précis',
      pillar1Desc: 'Évaluation clinique intégrée à l’imagerie médicale.',
      pillar2Title: 'Soin Personnalisé',
      pillar2Desc: 'Approches conservatrices et chirurgicales adaptées.',
      pillar3Title: 'Soutien Hospitalier',
      pillar3Desc: 'Consultations au CMRB et gardes à l’Hospital Unimed.',
      badgeLabel: 'Inscription',
      badgeValue: 'CRM-MG 16833',
    },
    services: {
      heading: 'Tout ce qu’il faut pour une',
      headingAccent: 'meilleure santé orthopédique',
      subheading:
        'De la consultation préventive au suivi des traumatismes complexes avec une attention individualisée.',
      learnMore: 'En savoir plus',
      bookSpecialty: 'Réserver cette spécialité',
      closeModal: 'Fermer',
      items: {
        consultation: {
          title: 'Consultation Orthopédique',
          short: 'Bilan complet, écoute attentive et plan clair.',
          description:
            'Évaluation détaillée des douleurs articulaires, musculaires et posturales avec lecture d’imagerie.',
          highlights: [
            'Examen clinique orthopédique complet',
            'Analyse de radiographies, IRM et scanners',
            'Plan de traitement clair et partagé',
          ],
        },
        knee: {
          title: 'Genou et Articulations',
          short: 'Soulagement de la douleur et préservation articulaire.',
          description:
            'Prise en charge des ménisques, ligaments, cartilage et arthrose pour un retour serein au mouvement.',
          highlights: [
            'Bilan ligamentaire et méniscal',
            'Traitements conservateurs adaptés',
            'Accompagnement chirurgical et suivi',
          ],
        },
        fracture: {
          title: 'Traumatologie et Fractures',
          short: 'Suivi rigoureux des fractures, entorses et urgences.',
          description:
            'Prise en charge complète du diagnostic initial à la rééducation fonctionnelle.',
          highlights: [
            'Suivi des fractures et immobilisations',
            'Rééducation coordonnée en kinésithérapie',
            'Gardes d’urgence à l’Hospital Unimed',
          ],
        },
        spine: {
          title: 'Colonne et Posture',
          short: 'Soin attentif des douleurs lombaires et cervicales.',
          description:
            'Analyse des lombalgies, sciatiques et troubles posturaux pour restaurer l’équilibre.',
          highlights: [
            'Diagnostic différentiel lombaire et cervical',
            'Conseils ergonomiques et posturaux',
            'Orientation vers la rééducation',
          ],
        },
      },
    },
    about: {
      kicker: 'À propos',
      storyTitle: 'Histoire de la Clinique à Juiz de Fora',
      storyP1:
        'Installé au Centro Médico Rio Branco (CMRB) depuis 1992, le cabinet allie expérience médicale reconnue et cadre moderne apaisant.',
      storyP2:
        'Grâce à l’imagerie sur place, à l’Hôpital de Jour et à la kinésithérapie, chaque étape est coordonnée avec éthique.',
      metric1Value: '1992',
      metric1Label: 'Tradition CMRB',
      metric2Value: '30+',
      metric2Label: 'Spécialités',
      metric3Value: '2 Sites',
      metric3Label: 'CMRB & Unimed',
      teamTitle: 'Équipe Médicale',
      teamSubtitle:
        'Une prise en charge collaborative dirigée par le Dr José Roberto Maranhas Júnior.',
      doctorRole: 'Chirurgien Orthopédiste · CRM-MG 16833',
      doctorBio:
        'Spécialisé en orthopédie clinique et traumatologie au CMRB et en garde à l’Hospital Unimed Juiz de Fora.',
      driveCta: 'Ouvrir la galerie de l’équipe',
      teamCard1Title: 'Diagnostic Intégré',
      teamCard1Desc: 'Radiologie numérique et examens complémentaires sur place.',
      teamCard2Title: 'Rééducation',
      teamCard2Desc: 'Coordination étroite avec les kinésithérapeutes.',
      locationsTitle: 'Lieux d’exercice',
      cmrbTitle: 'Centro Médico Rio Branco (Cabinet)',
      cmrbDesc: 'Consultations sur rendez-vous, suivis et accès à l’Hôpital de Jour.',
      cmrbAddress: 'Av. Barão do Rio Branco, 1034 – Centro, Juiz de Fora - MG · 36035-000',
      cmrbHoursTitle: 'Horaires de consultation',
      cmrbSiteCta: 'Site officiel du CMRB',
      unimedTitle: 'Hospital Unimed Juiz de Fora',
      unimedBadge: 'Gardes',
      unimedDesc:
        'Le Dr José Roberto Maranhas Júnior assure des gardes de traumatologie à l’Hospital Unimed.',
      unimedNote: 'En cas d’urgence hors horaires, rendez-vous aux urgences.',
    },
    tour: {
      kicker: 'Présentation Vidéo',
      title: 'Visite en Vidéo de la Clinique',
      subtitle: 'Regardez la vidéo de présentation pour découvrir nos espaces avant votre rendez-vous.',
      dragHint: 'Glisser pour pivoter à 360°',
      autoRotateOn: 'Pause',
      autoRotateOff: 'Rotation douce',
      resetView: 'Centrer',
      externalPhotos: 'Galerie officielle sur cmrbjf.com.br',
      stations: {
        reception: { label: 'Accueil & Salon', desc: 'Espace lumineux et chaleureux au CMRB.' },
        office: { label: 'Cabinet Médical', desc: 'Espace confidentiel équipé d’écrans numériques.' },
        assessment: { label: 'Bilan Articulaire', desc: 'Examen clinique du genou et des articulations.' },
        spine: { label: 'Diagnostic Colonne', desc: 'Imagerie haute définition de la colonne vertébrale.' },
      },
    },
    booking: {
      kicker: 'Rendez-vous en ligne',
      title: 'Réservez votre consultation au Centro Médico Rio Branco',
      subtitle: 'Choisissez la date et l’horaire disponibles selon l’agenda officiel.',
      scheduleCardTitle: 'Horaires Officiels · CMRB',
      mon: 'Lundi : 16h00 – 18h00',
      tueThu: 'Mardi et Jeudi : 08h30 – 12h00',
      wedFri: 'Mercredi et Vendredi : 10h00 – 12h00',
      weekendNote: 'Week-ends et fériés : cabinet fermé. Urgences à l’Hospital Unimed.',
      cmrbAvailabilityNote:
        'Veuillez patienter pour la confirmation : le Centro Médico Rio Branco (CMRB) recevra votre demande afin de vérifier la disponibilité des créneaux restants.',
      formTitle: 'Demander un créneau',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Ex. : Claire Silva',
      phoneLabel: 'Téléphone / WhatsApp',
      phonePlaceholder: '(32) 99999-9999',
      emailLabel: 'E-mail',
      emailPlaceholder: 'patient@email.com',
      serviceLabel: 'Spécialité',
      dateLabel: 'Date souhaitée',
      timeLabel: 'Créneau disponible',
      selectDateFirst: 'Sélectionnez un jour ouvré.',
      noSlotsDay: 'Pas de consultation ce jour. Choisissez du lundi au vendredi.',
      insuranceLabel: 'Assurance ou Privé (optionnel)',
      insurancePlaceholder: 'Ex. : Unimed, Privé...',
      notesLabel: 'Message bref (optionnel)',
      notesPlaceholder: 'Décrivez brièvement le motif de consultation.',
      submitBtn: 'Envoyer la demande',
      submitting: 'Enregistrement...',
      successTitle: 'Demande enregistrée avec succès',
      successMsg: 'Votre demande a bien été transmise au cabinet.',
      codeLabel: 'Code de référence',
      whatsappConfirm: 'Confirmer via WhatsApp',
      newBooking: 'Nouveau rendez-vous',
      errorInvalid: 'Veuillez remplir tous les champs requis.',
      errorSave: 'Erreur d’envoi. Contactez-nous sur WhatsApp (32) 3228-9999.',
    },
    testimonials: {
      kicker: 'Confiance',
      title: 'Témoignages de Patients',
      subtitle: 'Retours de patients accompagnés par le Dr José Roberto Maranhas Júnior.',
      leaveReviewBtn: 'Laisser un avis',
      formTitle: 'Partagez votre expérience',
      authorLabel: 'Votre nom',
      treatmentLabel: 'Type de soin',
      ratingLabel: 'Note',
      commentLabel: 'Votre témoignage',
      submitReview: 'Envoyer pour modération',
      reviewSuccess: 'Merci ! Votre avis sera publié après validation.',
      emptyState: 'Soyez le premier à partager votre expérience.',
      verifiedPatient: 'Patient suivi',
    },
    contact: {
      kicker: 'Contact',
      title: 'Nous sommes à votre écoute',
      subtitle: 'Contactez le Centro Médico Rio Branco ou écrivez-nous sur WhatsApp.',
      addressLabel: 'Adresse',
      phoneLabel: 'Téléphone et WhatsApp',
      emailLabel: 'E-mail',
      hoursLabel: 'Horaires CMRB',
      whatsappBtn: 'Contacter sur WhatsApp',
      cmrbLink: 'Site officiel CMRB',
      unimedLabel: 'Urgences / Gardes',
      unimedValue: 'Hospital Unimed Juiz de Fora',
    },
    footer: {
      rights: 'Tous droits réservés.',
      crm: 'Dr José Roberto Maranhas Júnior · Orthopédie et Traumatologie · CRM-MG 16833',
      disclaimer: 'Contenu informatif — ne remplace pas une consultation médicale.',
      adminPortal: 'Espace Admin',
    },
    chat: {
      title: 'Assistant Virtuel',
      subtitle: 'Cabinet Dr Maranhas Jr.',
      placeholder: 'Posez une question sur les horaires...',
      send: 'Envoyer',
      welcome:
        'Bonjour ! Je suis l’assistante virtuelle du Dr José Roberto Maranhas Júnior (CRM-MG 16833). Comment puis-je vous aider ?',
      quick1: 'Horaires',
      quick2: 'Comment réserver ?',
      quick3: 'Garde Unimed',
      quick4: 'Adresse CMRB',
      voiceAsk: 'Parler',
      readReply: 'Écouter',
      disclaimer: 'Assistant informatif — ne remplace pas un avis médical.',
      whatsappTooltip: 'WhatsApp',
    },
    a11y: {
      buttonLabel: 'Accessibilité',
      panelTitle: 'Centre d’Accessibilité',
      themeLabel: 'Thème',
      themeAuto: 'Auto',
      themeLight: 'Clair',
      themeDark: 'Sombre',
      contrastLabel: 'Contraste',
      contrastNormal: 'Normal',
      contrastHigh: 'Élevé',
      contrastSoft: 'Doux',
      fontSizeLabel: 'Taille du texte',
      spacingLabel: 'Espacement',
      spacingNormal: 'Standard',
      spacingWide: 'Large',
      screenReader: 'Lecteur d’écran',
      readPageBtn: 'Lire le résumé',
      stopReadingBtn: 'Arrêter',
      librasBtn: 'Guide LIBRAS',
      librasTitle: 'Accessibilité Langue des Signes',
      librasDesc: 'Accédez à VLibras ou à notre guide rapide de communication.',
      librasNote: 'Rendez-vous par écrit possibles sur WhatsApp (32) 3228-9999.',
      voiceNavBtn: 'Navigation vocale',
      voiceListening: 'Écoute...',
      voiceUnsupported: 'Reconnaissance vocale non disponible.',
      voiceCommandsHint: 'Dites : "accueil", "à propos", "services", "visite", "rdv", "contact", "haut".',
      gestureLabel: 'Navigation gestuelle',
      gestureHint: 'Glissez à gauche ou à droite pour changer de section.',
      scrollTop: 'Haut de page',
      updateAvailable: 'Mise à jour disponible',
      updateBtn: 'Actualiser',
    },
    admin: {
      title: 'Panneau Admin',
      loginSubtitle: 'Accès réservé à drmaranhas@gmail.com.',
      signInBtn: 'Connexion Google',
      signOutBtn: 'Déconnexion',
      notAuthorized: 'Compte non autorisé.',
      tabAppointments: 'Rendez-vous',
      tabTestimonials: 'Témoignages',
      tabUpdates: 'Mises à jour',
      emptyAppointments: 'Aucun rendez-vous.',
      emptyTestimonials: 'Aucun témoignage.',
      seedTestimonialsBtn: 'Publier les témoignages initiaux',
      approve: 'Approuver',
      hide: 'Masquer',
      remove: 'Supprimer',
      statusPending: 'En attente',
      statusConfirmed: 'Confirmé',
      statusCompleted: 'Terminé',
      statusCancelled: 'Annulé',
      publishUpdateTitle: 'Publier une mise à jour',
      publishVersionLabel: 'Version',
      publishMessageLabel: 'Message court',
      publishBtn: 'Publier',
      publishSuccess: 'Mise à jour publiée !',
    },
  },
};
