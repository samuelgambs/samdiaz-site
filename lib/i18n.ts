export const locales = ["en", "pt"] as const;
export const defaultLocale = "en" as const;

export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  pt: "PT",
};

type NavItem = {
  label: string;
  href: string;
};

type SectionCopy = {
  eyebrow: string;
  title: string;
  description: string;
};

export interface HomeContent {
  meta: {
    title: string;
    description: string;
  };
  role: string;
  structuredData: {
    knowsAbout: string[];
  };
  header: {
    navAriaLabel: string;
    nav: NavItem[];
    cta: string;
  };
  hero: {
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  heroPanel: {
    title: string;
    subtitle: string;
    badge: string;
    metrics: {
      platformLabel: string;
      platformMetric: string;
      platformDescription: string;
    };
    cards: Array<{
      eyebrow: string;
      title: string;
      description: string;
    }>;
  };
  credibility: {
    ariaLabel: string;
    items: string[];
  };
  selectedExperience: SectionCopy & {
    items: Array<{
      company: string;
      role: string;
      description: string;
    }>;
  };
  services: SectionCopy & {
    items: Array<{
      title: string;
      description: string;
      href?: string;
      cta?: string;
    }>;
  };
  featuredProject: SectionCopy & {
    kicker: string;
    caseTitle: string;
    caseLabel: string;
    columns: Array<{
      title: string;
      description: string;
    }>;
    snapshotTitle: string;
    snapshotItems: string[];
    cta: string;
    href: string;
    secondaryCta: string;
  };
  differentiators: SectionCopy & {
    items: string[];
  };
  process: SectionCopy & {
    steps: Array<{
      step: string;
      title: string;
      description: string;
    }>;
  };
  about: SectionCopy & {
    bio: string;
    points: [string, string];
    cta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    responseTime: string;
  };
  footer: {
    navAriaLabel: string;
    nav: NavItem[];
  };
}

const navEn = [
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const navPt = [
  { label: "Serviços", href: "/services" },
  { label: "Projetos", href: "/projects" },
  { label: "Sobre", href: "/about" },
  { label: "Contato", href: "/contact" },
];

const homeContent: Record<Locale, HomeContent> = {
  en: {
    meta: {
      title: "Samuel Diaz | Backend, AI & Data Systems Engineer",
      description:
        "Senior backend, automation, tracking, APIs, and data systems engineering for companies that need strong technical execution in production.",
    },
    role: "Backend, AI & Data Systems Engineer",
    structuredData: {
      knowsAbout: [
        "Backend Architecture",
        "API Development",
        "AI Automation",
        "Data Pipelines",
        "Cloud Infrastructure",
      ],
    },
    header: { navAriaLabel: "Primary", nav: navEn, cta: "Schedule a Call" },
    hero: {
      title:
        "Backend, automation, and data systems for companies that need senior technical execution.",
      description:
        "Samuel helps companies build Python backends, APIs, tracking infrastructure, automation workflows, and production systems that need to operate with reliability, clarity, and business relevance.",
      primaryCta: "Start a Conversation",
      secondaryCta: "View Projects",
    },
    heroPanel: {
      title: "Systems overview",
      subtitle: "Architecture, automation, delivery.",
      badge: "Available for select projects",
      metrics: {
        platformLabel: "API platform",
        platformMetric: "latency",
        platformDescription:
          "Stable service boundaries, pragmatic scaling strategy, and performance visibility from day one.",
      },
      cards: [
        {
          eyebrow: "AI workflows",
          title: "Ops + delivery",
          description:
            "Intelligent automation for repetitive internal processes and high-volume tasks.",
        },
        {
          eyebrow: "Cloud posture",
          title: "Reliable by design",
          description:
            "Observability, deployment discipline, and infrastructure choices aligned to business reality.",
        },
      ],
    },
    credibility: {
      ariaLabel: "Credibility highlights",
      items: [
        "Worked with teams at MasterClass and PayPal",
        "10+ years building production software",
        "Backend, tracking, automation, and data infrastructure",
        "International product and engineering experience",
      ],
    },
    selectedExperience: {
      eyebrow: "Selected Experience",
      title: "Experience shaped by enterprise quality, production complexity, and systems that actually matter.",
      description:
        "A few representative environments that reflect the kind of work Samuel is strongest in: backend systems, measurement infrastructure, reliability, and operational clarity.",
      items: [
        {
          company: "MasterClass",
          role: "Contract · Full Stack Engineer",
          description:
            "Worked across backend, data, APIs, server-side tracking, attribution, privacy, payload validation, and operational monitoring in a production environment where measurement quality mattered.",
        },
        {
          company: "PayPal",
          role: "Software Engineer",
          description:
            "Focused on automated validation, CI/CD, staging stability, load testing, monitoring, and release confidence in an enterprise engineering context.",
        },
        {
          company: "Avenue Code",
          role: "Senior Software Developer",
          description:
            "Delivered backend and platform work across serverless systems, billing, ledger flows, security, automation, and technical documentation for teams operating at scale.",
        },
      ],
    },
    services: {
      eyebrow: "Services",
      title:
        "Technical delivery focused on backend systems with real operational weight.",
      description:
        "The strongest engagements sit close to product, measurement, automation, and platform reliability.",
      items: [
        {
          title: "Python Backend Development",
          description:
            "Python backends, APIs, integrations, and processing workflows designed for production-grade delivery and long-term maintainability.",
          href: "/services/python-backend-development",
          cta: "View service",
        },
        {
          title: "Tracking & Data Infrastructure",
          description:
            "Server-side tracking, attribution debugging, event architecture, and measurement infrastructure that teams can actually trust.",
          href: "/services/tracking-attribution-data-infrastructure",
          cta: "View service",
        },
        {
          title: "AI Automation & Workflow Systems",
          description:
            "AI-assisted workflow systems built with backend logic, integrations, and the operational controls needed for real production use.",
          href: "/services/ai-automation-workflow-systems",
          cta: "View service",
        },
        {
          title: "Cloud Reliability & Platform Engineering",
          description:
            "CI/CD, observability, platform hardening, and cloud support for teams that need steadier delivery and stronger runtime confidence.",
          href: "/services/cloud-reliability-platform-engineering",
          cta: "View service",
        },
      ],
    },
    featuredProject: {
      eyebrow: "Featured Project",
      title:
        "A real case study from the kind of infrastructure work that directly affects revenue confidence.",
      description:
        "This featured example shows the kind of backend and measurement work Samuel is often brought in to stabilize: event flows, attribution quality, and the operational trust teams need in production.",
      kicker: "Featured case study",
      caseLabel: "Tracking & Attribution Infrastructure",
      caseTitle:
        "Stabilized server-side tracking and attribution flows so conversion reporting became more trustworthy across the stack.",
      columns: [
        {
          title: "Problem",
          description:
            "The measurement stack had become difficult to trust because browser events, server-side payloads, and attribution logic were no longer consistent enough for confident reporting.",
        },
        {
          title: "Solution",
          description:
            "Audited the live event flow, clarified mapping and deduplication rules, validated payload behavior, and tightened the technical path between product actions and downstream platforms.",
        },
        {
          title: "Result",
          description:
            "The result was a cleaner measurement layer, better debugging visibility, and stronger confidence in the data supporting growth and optimization decisions.",
        },
      ],
      snapshotTitle: "Delivery snapshot",
      snapshotItems: [
        "Server-side tracking audit and cleanup",
        "Attribution and deduplication debugging",
        "Payload validation across tools and environments",
        "Operational QA paths for ongoing measurement trust",
      ],
      cta: "View case study",
      href: "/projects/tracking-attribution-infrastructure",
      secondaryCta: "View all projects",
    },
    differentiators: {
      eyebrow: "Why Work With Me",
      title:
        "Senior-level technical partnership for teams that need stronger systems and sharper judgment.",
      description:
        "The value is not just writing code. It is improving systems that affect product delivery, operations, data trust, and reliability.",
      items: [
        "Strategic architecture mindset",
        "Business-oriented engineering decisions",
        "Clear communication",
        "Production-ready standards",
        "Scalability from day one",
      ],
    },
    process: {
      eyebrow: "Process",
      title: "A premium consulting workflow built for clarity and execution quality.",
      description:
        "Structured enough to reduce risk, lean enough to keep momentum high.",
      steps: [
        {
          step: "01",
          title: "Discovery",
          description:
            "Clarify the problem, the delivery constraints, and the business outcome the system needs to support.",
        },
        {
          step: "02",
          title: "Architecture",
          description:
            "Define a practical technical path with the right tradeoffs before implementation starts.",
        },
        {
          step: "03",
          title: "Build",
          description:
            "Ship backend services, integrations, automation, and infrastructure with senior engineering discipline.",
        },
        {
          step: "04",
          title: "Optimize",
          description:
            "Refine performance, reliability, and developer workflows based on production behavior and product priorities.",
        },
      ],
    },
    about: {
      eyebrow: "About",
      title: "Backend, AI, and platform engineering with a delivery-first mindset.",
      description:
        "Samuel works on backend, automation, tracking, and platform problems where reliability, clarity, and execution quality directly affect the business.",
      bio:
        "Samuel Diaz is a senior engineer with experience across backend architecture, API design, integrations, automation, tracking infrastructure, data-intensive systems, and production platforms. His work is grounded in production realities: maintainability, observability, operational clarity, and business impact.",
      points: [
        "Clear communication with founders, product teams, operators, and engineering stakeholders.",
        "Strong standards for reliability, delivery discipline, and long-term maintainability.",
      ],
      cta: "About Me",
    },
    contact: {
      eyebrow: "Let's talk",
      title:
        "Need to solve a backend, tracking, automation, or platform challenge with senior technical depth?",
      description:
        "Bring the system, the bottleneck, or the delivery challenge. The goal is to identify the right technical path quickly and move with confidence.",
      cta: "Schedule a Strategy Call",
      responseTime: "Response within 24 hours",
    },
    footer: { navAriaLabel: "Footer", nav: navEn },
  },
  pt: {
    meta: {
      title: "Samuel Diaz | Engenheiro de Backend e IA",
      description:
        "Engenharia sênior em backend, automação, tracking, APIs e sistemas de dados para empresas que precisam de execução forte em produção.",
    },
    role: "Engenheiro de Backend, IA e Sistemas de Dados",
    structuredData: {
      knowsAbout: [
        "Arquitetura de Backend",
        "Desenvolvimento de APIs",
        "Automação com IA",
        "Pipelines de Dados",
        "Infraestrutura em Cloud",
      ],
    },
    header: { navAriaLabel: "Principal", nav: navPt, cta: "Agendar uma Call" },
    hero: {
      title:
        "Backend, automação e sistemas de dados para empresas que precisam de execução técnica sênior.",
      description:
        "Samuel ajuda empresas a construir backends em Python, APIs, infraestrutura de tracking, workflows de automação e sistemas de produção que precisam operar com confiabilidade, clareza e relevância para o negócio.",
      primaryCta: "Iniciar uma Conversa",
      secondaryCta: "Ver Projetos",
    },
    heroPanel: {
      title: "Visão do sistema",
      subtitle: "Arquitetura, automação e entrega.",
      badge: "Disponível para projetos selecionados",
      metrics: {
        platformLabel: "Plataforma de APIs",
        platformMetric: "latência",
        platformDescription:
          "Fronteiras de serviço bem definidas, estratégia de escala pragmática e visibilidade de performance desde o início.",
      },
      cards: [
        {
          eyebrow: "Fluxos com IA",
          title: "Ops + entrega",
          description:
            "Automação inteligente para processos internos repetitivos e operações de maior volume.",
        },
        {
          eyebrow: "Postura em cloud",
          title: "Confiável por desenho",
          description:
            "Observabilidade, disciplina de deploy e decisões de infraestrutura alinhadas à realidade do negócio.",
        },
      ],
    },
    credibility: {
      ariaLabel: "Indicadores de credibilidade",
      items: [
        "Atuação com times da MasterClass e do PayPal",
        "10+ anos construindo software em produção",
        "Backend, tracking, automação e infraestrutura de dados",
        "Experiência internacional em produto e engenharia",
      ],
    },
    selectedExperience: {
      eyebrow: "Experiência Selecionada",
      title: "Trajetória construída em qualidade enterprise, complexidade de produção e sistemas que realmente importam.",
      description:
        "Alguns contextos representativos do tipo de trabalho em que Samuel é mais forte: backend, infraestrutura de mensuração, confiabilidade e clareza operacional.",
      items: [
        {
          company: "MasterClass",
          role: "Contrato · Full Stack Engineer",
          description:
            "Atuação em backend, dados, APIs, tracking server-side, attribution, privacidade, validação de payload e monitoramento operacional em um ambiente de produção onde qualidade de mensuração tinha peso real.",
        },
        {
          company: "PayPal",
          role: "Software Engineer",
          description:
            "Foco em validação automatizada, CI/CD, estabilidade de staging, load testing, monitoramento e confiança em release dentro de um contexto enterprise.",
        },
        {
          company: "Avenue Code",
          role: "Senior Software Developer",
          description:
            "Entrega de backend e plataforma em sistemas serverless, billing, fluxos de ledger, segurança, automação e documentação técnica para times operando com escala.",
        },
      ],
    },
    services: {
      eyebrow: "Serviços",
      title:
        "Entrega técnica orientada a sistemas de backend com peso real na operação.",
      description:
        "Os melhores projetos estão perto de produto, mensuração, automação e confiabilidade de plataforma.",
      items: [
        {
          title: "Desenvolvimento Backend em Python",
          description:
            "Backends em Python, APIs, integrações e workflows de processamento desenhados para entrega sólida e manutenção de longo prazo.",
          href: "/services/python-backend-development",
          cta: "Ver serviço",
        },
        {
          title: "Tracking e Infraestrutura de Dados",
          description:
            "Tracking server-side, debugging de attribution, arquitetura de eventos e infraestrutura de mensuração em que o time pode confiar.",
          href: "/services/tracking-attribution-data-infrastructure",
          cta: "Ver serviço",
        },
        {
          title: "Automação com IA e Workflow Systems",
          description:
            "Workflows com IA construídos com lógica de backend, integrações e os controles operacionais necessários para uso real em produção.",
          href: "/services/ai-automation-workflow-systems",
          cta: "Ver serviço",
        },
        {
          title: "Cloud Reliability e Platform Engineering",
          description:
            "CI/CD, observabilidade, fortalecimento de plataforma e apoio em cloud para times que precisam de entrega mais estável e mais confiança em runtime.",
          href: "/services/cloud-reliability-platform-engineering",
          cta: "Ver serviço",
        },
      ],
    },
    featuredProject: {
      eyebrow: "Projeto em Destaque",
      title:
        "Um case real do tipo de infraestrutura que afeta diretamente a confiança em receita e mensuração.",
      description:
        "Este exemplo mostra o tipo de trabalho de backend e mensuração em que Samuel costuma entrar para estabilizar fluxos de evento, qualidade de attribution e confiança operacional em produção.",
      kicker: "Case em destaque",
      caseLabel: "Tracking e Attribution",
      caseTitle:
        "Estabilizei fluxos de tracking server-side e attribution para tornar os relatórios de conversão mais confiáveis em toda a stack.",
      columns: [
        {
          title: "Problema",
          description:
            "A stack de mensuração tinha ficado difícil de confiar porque eventos no browser, payloads server-side e lógica de attribution já não estavam consistentes o suficiente para reporting confiável.",
        },
        {
          title: "Solução",
          description:
            "Auditei o fluxo real de eventos, clarifiquei regras de mapeamento e deduplicação, validei comportamento de payload e organizei melhor o caminho técnico entre ação de produto e plataformas downstream.",
        },
        {
          title: "Resultado",
          description:
            "O resultado foi uma camada de mensuração mais limpa, mais visibilidade para debugging e mais confiança nos dados que sustentam decisões de growth e otimização.",
        },
      ],
      snapshotTitle: "Resumo da entrega",
      snapshotItems: [
        "Auditoria e limpeza de tracking server-side",
        "Debugging de attribution e deduplicação",
        "Validação de payload entre ferramentas e ambientes",
        "Caminhos de QA para manter confiança contínua na mensuração",
      ],
      cta: "Ver case",
      href: "/projects/tracking-attribution-infrastructure",
      secondaryCta: "Ver todos os projetos",
    },
    differentiators: {
      eyebrow: "Por Que Trabalhar Comigo",
      title:
        "Parceria técnica sênior para equipes que precisam de sistemas mais fortes e decisões melhores.",
      description:
        "O valor não está só em escrever código, mas em melhorar sistemas que afetam entrega, operação, confiança nos dados e confiabilidade.",
      items: [
        "Visão estratégica de arquitetura",
        "Decisões orientadas ao negócio",
        "Comunicação clara",
        "Padrão de produção desde o início",
        "Escalabilidade pensada desde o dia um",
      ],
    },
    process: {
      eyebrow: "Processo",
      title:
        "Um fluxo de consultoria premium construído para dar clareza e qualidade de execução.",
      description:
        "Estruturado o suficiente para reduzir risco, objetivo o suficiente para manter velocidade.",
      steps: [
        {
          step: "01",
          title: "Diagnóstico",
          description:
            "Alinhamento sobre o problema, as restrições de entrega e o resultado de negócio que a solução precisa sustentar.",
        },
        {
          step: "02",
          title: "Arquitetura",
          description:
            "Definição de um caminho técnico viável, com trade-offs claros, antes do início da implementação.",
        },
        {
          step: "03",
          title: "Execução",
          description:
            "Entrega de backend, integrações, automações e infraestrutura com disciplina técnica de nível sênior.",
        },
        {
          step: "04",
          title: "Otimização",
          description:
            "Ajustes de performance, confiabilidade e fluxo de engenharia a partir do comportamento real da operação.",
        },
      ],
    },
    about: {
      eyebrow: "Sobre",
      title:
        "Backend, automação, tracking e engenharia de plataforma com foco real em entrega.",
      description:
        "Samuel trabalha em problemas de backend, automação, tracking e plataforma nos quais confiabilidade, clareza e qualidade de execução têm impacto direto no negócio.",
      bio:
        "Samuel Diaz é um engenheiro sênior com experiência em arquitetura de backend, design de APIs, integrações, automação, infraestrutura de tracking, sistemas intensivos em dados e plataformas de produção. Seu trabalho é guiado por realidade de produção: manutenção sustentável, observabilidade, clareza operacional e impacto no negócio.",
      points: [
        "Comunicação clara com founders, times de produto, operação e stakeholders técnicos.",
        "Padrões consistentes de confiabilidade, disciplina de entrega e manutenção de longo prazo.",
      ],
      cta: "Sobre Mim",
    },
    contact: {
      eyebrow: "Vamos conversar",
      title:
        "Tem um desafio de backend, tracking, automação ou plataforma que exige profundidade técnica sênior?",
      description:
        "A conversa pode começar pelo sistema, pelo gargalo ou pela restrição de entrega. O objetivo é identificar rápido o caminho técnico certo e avançar com confiança.",
      cta: "Agendar uma Call Estratégica",
      responseTime: "Resposta em até 24 horas",
    },
    footer: { navAriaLabel: "Rodapé", nav: navPt },
  },
};

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function getHomeContent(locale: string): HomeContent {
  return homeContent[isValidLocale(locale) ? locale : defaultLocale];
}

export function getLocalizedPath(locale: Locale) {
  return `https://samdiaz.com.br/${locale}`;
}

export function getLocaleRoute(locale: Locale) {
  return `/${locale}`;
}
