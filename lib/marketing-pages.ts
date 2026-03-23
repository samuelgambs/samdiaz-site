import type { Locale } from "@/lib/i18n";

type SectionBlock = {
  eyebrow: string;
  title: string;
  description: string;
};

export interface ServicesIndexContent {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  services: Array<{
    title: string;
    description: string;
    href: string;
    cta: string;
  }>;
}

export interface AboutPageContent {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  career: SectionBlock & {
    paragraphs: string[];
  };
  philosophy: SectionBlock & {
    items: string[];
  };
  fit: SectionBlock & {
    items: string[];
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    button: string;
    microcopy: string;
  };
}

export interface ContactPageContent {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  options: {
    title: string;
    items: Array<{
      label: string;
      value: string;
      helper: string;
      href?: string;
    }>;
  };
  form: {
    title: string;
    description: string;
    submit: string;
    success: string;
    microcopy: string;
    fields: {
      name: string;
      email: string;
      company: string;
      projectType: string;
      budget: string;
      timeline: string;
      details: string;
    };
    placeholders: {
      name: string;
      email: string;
      company: string;
      projectType: string;
      budget: string;
      timeline: string;
      details: string;
    };
    options: {
      projectType: string[];
      budget: string[];
      timeline: string[];
    };
  };
}

export interface ProjectsPageContent {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
  };
  intro: {
    title: string;
    description: string;
  };
  projects: Array<{
    title: string;
    category: string;
    summary: string;
    problem: string;
    solution: string;
    outcome: string;
    href: string;
    cta: string;
  }>;
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    button: string;
    microcopy: string;
  };
}

const servicesIndexContent: Record<Locale, ServicesIndexContent> = {
  en: {
    meta: {
      title: "Services | Samuel Diaz",
      description:
        "Senior engineering services across backend systems, AI workflows, tracking infrastructure, APIs, and production-grade platforms.",
    },
    hero: {
      eyebrow: "Services",
      title: "Senior engineering services for backend, automation, and data infrastructure.",
      description:
        "Samuel Diaz works with companies that need strong execution in high-leverage systems: Python backends, APIs, server-side tracking, automation workflows, and platform infrastructure that must hold up in production.",
    },
    services: [
      {
        title: "Python Backend Development",
        description:
          "Python backends, APIs, integrations, async processing, and operational services built with production reliability in mind.",
        href: "/services/python-backend-development",
        cta: "View Service",
      },
      {
        title: "Tracking, Attribution & Data Infrastructure",
        description:
          "Server-side tracking, attribution debugging, event architecture, payload validation, and privacy-aware measurement infrastructure.",
        href: "/services/tracking-attribution-data-infrastructure",
        cta: "View Service",
      },
      {
        title: "AI Automation & Workflow Systems",
        description:
          "Operational workflows that combine backend logic, AI assistance, integrations, and human-in-the-loop control.",
        href: "/services/ai-automation-workflow-systems",
        cta: "View Service",
      },
      {
        title: "Cloud Reliability & Platform Engineering",
        description:
          "CI/CD, observability, production hardening, and cloud support for teams that need steadier delivery.",
        href: "/services/cloud-reliability-platform-engineering",
        cta: "View Service",
      },
    ],
  },
  pt: {
    meta: {
      title: "Serviços | Samuel Diaz",
      description:
        "Serviços de engenharia sênior em backend, automação, tracking, APIs e infraestrutura de dados para sistemas que precisam operar com confiança.",
    },
    hero: {
      eyebrow: "Serviços",
      title: "Serviços de engenharia sênior para backend, automação e infraestrutura de dados.",
      description:
        "Samuel Diaz atua com empresas que precisam de execução forte em sistemas de alto impacto: backends em Python, APIs, tracking server-side, workflows de automação e infraestrutura que realmente precisa funcionar em produção.",
    },
    services: [
      {
        title: "Desenvolvimento Backend em Python",
        description:
          "Backends em Python, APIs, integrações, processamento assíncrono e serviços operacionais construídos com mentalidade de produção.",
        href: "/services/python-backend-development",
        cta: "Ver Serviço",
      },
      {
        title: "Tracking, Attribution e Infraestrutura de Dados",
        description:
          "Tracking server-side, debugging de attribution, arquitetura de eventos, validação de payload e mensuração com privacidade.",
        href: "/services/tracking-attribution-data-infrastructure",
        cta: "Ver Serviço",
      },
      {
        title: "Automação com IA e Workflow Systems",
        description:
          "Workflows operacionais que combinam lógica de backend, assistência por IA, integrações e controle humano quando necessário.",
        href: "/services/ai-automation-workflow-systems",
        cta: "Ver Serviço",
      },
      {
        title: "Cloud Reliability e Platform Engineering",
        description:
          "CI/CD, observabilidade, fortalecimento de produção e apoio em cloud para times que precisam de entrega mais estável.",
        href: "/services/cloud-reliability-platform-engineering",
        cta: "Ver Serviço",
      },
    ],
  },
};

