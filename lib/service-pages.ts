import type { Locale } from "@/lib/i18n";

type LinkItem = {
  label: string;
  href: string;
};

type SectionBlock = {
  eyebrow: string;
  title: string;
  description: string;
};

export interface ServicePageContent {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: {
    servicesLabel: string;
    currentLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    highlights: string[];
  };
  problems: SectionBlock & {
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  deliverables: SectionBlock & {
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  useCases: SectionBlock & {
    items: string[];
  };
  process: SectionBlock & {
    steps: Array<{
      step: string;
      title: string;
      description: string;
    }>;
  };
  whySamuel: SectionBlock & {
    items: string[];
  };
  relatedLinks: {
    title: string;
    links: LinkItem[];
  };
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    supportingText: string;
  };
}

const pythonBackendContent: Record<Locale, ServicePageContent> = {
  en: {
    meta: {
      title: "Python Backend Development | Samuel Diaz",
      description:
        "Python backend development for startups and companies that need scalable APIs, automation workflows, integrations, and production-grade systems.",
    },
    breadcrumb: {
      servicesLabel: "Services",
      currentLabel: "Python Backend Development",
    },
    hero: {
      eyebrow: "Python Backend Development",
      title:
        "Python backend development for companies that need systems built to last under real production pressure.",
      description:
        "Samuel Diaz works with startups and companies building Python backends, APIs, integrations, internal platforms, and automation workflows that need to stay maintainable as product, operations, and complexity grow.",
      primaryCta: "Discuss Your Project",
      secondaryCta: "View Projects",
      highlights: [
        "Production-grade Python services",
        "API architecture and integrations",
        "Backend systems shaped by business needs",
      ],
    },
    problems: {
      eyebrow: "Problems This Solves",
      title: "Python backend work matters most when the system is close to product, operations, or revenue.",
      description:
        "These projects usually appear when a company has outgrown fragile implementation and needs a stronger backend foundation.",
      items: [
        {
          title: "A backend that became difficult to extend",
          description:
            "Delivery slows down when core backend logic grows without clear service boundaries, operational visibility, or sustainable structure.",
        },
        {
          title: "Manual operations that should already be automated",
          description:
            "Teams lose time when internal workflows still depend on repetitive tasks that could be handled by backend services, jobs, and queues.",
        },
        {
          title: "Integrations and APIs that create risk instead of confidence",
          description:
            "Weak backend design often shows up through unstable integrations, inconsistent data flows, and more time spent fixing edge cases than shipping.",
        },
      ],
    },
    deliverables: {
      eyebrow: "What Samuel Delivers",
      title: "Python backend delivery with architecture discipline and operational clarity.",
      description:
        "The focus is not just code output. It is backend work that supports cleaner execution for the company over time.",
      items: [
        {
          title: "Backend architecture and service design",
          description:
            "Application structure, service boundaries, API design, and pragmatic architecture decisions shaped around maintainability and growth.",
        },
        {
          title: "APIs, integrations, and internal platforms",
          description:
            "Backend layers that support products, operational tooling, partner integrations, and workflows that need reliable execution.",
        },
        {
          title: "Automation, queues, and production hardening",
          description:
            "Async jobs, processing flows, observability, and runtime improvements that make backend systems more dependable in production.",
        },
      ],
    },
    useCases: {
      eyebrow: "Typical Use Cases",
      title: "Common situations where a senior Python backend partner is most valuable.",
      description:
        "This work is often tied to delivery bottlenecks, system complexity, or the need to stabilize an important backend layer.",
      items: [
        "Building a new backend or API layer for a product or internal platform",
        "Refactoring an existing Python backend that became difficult to maintain",
        "Designing backend integrations with SaaS tools, partners, or data systems",
        "Implementing automation workflows, async processing, or queue-based services",
        "Improving production reliability, monitoring, deployment, and performance",
      ],
    },
    process: {
      eyebrow: "Process",
      title: "A consulting workflow designed to move quickly without creating architectural debt.",
      description:
        "The goal is to keep delivery practical while making sure the system gets stronger, not just bigger.",
      steps: [
        {
          step: "01",
          title: "Technical Discovery",
          description:
            "Review the current backend, delivery goals, business constraints, and the real reason the system needs attention now.",
        },
        {
          step: "02",
          title: "System Design",
          description:
            "Define architecture, boundaries, delivery scope, and the right level of technical change before implementation accelerates.",
        },
        {
          step: "03",
          title: "Implementation",
          description:
            "Build the Python backend, integrations, processing flows, and supporting infrastructure with production standards in mind.",
        },
        {
          step: "04",
          title: "Hardening and Optimization",
          description:
            "Improve reliability, runtime behavior, observability, and operational workflows based on the reality of system usage.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Why Work With Samuel",
      title: "The right backend partner improves both execution speed and technical judgment.",
      description:
        "Samuel is strongest in projects where backend work has strategic weight and the company needs senior-level decision quality.",
      items: [
        "Strong Python/backend judgment built in production environments",
        "Clear technical tradeoffs connected to business context",
        "Experience with APIs, integrations, automation, and system reliability",
        "Comfortable working inside messy or evolving production realities",
        "A good fit for teams that need execution and technical direction together",
      ],
    },
    relatedLinks: {
      title: "Explore related pages",
      links: [
        { label: "Contact", href: "#contact" },
        { label: "Projects", href: "/projects" },
        { label: "Tracking & Data Infrastructure", href: "/services/tracking-attribution-data-infrastructure" },
      ],
    },
    finalCta: {
      eyebrow: "Start the Conversation",
      title: "Need a Python backend that can support growth without creating future drag?",
      description:
        "If the challenge involves APIs, integrations, backend workflows, or production hardening, the next step is a focused technical conversation.",
      primaryCta: "Schedule a Strategy Call",
      supportingText: "Response within 24 hours",
    },
  },
  pt: {
    meta: {
      title: "Desenvolvimento Backend em Python | Samuel Diaz",
      description:
        "Desenvolvimento backend em Python para empresas que precisam de APIs escaláveis, integrações, automações e sistemas preparados para produção.",
    },
    breadcrumb: {
      servicesLabel: "Serviços",
      currentLabel: "Desenvolvimento Backend em Python",
    },
    hero: {
      eyebrow: "Desenvolvimento Backend em Python",
      title:
        "Backend em Python para empresas que precisam de sistemas feitos para sustentar produção de verdade.",
      description:
        "Samuel Diaz atua com startups e empresas que estão construindo backends em Python, APIs, integrações, plataformas internas e workflows de automação que precisam continuar sustentáveis conforme produto, operação e complexidade crescem.",
      primaryCta: "Falar Sobre o Projeto",
      secondaryCta: "Ver Projetos",
      highlights: [
        "Serviços Python prontos para produção",
        "Arquitetura de APIs e integrações",
        "Backend orientado pela realidade do negócio",
      ],
    },
    problems: {
      eyebrow: "Problemas Que Esse Serviço Resolve",
      title: "Backend em Python gera mais valor quando o sistema está perto de produto, operação ou receita.",
      description:
        "Esses projetos normalmente aparecem quando a empresa ultrapassou uma implementação frágil e precisa de uma base técnica melhor.",
      items: [
        {
          title: "Backend que ficou difícil de evoluir",
          description:
            "A entrega desacelera quando a lógica central cresce sem fronteiras claras de serviço, visibilidade operacional ou estrutura sustentável.",
        },
        {
          title: "Operações manuais que já deveriam estar automatizadas",
          description:
            "Times perdem tempo quando fluxos internos ainda dependem de tarefas repetitivas que poderiam estar em serviços, jobs e filas.",
        },
        {
          title: "Integrações e APIs que geram risco em vez de confiança",
          description:
            "Arquitetura fraca de backend costuma aparecer em integrações instáveis, fluxos de dados inconsistentes e mais tempo corrigindo edge cases do que entregando valor.",
        },
      ],
    },
    deliverables: {
      eyebrow: "O Que Samuel Entrega",
      title: "Entrega de backend em Python com disciplina de arquitetura e clareza operacional.",
      description:
        "O foco não está só em escrever código. Está em fortalecer o backend de um jeito que melhore a execução da empresa ao longo do tempo.",
      items: [
        {
          title: "Arquitetura de backend e desenho de serviços",
          description:
            "Estrutura da aplicação, fronteiras entre serviços, desenho de APIs e decisões pragmáticas de arquitetura voltadas para manutenção e crescimento.",
        },
        {
          title: "APIs, integrações e plataformas internas",
          description:
            "Camadas de backend que suportam produto, ferramentas operacionais, integrações com parceiros e fluxos que precisam de execução confiável.",
        },
        {
          title: "Automação, filas e fortalecimento de produção",
          description:
            "Jobs assíncronos, fluxos de processamento, observabilidade e melhorias de runtime que tornam o sistema mais confiável em produção.",
        },
      ],
    },
    useCases: {
      eyebrow: "Casos de Uso Comuns",
      title: "Situações em que um parceiro sênior de backend em Python costuma gerar mais valor.",
      description:
        "Esse trabalho geralmente aparece junto com gargalos de entrega, aumento de complexidade ou necessidade de estabilizar uma camada importante do sistema.",
      items: [
        "Construção de um novo backend ou camada de APIs para produto ou plataforma interna",
        "Refatoração de um backend em Python que ficou difícil de manter",
        "Desenho de integrações de backend com SaaS, parceiros ou sistemas de dados",
        "Implementação de workflows de automação, processamento assíncrono ou serviços com filas",
        "Melhoria de confiabilidade, monitoramento, deploy e performance em produção",
      ],
    },
    process: {
      eyebrow: "Processo",
      title: "Um fluxo de consultoria pensado para avançar rápido sem criar dívida de arquitetura.",
      description:
        "A ideia é manter a entrega prática, mas garantir que o sistema fique mais forte, e não apenas maior.",
      steps: [
        {
          step: "01",
          title: "Diagnóstico Técnico",
          description:
            "Entendimento do backend atual, objetivos de entrega, restrições de negócio e do motivo real pelo qual esse sistema precisa de atenção agora.",
        },
        {
          step: "02",
          title: "Desenho da Solução",
          description:
            "Definição de arquitetura, fronteiras, escopo de entrega e do nível correto de mudança técnica antes da implementação acelerar.",
        },
        {
          step: "03",
          title: "Execução",
          description:
            "Construção do backend em Python, integrações, fluxos de processamento e infraestrutura de apoio com padrão de produção.",
        },
        {
          step: "04",
          title: "Estabilização e Otimização",
          description:
            "Melhorias em confiabilidade, comportamento de runtime, observabilidade e fluxos operacionais com base no uso real do sistema.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Por Que Trabalhar Com Samuel",
      title: "O parceiro certo de backend melhora tanto a velocidade de execução quanto a qualidade das decisões.",
      description:
        "Samuel é mais forte em projetos nos quais o backend tem peso estratégico e a empresa precisa de julgamento técnico sênior.",
      items: [
        "Julgamento forte de Python/backend construído em ambientes de produção",
        "Trade-offs técnicos conectados ao contexto de negócio",
        "Experiência com APIs, integrações, automação e confiabilidade",
        "Conforto para trabalhar em sistemas bagunçados ou em evolução",
        "Bom encaixe para times que precisam de execução junto com direção técnica",
      ],
    },
    relatedLinks: {
      title: "Explore páginas relacionadas",
      links: [
        { label: "Contato", href: "#contact" },
        { label: "Projetos", href: "/projects" },
        { label: "Tracking, Attribution e Infraestrutura de Dados", href: "/services/tracking-attribution-data-infrastructure" },
      ],
    },
    finalCta: {
      eyebrow: "Iniciar a Conversa",
      title: "Precisa de um backend em Python que acompanhe o crescimento sem virar arrasto técnico depois?",
      description:
        "Se o desafio envolve APIs, integrações, workflows de backend ou fortalecimento de produção, o próximo passo é uma conversa técnica objetiva.",
      primaryCta: "Agendar uma Call Estratégica",
      supportingText: "Resposta em até 24 horas",
    },
  },
};

const trackingDataContent: Record<Locale, ServicePageContent> = {
  en: {
    meta: {
      title: "Tracking, Attribution & Data Infrastructure | Samuel Diaz",
      description:
        "Server-side tracking, attribution debugging, data infrastructure, and privacy-aware event architecture for companies that need reliable measurement.",
    },
    breadcrumb: {
      servicesLabel: "Services",
      currentLabel: "Tracking, Attribution & Data Infrastructure",
    },
    hero: {
      eyebrow: "Tracking, Attribution & Data Infrastructure",
      title:
        "Tracking and data infrastructure for companies that need reliable measurement, not guesswork.",
      description:
        "Samuel Diaz helps companies design and stabilize tracking, attribution, server-side event pipelines, and data infrastructure across product, marketing, and operational systems. This is especially valuable when the business depends on conversion data, privacy-aware implementation, and clear debugging of what is actually firing in production.",
      primaryCta: "Discuss Your Tracking Setup",
      secondaryCta: "View Projects",
      highlights: [
        "Server-side tracking and event architecture",
        "Attribution debugging across platforms",
        "Privacy-aware implementation and audit support",
      ],
    },
    problems: {
      eyebrow: "Problems This Solves",
      title: "Tracking problems are rarely just analytics problems. They are infrastructure problems.",
      description:
        "When measurement breaks, the company loses confidence in reporting, marketing performance, and operational decision-making.",
      items: [
        {
          title: "Inconsistent attribution and missing conversion data",
          description:
            "If events are duplicated, dropped, or mapped inconsistently across platforms, teams start optimizing against noise instead of reality.",
        },
        {
          title: "Server-side tracking that was implemented partially or incorrectly",
          description:
            "Many tracking setups look correct on paper but break under real traffic, consent conditions, or edge cases across tools like GTM Server-Side, Meta CAPI, and GA4.",
        },
        {
          title: "Privacy, consent, and payload behavior that no one fully trusts",
          description:
            "Companies need more than tags installed. They need confidence that payloads, consent handling, and event flows match the actual tracking spec.",
        },
      ],
    },
    deliverables: {
      eyebrow: "What Samuel Delivers",
      title: "Tracking and data work with backend rigor, not tag-manager improvisation.",
      description:
        "The strongest engagements combine event architecture, payload validation, infrastructure understanding, and production debugging.",
      items: [
        {
          title: "Server-side tracking and event infrastructure",
          description:
            "GA4, GTM web/server-side, Meta CAPI, Segment, Google Ads, TikTok, LinkedIn, Bing, Floodlight, and backend event pipelines designed for cleaner data flow.",
        },
        {
          title: "Attribution, deduplication, and payload debugging",
          description:
            "Investigation and stabilization of tracking behavior across browser, server, ad platforms, UTMs, event matching, and real-world payload discrepancies.",
        },
        {
          title: "Privacy-aware implementation and monitoring",
          description:
            "Consent-aware setup, tracking audits, payload validation, QA, and operational monitoring so teams can trust what is firing in production.",
        },
      ],
    },
    useCases: {
      eyebrow: "Typical Use Cases",
      title: "Where this kind of engineering support creates immediate leverage.",
      description:
        "This work is most valuable when measurement is operationally important and the current implementation feels fragile or opaque.",
      items: [
        "Migrating to server-side tracking or cleaning up a partially implemented setup",
        "Debugging broken attribution across GA4, Meta, Google Ads, TikTok, LinkedIn, or Segment",
        "Auditing tracking specs against what is actually sent in browser and server payloads",
        "Building cleaner event architecture between product, marketing, and backend systems",
        "Improving trust in measurement before scaling paid acquisition or experimentation",
      ],
    },
    process: {
      eyebrow: "Process",
      title: "A practical approach to tracking work that starts with reality, not assumptions.",
      description:
        "The goal is to verify what is happening in production, identify the points of failure, and implement a cleaner measurement path.",
      steps: [
        {
          step: "01",
          title: "Audit and Diagnosis",
          description:
            "Review the current stack, tracking spec, event mappings, platform behavior, and the practical business questions the setup needs to answer.",
        },
        {
          step: "02",
          title: "Architecture and Mapping",
          description:
            "Define the correct event flow, server-side behavior, deduplication rules, attribution model touchpoints, and implementation priorities.",
        },
        {
          step: "03",
          title: "Implementation and Validation",
          description:
            "Apply the tracking changes, validate payloads, test consent behavior, and compare expected versus actual event data across platforms.",
        },
        {
          step: "04",
          title: "Monitoring and QA",
          description:
            "Add QA checks, debugging workflows, and operational visibility so the tracking setup stays trustworthy after release.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Why Work With Samuel",
      title: "This work sits between backend, data, marketing, and privacy. That blend is exactly where Samuel is strongest.",
      description:
        "Few engineers combine production backend depth with hands-on experience in tracking, attribution, and payload-level debugging across enterprise tooling.",
      items: [
        "Hands-on experience with server-side tracking and attribution infrastructure",
        "Comfort debugging real payloads, event mismatches, and production behavior",
        "A backend and systems mindset instead of a tag-only implementation approach",
        "Strong fit for teams that need trust in data before scaling spend or changing systems",
        "Experience with privacy-aware implementations and operational QA",
      ],
    },
    relatedLinks: {
      title: "Explore related pages",
      links: [
        { label: "Contact", href: "#contact" },
        { label: "Projects", href: "/projects" },
        { label: "Python Backend Development", href: "/services/python-backend-development" },
      ],
    },
    finalCta: {
      eyebrow: "Start the Conversation",
      title: "Need a cleaner tracking setup, better attribution, or more confidence in your event data?",
      description:
        "If the business depends on measurement, server-side events, or conversion reporting, the next step is to review the current setup and identify where trust is breaking down.",
      primaryCta: "Schedule a Strategy Call",
      supportingText: "Response within 24 hours",
    },
  },
  pt: {
    meta: {
      title: "Tracking, Attribution e Infraestrutura de Dados | Samuel Diaz",
      description:
        "Tracking server-side, debugging de attribution, infraestrutura de dados e arquitetura de eventos com privacidade para empresas que precisam confiar na mensuração.",
    },
    breadcrumb: {
      servicesLabel: "Serviços",
      currentLabel: "Tracking, Attribution e Infraestrutura de Dados",
    },
    hero: {
      eyebrow: "Tracking, Attribution e Infraestrutura de Dados",
      title:
        "Infraestrutura de tracking e dados para empresas que precisam confiar na mensuração, e não trabalhar no escuro.",
      description:
        "Samuel Diaz ajuda empresas a desenhar e estabilizar tracking, attribution, pipelines server-side de eventos e infraestrutura de dados entre produto, marketing e operação. Isso gera mais valor quando o negócio depende de dados de conversão, implementação com privacidade e debugging claro do que realmente está disparando em produção.",
      primaryCta: "Falar Sobre o Tracking",
      secondaryCta: "Ver Projetos",
      highlights: [
        "Tracking server-side e arquitetura de eventos",
        "Debugging de attribution entre plataformas",
        "Implementação com privacidade e suporte de auditoria",
      ],
    },
    problems: {
      eyebrow: "Problemas Que Esse Serviço Resolve",
      title: "Problemas de tracking raramente são só problemas de analytics. Eles são problemas de infraestrutura.",
      description:
        "Quando a mensuração quebra, a empresa perde confiança em relatório, performance de mídia e tomada de decisão operacional.",
      items: [
        {
          title: "Attribution inconsistente e dados de conversão faltando",
          description:
            "Quando eventos são duplicados, perdidos ou mapeados de forma inconsistente entre plataformas, os times passam a otimizar em cima de ruído, e não da realidade.",
        },
        {
          title: "Tracking server-side implementado de forma parcial ou incorreta",
          description:
            "Muitas implementações parecem corretas no papel, mas quebram com tráfego real, regras de consentimento ou edge cases entre GTM Server-Side, Meta CAPI e GA4.",
        },
        {
          title: "Privacidade, consentimento e payloads que ninguém confia totalmente",
          description:
            "Não basta instalar tags. É preciso ter confiança de que payloads, consentimento e fluxo de eventos batem com a especificação real de tracking.",
        },
      ],
    },
    deliverables: {
      eyebrow: "O Que Samuel Entrega",
      title: "Trabalho de tracking e dados com rigor de backend, não improviso de tag manager.",
      description:
        "Os melhores projetos combinam arquitetura de eventos, validação de payload, entendimento de infraestrutura e debugging em produção.",
      items: [
        {
          title: "Tracking server-side e infraestrutura de eventos",
          description:
            "GA4, GTM web/server-side, Meta CAPI, Segment, Google Ads, TikTok, LinkedIn, Bing, Floodlight e pipelines de eventos desenhados para um fluxo de dados mais limpo.",
        },
        {
          title: "Attribution, deduplicação e debugging de payloads",
          description:
            "Investigação e estabilização do comportamento de tracking entre browser, server, plataformas de mídia, UTMs, matching de eventos e discrepâncias reais de payload.",
        },
        {
          title: "Implementação com privacidade e monitoramento",
          description:
            "Configuração orientada por consentimento, auditorias de tracking, validação de payload, QA e monitoramento para que o time confie no que está disparando em produção.",
        },
      ],
    },
    useCases: {
      eyebrow: "Casos de Uso Comuns",
      title: "Onde esse tipo de suporte técnico gera alavancagem imediata.",
      description:
        "Esse trabalho é mais valioso quando a mensuração é importante para a operação e a implementação atual parece frágil ou opaca.",
      items: [
        "Migrar para tracking server-side ou limpar uma implementação feita pela metade",
        "Debugar attribution quebrado entre GA4, Meta, Google Ads, TikTok, LinkedIn ou Segment",
        "Auditar especificação de tracking versus o que realmente está sendo enviado em browser e server",
        "Construir uma arquitetura de eventos mais limpa entre produto, marketing e backend",
        "Aumentar a confiança na mensuração antes de escalar mídia paga ou experimentação",
      ],
    },
    process: {
      eyebrow: "Processo",
      title: "Uma abordagem prática para tracking que começa pela realidade, não por suposição.",
      description:
        "O objetivo é verificar o que acontece em produção, identificar os pontos de quebra e implementar um caminho de mensuração mais limpo.",
      steps: [
        {
          step: "01",
          title: "Auditoria e Diagnóstico",
          description:
            "Revisão da stack atual, especificação de tracking, mapeamento de eventos, comportamento das plataformas e das perguntas de negócio que a implementação precisa responder.",
        },
        {
          step: "02",
          title: "Arquitetura e Mapeamento",
          description:
            "Definição do fluxo correto de eventos, comportamento server-side, regras de deduplicação, pontos de attribution e prioridades de implementação.",
        },
        {
          step: "03",
          title: "Implementação e Validação",
          description:
            "Aplicação das mudanças, validação de payloads, testes de consentimento e comparação entre o evento esperado e o dado efetivamente recebido pelas plataformas.",
        },
        {
          step: "04",
          title: "Monitoramento e QA",
          description:
            "Criação de checks de QA, workflows de debugging e visibilidade operacional para manter o setup confiável depois do go-live.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Por Que Trabalhar Com Samuel",
      title: "Esse trabalho fica entre backend, dados, marketing e privacidade. É exatamente aí que Samuel é mais forte.",
      description:
        "Poucos engenheiros combinam profundidade real de backend com experiência prática em tracking, attribution e debugging de payload em ferramentas enterprise.",
      items: [
        "Experiência prática com tracking server-side e infraestrutura de attribution",
        "Conforto para debugar payloads reais, mismatches de evento e comportamento em produção",
        "Mentalidade de backend e sistemas, e não uma abordagem limitada a tags",
        "Bom encaixe para times que precisam confiar nos dados antes de escalar mídia ou trocar sistemas",
        "Experiência com implementações orientadas por privacidade e QA operacional",
      ],
    },
    relatedLinks: {
      title: "Explore páginas relacionadas",
      links: [
        { label: "Contato", href: "#contact" },
        { label: "Projetos", href: "/projects" },
        { label: "Desenvolvimento Backend em Python", href: "/services/python-backend-development" },
      ],
    },
    finalCta: {
      eyebrow: "Iniciar a Conversa",
      title: "Precisa de um setup de tracking mais limpo, attribution mais confiável ou mais segurança nos dados de eventos?",
      description:
        "Se o negócio depende de mensuração, eventos server-side ou relatórios de conversão, o próximo passo é revisar o setup atual e identificar onde a confiança está quebrando.",
      primaryCta: "Agendar uma Call Estratégica",
      supportingText: "Resposta em até 24 horas",
    },
  },
};

const aiAutomationContent: Record<Locale, ServicePageContent> = {
  en: {
    meta: {
      title: "AI Automation & Workflow Systems | Samuel Diaz",
      description:
        "AI automation and workflow systems for companies that need reliable internal operations, integrations, and human-in-the-loop processes.",
    },
    breadcrumb: {
      servicesLabel: "Services",
      currentLabel: "AI Automation & Workflow Systems",
    },
    hero: {
      eyebrow: "AI Automation & Workflow Systems",
      title:
        "AI automation for companies that need useful systems, not fragile demos.",
      description:
        "Samuel Diaz designs and implements workflow systems that combine backend logic, AI assistance, integrations, and operational structure. The goal is to reduce repetitive work, improve execution speed, and create automation that teams can actually trust in production.",
      primaryCta: "Discuss Your Workflow",
      secondaryCta: "View Projects",
      highlights: [
        "AI-assisted operational workflows",
        "Backend-driven automation logic",
        "Human-in-the-loop systems with production discipline",
      ],
    },
    problems: {
      eyebrow: "Problems This Solves",
      title: "Automation creates value when it removes operational drag without adding new risk.",
      description:
        "The strongest projects start with a workflow that is too manual, too slow, too inconsistent, or too dependent on people stitching systems together.",
      items: [
        {
          title: "High-friction internal workflows",
          description:
            "Teams lose leverage when important recurring work still depends on manual steps, copy-paste operations, or constant follow-up across tools.",
        },
        {
          title: "AI experiments that never became reliable operations",
          description:
            "A lot of teams test AI quickly but do not turn it into a system with proper controls, integrations, fallback behavior, and operational clarity.",
        },
        {
          title: "Processes spread across tools without a real backend layer",
          description:
            "When workflows depend on disconnected tools instead of clear orchestration, execution becomes harder to trust and harder to scale.",
        },
      ],
    },
    deliverables: {
      eyebrow: "What Samuel Delivers",
      title: "Workflow automation shaped by backend structure, not prompt-only improvisation.",
      description:
        "This work combines AI where it is useful with service design, integrations, monitoring, and clear operational ownership.",
      items: [
        {
          title: "Workflow architecture and orchestration",
          description:
            "Design of the system logic, decision paths, integrations, and execution flow needed to support real operational use.",
        },
        {
          title: "AI-assisted processing with control points",
          description:
            "Use of LLM-powered steps for classification, drafting, extraction, triage, or reasoning inside a workflow that still has guardrails and business structure.",
        },
        {
          title: "Operational integration and hardening",
          description:
            "Connection to internal tools, APIs, queues, and notification systems so the automation works as part of the company's actual process.",
        },
      ],
    },
    useCases: {
      eyebrow: "Typical Use Cases",
      title: "Where AI automation tends to produce real business leverage.",
      description:
        "These projects are strongest when they support operations, delivery, internal tooling, or recurring high-volume work.",
      items: [
        "Internal workflows that need routing, triage, enrichment, or decision support",
        "AI-assisted operations for support, growth, content, or data handling",
        "Human-in-the-loop systems where speed matters but oversight still matters too",
        "Backend workflows that combine APIs, queue-based processing, and AI-powered steps",
        "Operational automations that need to be auditable, maintainable, and easy to refine",
      ],
    },
    process: {
      eyebrow: "Process",
      title: "Automation work should start with workflow clarity before model choices.",
      description:
        "The goal is to define what the system needs to do, where AI actually helps, and how reliability is maintained once the workflow is live.",
      steps: [
        {
          step: "01",
          title: "Workflow Discovery",
          description:
            "Map the current process, bottlenecks, exceptions, and the places where AI or automation can improve leverage.",
        },
        {
          step: "02",
          title: "System Design",
          description:
            "Define orchestration, model touchpoints, integrations, control logic, and how humans stay involved where needed.",
        },
        {
          step: "03",
          title: "Implementation",
          description:
            "Build the backend workflow, integrate the relevant tools, and shape the automation around actual production usage.",
        },
        {
          step: "04",
          title: "Validation and Refinement",
          description:
            "Improve quality, prompts, fallback behavior, and operational visibility based on real outcomes from the workflow.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Why Work With Samuel",
      title: "The strongest automation work comes from treating AI as part of a system, not as a shortcut.",
      description:
        "Samuel is a strong fit when the company needs both implementation depth and technical judgment around how an automation should behave in practice.",
      items: [
        "Backend-first thinking around automation and reliability",
        "Good fit for workflows that need AI plus integrations, APIs, and operational structure",
        "Focus on systems teams can trust after launch, not only prototypes",
        "Clear tradeoffs between automation speed, accuracy, and human oversight",
        "Useful for companies that need strategic help as well as execution",
      ],
    },
    relatedLinks: {
      title: "Explore related pages",
      links: [
        { label: "Contact", href: "#contact" },
        { label: "Projects", href: "/projects" },
        { label: "Python Backend Development", href: "/services/python-backend-development" },
      ],
    },
    finalCta: {
      eyebrow: "Start the Conversation",
      title: "Need automation that actually supports operations instead of creating another fragile layer?",
      description:
        "If the workflow involves repetitive internal work, AI-assisted decision steps, or backend orchestration, the next step is to map the process and design it properly.",
      primaryCta: "Schedule a Strategy Call",
      supportingText: "Response within 24 hours",
    },
  },
  pt: {
    meta: {
      title: "Automação com IA e Workflow Systems | Samuel Diaz",
      description:
        "Automação com IA e sistemas de workflow para empresas que precisam reduzir atrito operacional com confiabilidade, integrações e controle.",
    },
    breadcrumb: {
      servicesLabel: "Serviços",
      currentLabel: "Automação com IA e Workflow Systems",
    },
    hero: {
      eyebrow: "Automação com IA e Workflow Systems",
      title:
        "Automação com IA para empresas que precisam de sistemas úteis, e não demos frágeis.",
      description:
        "Samuel Diaz desenha e implementa workflows que combinam lógica de backend, assistência por IA, integrações e estrutura operacional. O objetivo é reduzir trabalho repetitivo, acelerar a execução e criar automações em que o time realmente consiga confiar em produção.",
      primaryCta: "Falar Sobre o Workflow",
      secondaryCta: "Ver Projetos",
      highlights: [
        "Workflows operacionais com apoio de IA",
        "Lógica de automação guiada por backend",
        "Sistemas com human-in-the-loop e disciplina de produção",
      ],
    },
    problems: {
      eyebrow: "Problemas Que Esse Serviço Resolve",
      title: "Automação gera valor quando remove atrito operacional sem criar risco novo.",
      description:
        "Os melhores projetos começam com um workflow manual demais, lento demais, inconsistente demais ou dependente de pessoas costurando ferramentas.",
      items: [
        {
          title: "Workflows internos com atrito alto",
          description:
            "Times perdem alavancagem quando atividades recorrentes ainda dependem de etapas manuais, operações de copiar e colar ou follow-up constante entre ferramentas.",
        },
        {
          title: "Experimentos com IA que nunca viraram operação confiável",
          description:
            "Muitos times testam IA rápido, mas não transformam isso em um sistema com controles, integrações, fallback e clareza operacional.",
        },
        {
          title: "Processos espalhados em várias ferramentas sem uma camada real de backend",
          description:
            "Quando os workflows dependem de ferramentas desconectadas em vez de orquestração clara, a execução fica mais difícil de confiar e mais difícil de escalar.",
        },
      ],
    },
    deliverables: {
      eyebrow: "O Que Samuel Entrega",
      title: "Automação de workflow desenhada com estrutura de backend, e não improviso só de prompt.",
      description:
        "Esse trabalho combina IA onde ela ajuda de verdade com desenho de serviços, integrações, monitoramento e ownership operacional.",
      items: [
        {
          title: "Arquitetura e orquestração de workflow",
          description:
            "Desenho da lógica do sistema, caminhos de decisão, integrações e fluxo de execução necessários para uso operacional real.",
        },
        {
          title: "Processamento assistido por IA com pontos de controle",
          description:
            "Uso de etapas com LLM para classificação, triagem, extração, rascunho ou raciocínio dentro de um workflow que continua tendo guardrails e estrutura de negócio.",
        },
        {
          title: "Integração operacional e fortalecimento",
          description:
            "Conexão com ferramentas internas, APIs, filas e notificações para que a automação funcione dentro do processo real da empresa.",
        },
      ],
    },
    useCases: {
      eyebrow: "Casos de Uso Comuns",
      title: "Onde automação com IA tende a produzir alavancagem real para o negócio.",
      description:
        "Esses projetos ficam mais fortes quando apoiam operação, entrega, tooling interno ou trabalho recorrente de maior volume.",
      items: [
        "Workflows internos que precisam de roteamento, triagem, enriquecimento ou apoio à decisão",
        "Operações assistidas por IA em suporte, growth, conteúdo ou tratamento de dados",
        "Sistemas com human-in-the-loop em que velocidade importa, mas supervisão também",
        "Workflows de backend que combinam APIs, processamento em fila e etapas com IA",
        "Automações operacionais que precisam ser auditáveis, sustentáveis e fáceis de evoluir",
      ],
    },
    process: {
      eyebrow: "Processo",
      title: "Trabalho de automação precisa começar por clareza de workflow antes da escolha de modelo.",
      description:
        "A meta é definir o que o sistema precisa fazer, onde a IA realmente ajuda e como a confiabilidade será mantida quando o workflow estiver rodando.",
      steps: [
        {
          step: "01",
          title: "Mapeamento do Workflow",
          description:
            "Entender processo atual, gargalos, exceções e os pontos em que automação ou IA podem gerar mais alavancagem.",
        },
        {
          step: "02",
          title: "Desenho do Sistema",
          description:
            "Definir orquestração, pontos de contato com modelos, integrações, lógica de controle e como humanos entram quando necessário.",
        },
        {
          step: "03",
          title: "Implementação",
          description:
            "Construir o workflow de backend, integrar as ferramentas certas e moldar a automação ao uso real em produção.",
        },
        {
          step: "04",
          title: "Validação e Refinamento",
          description:
            "Ajustar qualidade, prompts, fallback e visibilidade operacional com base no comportamento real do workflow.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Por Que Trabalhar Com Samuel",
      title: "Os melhores projetos de automação tratam IA como parte de um sistema, e não como atalho.",
      description:
        "Samuel gera mais valor quando a empresa precisa tanto de profundidade de implementação quanto de julgamento técnico sobre como a automação deve se comportar na prática.",
      items: [
        "Mentalidade de backend aplicada à automação e confiabilidade",
        "Bom encaixe para workflows que exigem IA junto com integrações, APIs e estrutura operacional",
        "Foco em sistemas em que o time pode confiar depois do go-live, e não só em protótipos",
        "Trade-offs claros entre velocidade, acurácia e supervisão humana",
        "Útil para empresas que precisam de ajuda estratégica junto com execução",
      ],
    },
    relatedLinks: {
      title: "Explore páginas relacionadas",
      links: [
        { label: "Contato", href: "#contact" },
        { label: "Projetos", href: "/projects" },
        { label: "Desenvolvimento Backend em Python", href: "/services/python-backend-development" },
      ],
    },
    finalCta: {
      eyebrow: "Iniciar a Conversa",
      title: "Precisa de automação que realmente apoie a operação em vez de criar mais uma camada frágil?",
      description:
        "Se o workflow envolve trabalho interno repetitivo, etapas assistidas por IA ou orquestração em backend, o próximo passo é mapear o processo e desenhá-lo direito.",
      primaryCta: "Agendar uma Call Estratégica",
      supportingText: "Resposta em até 24 horas",
    },
  },
};

const cloudReliabilityContent: Record<Locale, ServicePageContent> = {
  en: {
    meta: {
      title: "Cloud Reliability & Platform Engineering | Samuel Diaz",
      description:
        "Cloud reliability, platform engineering, CI/CD, observability, and production hardening for teams that need steadier delivery and stronger systems.",
    },
    breadcrumb: {
      servicesLabel: "Services",
      currentLabel: "Cloud Reliability & Platform Engineering",
    },
    hero: {
      eyebrow: "Cloud Reliability & Platform Engineering",
      title:
        "Cloud and platform engineering for teams that need stronger production confidence.",
      description:
        "Samuel Diaz helps companies improve release quality, runtime reliability, observability, and platform workflows across cloud and production environments. This is the kind of work that matters when systems are already important and instability is starting to slow the business down.",
      primaryCta: "Discuss Your Platform",
      secondaryCta: "View Projects",
      highlights: [
        "Production hardening and reliability",
        "CI/CD and operational visibility",
        "Platform support aligned to delivery realities",
      ],
    },
    problems: {
      eyebrow: "Problems This Solves",
      title: "Platform work matters most when instability starts costing the team real speed.",
      description:
        "These engagements usually begin when delivery is getting heavier, staging is unreliable, or cloud infrastructure is no longer giving enough confidence.",
      items: [
        {
          title: "Release workflows that feel too fragile",
          description:
            "When environments are unstable and validation paths are weak, every release carries more operational stress than it should.",
        },
        {
          title: "Systems without enough visibility in production",
          description:
            "Teams lose time when monitoring is shallow, notifications are noisy, and runtime issues are discovered too late.",
        },
        {
          title: "Cloud infrastructure that works, but not with enough clarity",
          description:
            "A platform can be technically running and still create drag if scaling, deployments, queueing, or permissions are hard to reason about.",
        },
      ],
    },
    deliverables: {
      eyebrow: "What Samuel Delivers",
      title: "Cloud and platform work focused on operational clarity, not infrastructure theater.",
      description:
        "The goal is to improve the reliability of the environments and workflows teams depend on to ship and operate confidently.",
      items: [
        {
          title: "Platform hardening and runtime improvement",
          description:
            "Strengthen system behavior through better validation, clearer boundaries, and more dependable runtime support around key flows.",
        },
        {
          title: "CI/CD, monitoring, and release confidence",
          description:
            "Improve pipelines, release checks, notifications, and observability so the team can detect issues sooner and ship with more confidence.",
        },
        {
          title: "Cloud architecture support",
          description:
            "Pragmatic help across serverless services, containers, permissions, queues, event-driven systems, and the infrastructure behind production delivery.",
        },
      ],
    },
    useCases: {
      eyebrow: "Typical Use Cases",
      title: "Where senior platform engineering tends to create immediate leverage.",
      description:
        "This work is usually most valuable when the system already matters and the team needs more confidence, not more tooling for its own sake.",
      items: [
        "Stabilizing staging or pre-production environments before releases",
        "Improving CI/CD pipelines and operational checks around deployment quality",
        "Strengthening observability, alerting, and runtime debugging workflows",
        "Supporting cloud migration, serverless systems, or event-driven backend operations",
        "Reducing production risk in systems that are becoming more important to the business",
      ],
    },
    process: {
      eyebrow: "Process",
      title: "Platform engineering should reduce operational stress, not increase complexity.",
      description:
        "The work starts with the actual points of instability and then improves the technical path around release, runtime, and cloud behavior.",
      steps: [
        {
          step: "01",
          title: "Environment Review",
          description:
            "Assess the current platform, deployment workflows, observability gaps, and the specific places where confidence is breaking down.",
        },
        {
          step: "02",
          title: "Reliability Design",
          description:
            "Define the practical improvements around validation, monitoring, infrastructure behavior, and team workflows.",
        },
        {
          step: "03",
          title: "Implementation",
          description:
            "Apply the changes across CI/CD, monitoring, runtime support, or cloud services with a focus on practical delivery value.",
        },
        {
          step: "04",
          title: "Hardening",
          description:
            "Refine release behavior, alerts, and system visibility based on what the platform is doing in real production conditions.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Why Work With Samuel",
      title: "Strong platform work comes from understanding how delivery and operations behave under real pressure.",
      description:
        "Samuel is a strong fit when the team needs someone who can improve technical confidence without adding unnecessary ceremony.",
      items: [
        "Pragmatic cloud and platform judgment tied to delivery needs",
        "Experience across CI/CD, observability, staging stability, and runtime reliability",
        "Good fit for companies that need steadier systems rather than bigger infrastructure",
        "Comfort working across backend, test automation, and operational workflows",
        "Senior-level communication around tradeoffs, risk, and implementation priority",
      ],
    },
    relatedLinks: {
      title: "Explore related pages",
      links: [
        { label: "Contact", href: "#contact" },
        { label: "Projects", href: "/projects" },
        { label: "Tracking & Data Infrastructure", href: "/services/tracking-attribution-data-infrastructure" },
      ],
    },
    finalCta: {
      eyebrow: "Start the Conversation",
      title: "If delivery confidence is dropping, the right platform work can remove a surprising amount of drag.",
      description:
        "The best next step is to review the environment, the release path, and the points where the team no longer trusts the system enough.",
      primaryCta: "Schedule a Strategy Call",
      supportingText: "Response within 24 hours",
    },
  },
  pt: {
    meta: {
      title: "Cloud Reliability e Platform Engineering | Samuel Diaz",
      description:
        "Cloud reliability, platform engineering, CI/CD, observabilidade e fortalecimento de produção para times que precisam de entrega mais estável.",
    },
    breadcrumb: {
      servicesLabel: "Serviços",
      currentLabel: "Cloud Reliability e Platform Engineering",
    },
    hero: {
      eyebrow: "Cloud Reliability e Platform Engineering",
      title:
        "Cloud e engenharia de plataforma para times que precisam de mais confiança em produção.",
      description:
        "Samuel Diaz ajuda empresas a melhorar qualidade de release, confiabilidade em runtime, observabilidade e workflows de plataforma em ambientes cloud e de produção. Esse é o tipo de trabalho que importa quando o sistema já é relevante e a instabilidade começa a desacelerar o negócio.",
      primaryCta: "Falar Sobre a Plataforma",
      secondaryCta: "Ver Projetos",
      highlights: [
        "Fortalecimento de produção e confiabilidade",
        "CI/CD e visibilidade operacional",
        "Apoio de plataforma alinhado à realidade de entrega",
      ],
    },
    problems: {
      eyebrow: "Problemas Que Esse Serviço Resolve",
      title: "Trabalho de plataforma gera mais valor quando a instabilidade começa a custar velocidade real ao time.",
      description:
        "Esses projetos normalmente começam quando a entrega fica mais pesada, staging deixa de ser confiável ou a infraestrutura em cloud já não transmite segurança suficiente.",
      items: [
        {
          title: "Workflows de release frágeis demais",
          description:
            "Quando ambientes são instáveis e os caminhos de validação são fracos, cada release carrega mais estresse operacional do que deveria.",
        },
        {
          title: "Sistemas com visibilidade insuficiente em produção",
          description:
            "Times perdem tempo quando o monitoramento é raso, os alertas são ruidosos e os problemas de runtime aparecem tarde demais.",
        },
        {
          title: "Infraestrutura em cloud que funciona, mas sem clareza suficiente",
          description:
            "A plataforma pode estar tecnicamente no ar e ainda assim gerar atrito se escala, deploy, filas ou permissões são difíceis de entender.",
        },
      ],
    },
    deliverables: {
      eyebrow: "O Que Samuel Entrega",
      title: "Cloud e plataforma com foco em clareza operacional, e não teatro de infraestrutura.",
      description:
        "A meta é melhorar a confiabilidade dos ambientes e workflows dos quais o time depende para entregar e operar com segurança.",
      items: [
        {
          title: "Fortalecimento de plataforma e melhoria de runtime",
          description:
            "Melhorar comportamento do sistema com validação mais forte, fronteiras mais claras e suporte de runtime mais confiável em fluxos importantes.",
        },
        {
          title: "CI/CD, monitoramento e confiança em release",
          description:
            "Aprimorar pipelines, checks de release, notificações e observabilidade para que o time detecte problemas antes e publique com mais confiança.",
        },
        {
          title: "Apoio de arquitetura em cloud",
          description:
            "Ajuda pragmática em serverless, containers, permissões, filas, sistemas orientados a eventos e a infraestrutura por trás da entrega em produção.",
        },
      ],
    },
    useCases: {
      eyebrow: "Casos de Uso Comuns",
      title: "Onde engenharia de plataforma sênior costuma gerar alavancagem imediata.",
      description:
        "Esse trabalho tende a ser mais valioso quando o sistema já importa e o time precisa de mais confiança, e não de mais ferramentas por si só.",
      items: [
        "Estabilizar staging ou pré-produção antes de releases importantes",
        "Melhorar pipelines de CI/CD e checks operacionais ligados à qualidade de deploy",
        "Fortalecer observabilidade, alertas e workflows de debugging em runtime",
        "Apoiar migração cloud, sistemas serverless ou operações de backend orientadas a eventos",
        "Reduzir risco em produção em sistemas que estão ficando mais importantes para o negócio",
      ],
    },
    process: {
      eyebrow: "Processo",
      title: "Engenharia de plataforma deve reduzir estresse operacional, e não aumentar complexidade.",
      description:
        "O trabalho começa pelos pontos reais de instabilidade e melhora o caminho técnico em torno de release, runtime e comportamento em cloud.",
      steps: [
        {
          step: "01",
          title: "Revisão do Ambiente",
          description:
            "Avaliar a plataforma atual, workflows de deploy, gaps de observabilidade e os pontos específicos onde a confiança está quebrando.",
        },
        {
          step: "02",
          title: "Desenho de Confiabilidade",
          description:
            "Definir melhorias práticas em validação, monitoramento, comportamento de infraestrutura e fluxo do time.",
        },
        {
          step: "03",
          title: "Implementação",
          description:
            "Aplicar as mudanças em CI/CD, monitoramento, suporte de runtime ou serviços cloud com foco em valor prático para a entrega.",
        },
        {
          step: "04",
          title: "Fortalecimento",
          description:
            "Refinar release, alertas e visibilidade do sistema a partir do comportamento real da plataforma em produção.",
        },
      ],
    },
    whySamuel: {
      eyebrow: "Por Que Trabalhar Com Samuel",
      title: "Bom trabalho de plataforma vem de entender como entrega e operação se comportam sob pressão real.",
      description:
        "Samuel tende a gerar mais valor quando o time precisa melhorar confiança técnica sem adicionar cerimônia desnecessária.",
      items: [
        "Julgamento pragmático de cloud e plataforma ligado à realidade da entrega",
        "Experiência com CI/CD, observabilidade, estabilidade de staging e confiabilidade em runtime",
        "Bom encaixe para empresas que precisam de sistemas mais estáveis, e não de infraestrutura maior",
        "Conforto para atuar entre backend, automação de testes e workflows operacionais",
        "Comunicação sênior sobre trade-offs, risco e prioridade de implementação",
      ],
    },
    relatedLinks: {
      title: "Explore páginas relacionadas",
      links: [
        { label: "Contato", href: "#contact" },
        { label: "Projetos", href: "/projects" },
        { label: "Tracking e Infraestrutura de Dados", href: "/services/tracking-attribution-data-infrastructure" },
      ],
    },
    finalCta: {
      eyebrow: "Iniciar a Conversa",
      title: "Se a confiança na entrega está caindo, o trabalho certo de plataforma pode remover muito atrito.",
      description:
        "A melhor próxima etapa é revisar ambiente, caminho de release e os pontos em que o time já não confia o suficiente no sistema.",
      primaryCta: "Agendar uma Call Estratégica",
      supportingText: "Resposta em até 24 horas",
    },
  },
};

export function getPythonBackendServiceContent(locale: Locale) {
  return pythonBackendContent[locale];
}

export function getTrackingDataInfrastructureContent(locale: Locale) {
  return trackingDataContent[locale];
}

export function getAiAutomationServiceContent(locale: Locale) {
  return aiAutomationContent[locale];
}

export function getCloudReliabilityServiceContent(locale: Locale) {
  return cloudReliabilityContent[locale];
}