const aboutPageContent: Record<Locale, AboutPageContent> = {
  en: {
    meta: {
      title: "About | Samuel Diaz",
      description:
        "About Samuel Diaz, a freelance Backend, AI and Data Systems Engineer focused on APIs, automation, tracking infrastructure, and production systems.",
    },
    hero: {
      eyebrow: "About Samuel Diaz",
      title: "I work on backend systems that sit close to growth, operations, and production reliability.",
      description:
        "Samuel Diaz is a freelance engineer focused on backend, automation, data flows, APIs, and tracking infrastructure. Companies typically bring him in when the system matters, the implementation is getting fragile, and senior technical judgment can change the outcome.",
    },
    career: {
      eyebrow: "Career Summary",
      title: "Experience shaped by production systems, enterprise standards, and technically messy realities.",
      description:
        "The strongest thread across Samuel’s work is not a single framework. It is the ability to enter important systems and make them more reliable, more observable, and easier to evolve.",
      paragraphs: [
        "His recent work includes backend, data, APIs, and tracking infrastructure for MasterClass, where the stack touched server-side events, attribution, privacy, analytics validation, and operational monitoring. That work sits at a rare intersection of backend engineering, data quality, and business-critical measurement.",
        "At PayPal, the focus sharpened around quality, automation, release confidence, staging stability, load testing, CI/CD, and operational reliability in an enterprise environment. Earlier roles reinforced backend architecture, billing systems, serverless services, integrations, e-commerce infrastructure, and production troubleshooting across multiple industries.",
      ],
    },
    philosophy: {
      eyebrow: "Engineering Philosophy",
      title: "Technical quality matters most when it improves clarity, confidence, and execution speed.",
      description:
        "The goal is not to chase complexity. It is to make important systems easier to trust and easier for teams to operate.",
      items: [
        "Architecture should support the business, not create extra ceremony",
        "Good backend work reduces operational drag and gives teams cleaner decision-making",
        "Observability, QA, and reliability are part of delivery, not post-launch cleanup",
        "Strong engineering means understanding how systems behave in production, not only how they look in code review",
      ],
    },
    fit: {
      eyebrow: "Best Fit",
      title: "The strongest engagements are the ones where system quality changes business outcomes.",
      description:
        "Samuel is usually a strong fit when the company needs more than feature delivery and is looking for sharper backend judgment.",
      items: [
        "Teams building or reshaping backend systems that support important product or operational flows",
        "Companies dealing with brittle integrations, server-side workflows, or data movement that is hard to trust",
        "Organizations improving tracking, attribution, or measurement infrastructure before scaling spend or experimentation",
        "Products that need senior help around APIs, automation, reliability, and production hardening",
      ],
    },
    cta: {
      eyebrow: "Get in Touch",
      title: "If the project involves backend systems, automation, or data infrastructure with real business weight, let’s start there.",
      description:
        "The best next step is usually a direct conversation about the system, the bottleneck, and the business constraint behind it.",
      button: "Contact Samuel",
      microcopy: "Response within 24 hours.",
    },
  },
  pt: {
    meta: {
      title: "Sobre | Samuel Diaz",
      description:
        "Sobre Samuel Diaz, engenheiro freelancer de Backend, IA e Sistemas de Dados com foco em APIs, automação, tracking e sistemas de produção.",
    },
    hero: {
      eyebrow: "Sobre Samuel Diaz",
      title: "Atuo em sistemas de backend que ficam perto de crescimento, operação e confiabilidade em produção.",
      description:
        "Samuel Diaz é um engenheiro freelancer com foco em backend, automação, fluxos de dados, APIs e infraestrutura de tracking. As empresas costumam trazê-lo quando o sistema importa, a implementação começa a fragilizar e julgamento técnico sênior pode mudar o resultado.",
    },
    career: {
      eyebrow: "Resumo de Trajetória",
      title: "Experiência moldada por sistemas em produção, padrão enterprise e realidades técnicas difíceis.",
      description:
        "O fio condutor mais forte do trabalho de Samuel não é uma stack específica. É a capacidade de entrar em sistemas importantes e torná-los mais confiáveis, mais observáveis e mais fáceis de evoluir.",
      paragraphs: [
        "O trabalho mais recente inclui backend, dados, APIs e infraestrutura de tracking na MasterClass, em um contexto que envolvia eventos server-side, attribution, privacidade, validação de analytics e monitoramento operacional. É uma combinação rara entre backend, qualidade de dados e mensuração realmente crítica para o negócio.",
        "No PayPal, o foco foi aprofundar qualidade, automação, confiança em releases, estabilidade de staging, load testing, CI/CD e confiabilidade operacional em ambiente enterprise. Antes disso, a trajetória já havia consolidado arquitetura de backend, billing, serverless, integrações, infraestrutura de e-commerce e troubleshooting em produção em diferentes setores.",
      ],
    },
    philosophy: {
      eyebrow: "Filosofia de Engenharia",
      title: "Qualidade técnica importa mais quando aumenta clareza, confiança e velocidade de execução.",
      description:
        "A meta não é perseguir complexidade. É tornar sistemas importantes mais confiáveis e mais fáceis de operar para os times.",
      items: [
        "Arquitetura deve servir ao negócio, não criar cerimônia desnecessária",
        "Bom trabalho de backend reduz atrito operacional e melhora a qualidade das decisões",
        "Observabilidade, QA e confiabilidade fazem parte da entrega, não são limpeza pós-go-live",
        "Boa engenharia exige entender como o sistema se comporta em produção, e não só como ele parece em review",
      ],
    },
    fit: {
      eyebrow: "Onde Samuel Gera Mais Valor",
      title: "Os melhores projetos são aqueles em que a qualidade do sistema muda o resultado do negócio.",
      description:
        "Samuel tende a gerar mais valor quando a empresa precisa de algo além de entrega de feature e busca julgamento mais forte em backend.",
      items: [
        "Times construindo ou reestruturando backends que sustentam fluxos importantes de produto ou operação",
        "Empresas lidando com integrações frágeis, workflows server-side ou movimentação de dados difícil de confiar",
        "Organizações que precisam melhorar tracking, attribution ou infraestrutura de mensuração antes de escalar mídia ou experimentação",
        "Produtos que precisam de ajuda sênior em APIs, automação, confiabilidade e fortalecimento de produção",
      ],
    },
    cta: {
      eyebrow: "Entre em Contato",
      title: "Se o projeto envolve backend, automação ou infraestrutura de dados com peso real para o negócio, vale começar por aí.",
      description:
        "A melhor próxima etapa costuma ser uma conversa direta sobre o sistema, o gargalo e a restrição de negócio por trás dele.",
      button: "Falar com Samuel",
      microcopy: "Resposta em até 24 horas.",
    },
  },
};

const contactPageContent: Record<Locale, ContactPageContent> = {
  en: {
    meta: {
      title: "Contact | Samuel Diaz",
      description:
        "Contact Samuel Diaz about backend systems, APIs, automation, server-side tracking, and production engineering work.",
    },
    hero: {
      eyebrow: "Contact",
      title: "Start with a technical conversation that gets to the real issue quickly.",
      description:
        "This is for companies looking for senior help with backend systems, Python services, APIs, automation, tracking infrastructure, integrations, and production reliability. A bit of context up front makes the conversation much more useful.",
    },
    options: {
      title: "Contact options",
      items: [
        {
          label: "Email",
          value: "samuelcddo@gmail.com",
          helper: "Best for project inquiries and direct technical conversations.",
          href: "mailto:samuelcddo@gmail.com",
        },
        {
          label: "LinkedIn",
          value: "samuel-dias-de-oliveira",
          helper: "Useful for background, profile validation, and direct contact.",
          href: "https://www.linkedin.com/in/samuel-dias-de-oliveira/",
        },
        {
          label: "GitHub",
          value: "samuelgambs",
          helper: "A quick way to review code, experiments, and technical footprint.",
          href: "https://github.com/samuelgambs",
        },
      ],
    },
    form: {
      title: "Project inquiry",
      description:
        "Share enough detail to make the first conversation efficient: what is blocked, what kind of system is involved, and what level of support is needed.",
      submit: "Send Inquiry",
      success: "Your email client opened with the inquiry pre-filled.",
      microcopy:
        "This creates a structured email inquiry. It is meant to reduce back-and-forth and qualify the conversation quickly.",
      fields: {
        name: "Name",
        email: "Email",
        company: "Company",
        projectType: "Project type",
        budget: "Budget range",
        timeline: "Timeline",
        details: "Project details",
      },
      placeholders: {
        name: "Your name",
        email: "you@company.com",
        company: "Company name",
        projectType: "Select project type",
        budget: "Select budget range",
        timeline: "Select timeline",
        details:
          "What are you building, what is blocked today, and is this a new build, refactor, integration, troubleshooting, or tracking/data problem?",
      },
      options: {
        projectType: [
          "Python backend / APIs",
          "Tracking & attribution infrastructure",
          "Automation / workflow systems",
          "Integration or troubleshooting",
          "Cloud / reliability / performance",
          "Other",
        ],
        budget: ["Under $5k", "$5k - $15k", "$15k - $30k", "$30k+"],
        timeline: [
          "Immediately",
          "Within 2-4 weeks",
          "Within 1-2 months",
          "Exploring for later",
        ],
      },
    },
  },
  pt: {
    meta: {
      title: "Contato | Samuel Diaz",
      description:
        "Entre em contato com Samuel Diaz sobre backend, APIs, automação, tracking server-side e engenharia de sistemas em produção.",
    },
    hero: {
      eyebrow: "Contato",
      title: "Comece por uma conversa técnica que chegue rápido ao problema real.",
      description:
        "Esta página é para empresas que buscam apoio sênior em backend, serviços Python, APIs, automação, infraestrutura de tracking, integrações e confiabilidade em produção. Um pouco de contexto inicial torna a conversa muito mais útil.",
    },
    options: {
      title: "Canais de contato",
      items: [
        {
          label: "Email",
          value: "samuelcddo@gmail.com",
          helper: "Melhor caminho para projetos e conversas técnicas diretas.",
          href: "mailto:samuelcddo@gmail.com",
        },
        {
          label: "LinkedIn",
          value: "samuel-dias-de-oliveira",
          helper: "Útil para validar histórico, perfil e contato direto.",
          href: "https://www.linkedin.com/in/samuel-dias-de-oliveira/",
        },
        {
          label: "GitHub",
          value: "samuelgambs",
          helper: "Forma rápida de revisar código, experimentos e repertório técnico.",
          href: "https://github.com/samuelgambs",
        },
      ],
    },
    form: {
      title: "Envio de projeto",
      description:
        "Compartilhe contexto suficiente para tornar a primeira conversa eficiente: o que está travado, que tipo de sistema está envolvido e qual nível de apoio você precisa.",
      submit: "Enviar Contato",
      success: "Seu cliente de email foi aberto com a mensagem já estruturada.",
      microcopy:
        "Este formulário monta um email estruturado. A ideia é reduzir trocas desnecessárias e qualificar rápido a conversa.",
      fields: {
        name: "Nome",
        email: "Email",
        company: "Empresa",
        projectType: "Tipo de projeto",
        budget: "Faixa de orçamento",
        timeline: "Prazo",
        details: "Detalhes do projeto",
      },
      placeholders: {
        name: "Seu nome",
        email: "voce@empresa.com",
        company: "Nome da empresa",
        projectType: "Selecione o tipo de projeto",
        budget: "Selecione a faixa de orçamento",
        timeline: "Selecione o prazo",
        details:
          "O que vocês estão construindo, o que está travado hoje, e isso é um novo projeto, refatoração, integração, troubleshooting ou problema de tracking/dados?",
      },
      options: {
        projectType: [
          "Backend Python / APIs",
          "Tracking e attribution",
          "Automação / workflow",
          "Integração ou troubleshooting",
          "Cloud / confiabilidade / performance",
          "Outro",
        ],
        budget: [
          "Até US$ 5 mil",
          "US$ 5 mil - US$ 15 mil",
          "US$ 15 mil - US$ 30 mil",
          "Acima de US$ 30 mil",
        ],
        timeline: [
          "Imediato",
          "Em 2-4 semanas",
          "Em 1-2 meses",
          "Mapeando para depois",
        ],
      },
    },
  },
};

const projectsPageContent: Record<Locale, ProjectsPageContent> = {
  en: {
    meta: {
      title: "Projects | Samuel Diaz",
      description:
        "Selected backend, automation, tracking, and platform engineering case studies by Samuel Diaz.",
    },
    hero: {
      eyebrow: "Projects",
      title:
        "Selected work across backend systems, automation workflows, tracking infrastructure, and production reliability.",
      description:
        "These project examples are structured to show where Samuel tends to create the most value: systems that affect delivery speed, operational clarity, measurement trust, and long-term maintainability.",
    },
    intro: {
      title: "Representative work focused on business-critical systems rather than portfolio theater.",
      description:
        "The goal here is not novelty. It is to show the kind of technical work that improves execution, reduces risk, and creates better foundations for teams operating in real production environments.",
    },
    projects: [
      {
        title: "Tracking & Attribution Infrastructure Stabilization",
        category: "Tracking, Data & Measurement",
        summary:
          "Improved trust in conversion data and event behavior across browser, server-side tracking, and attribution tooling.",
        problem:
          "The measurement stack was producing uncertainty around conversions, event mapping, and attribution quality across multiple platforms.",
        solution:
          "Audited tracking behavior, validated payloads, clarified event architecture, and improved consistency across server-side and client-side flows.",
        outcome:
          "Created a cleaner measurement layer that made reporting and optimization decisions more trustworthy.",
        href: "/projects/tracking-attribution-infrastructure",
        cta: "View case study",
      },
      {
        title: "Python Backend and Operational Automation",
        category: "Backend, APIs & Automation",
        summary:
          "Reworked fragile backend logic and manual operational steps into cleaner services, APIs, and automation workflows.",
        problem:
          "Important processes depended on backend logic that had become harder to extend and operational tasks that were still too manual.",
        solution:
          "Introduced stronger service boundaries, async processing patterns, and automation support around the workflows that mattered most.",
        outcome:
          "Improved delivery efficiency, reduced operational drag, and made the system easier to evolve.",
        href: "/projects/python-backend-operational-automation",
        cta: "View case study",
      },
      {
        title: "Production Reliability and Platform Hardening",
        category: "Quality, CI/CD & Reliability",
        summary:
          "Strengthened delivery confidence around staging stability, testing, monitoring, and production behavior.",
        problem:
          "Release quality and platform confidence were being limited by instability, weak visibility, and too much reactive debugging.",
        solution:
          "Improved automated validation, monitoring signals, load-oriented checks, and operational workflows around release quality.",
        outcome:
          "Raised confidence in system behavior and made production delivery more predictable for the team.",
        href: "/projects/production-reliability-platform-hardening",
        cta: "View case study",
      },
    ],
    cta: {
      eyebrow: "Next Step",
      title: "If your project touches systems like these, a direct technical conversation is usually the fastest next step.",
      description:
        "The strongest engagements begin when a company has a meaningful backend, automation, tracking, or reliability problem and wants senior judgment applied early.",
      button: "Get in Touch",
      microcopy: "Response within 24 hours.",
    },
  },
  pt: {
    meta: {
      title: "Projetos | Samuel Diaz",
      description:
        "Cases selecionados de backend, automação, tracking e engenharia de plataformas conduzidos por Samuel Diaz.",
    },
    hero: {
      eyebrow: "Projetos",
      title:
        "Trabalhos selecionados em backend, automação, infraestrutura de tracking e confiabilidade em produção.",
      description:
        "Esses exemplos foram organizados para mostrar onde Samuel tende a gerar mais valor: sistemas que afetam velocidade de entrega, clareza operacional, confiança na mensuração e manutenção de longo prazo.",
    },
    intro: {
      title: "Trabalho representativo focado em sistemas críticos para o negócio, não em portfólio performático.",
      description:
        "A ideia aqui não é parecer inovador por parecer. É mostrar o tipo de trabalho técnico que melhora execução, reduz risco e cria bases melhores para times operando em produção real.",
    },
    projects: [
      {
        title: "Estabilização de Infraestrutura de Tracking e Attribution",
        category: "Tracking, Dados e Mensuração",
        summary:
          "Aumentei a confiança em dados de conversão e no comportamento de eventos entre browser, tracking server-side e ferramentas de attribution.",
        problem:
          "A stack de mensuração gerava incerteza sobre conversões, mapeamento de eventos e qualidade de attribution em múltiplas plataformas.",
        solution:
          "Auditei o comportamento do tracking, validei payloads, clarifiquei a arquitetura de eventos e melhorei a consistência entre fluxos client-side e server-side.",
        outcome:
          "Foi criada uma camada de mensuração mais limpa e mais confiável para reporting e tomada de decisão.",
        href: "/projects/tracking-attribution-infrastructure",
        cta: "Ver case",
      },
      {
        title: "Backend Python e Automação Operacional",
        category: "Backend, APIs e Automação",
        summary:
          "Reestruturei lógica frágil de backend e processos operacionais manuais em serviços, APIs e workflows de automação mais limpos.",
        problem:
          "Processos importantes dependiam de um backend mais difícil de evoluir e de atividades operacionais ainda muito manuais.",
        solution:
          "Introduzi fronteiras melhores de serviço, padrões assíncronos de processamento e apoio de automação nos fluxos mais importantes.",
        outcome:
          "A entrega ficou mais eficiente, o atrito operacional caiu e o sistema passou a ser mais fácil de evoluir.",
        href: "/projects/python-backend-operational-automation",
        cta: "Ver case",
      },
      {
        title: "Confiabilidade em Produção e Fortalecimento de Plataforma",
        category: "Qualidade, CI/CD e Confiabilidade",
        summary:
          "Fortaleci a confiança em entrega com foco em estabilidade de staging, testes, monitoramento e comportamento real do sistema.",
        problem:
          "A qualidade dos releases e a confiança na plataforma estavam limitadas por instabilidade, pouca visibilidade e debugging reativo demais.",
        solution:
          "Melhorei validação automatizada, sinais de monitoramento, checks orientados a carga e fluxos operacionais ligados à qualidade de release.",
        outcome:
          "Aumentou a previsibilidade da entrega e a confiança do time no comportamento do sistema em produção.",
        href: "/projects/production-reliability-platform-hardening",
        cta: "Ver case",
      },
    ],
    cta: {
      eyebrow: "Próximo Passo",
      title: "Se o seu projeto toca sistemas desse tipo, a conversa técnica direta costuma ser a melhor próxima etapa.",
      description:
        "As melhores parcerias começam quando a empresa tem um problema relevante de backend, automação, tracking ou confiabilidade e quer julgamento sênior logo no início.",
      button: "Entrar em Contato",
      microcopy: "Resposta em até 24 horas.",
    },
  },
};

export function getServicesIndexContent(locale: Locale) {
  return servicesIndexContent[locale];
}

export function getAboutPageContent(locale: Locale) {
  return aboutPageContent[locale];
}

export function getContactPageContent(locale: Locale) {
  return contactPageContent[locale];
}

export function getProjectsPageContent(locale: Locale) {
  return projectsPageContent[locale];
}
