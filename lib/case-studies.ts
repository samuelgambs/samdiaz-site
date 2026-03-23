import type { Locale } from "@/lib/i18n";

export const caseStudySlugs = [
  "tracking-attribution-infrastructure",
  "python-backend-operational-automation",
  "production-reliability-platform-hardening",
] as const;

export type CaseStudySlug = (typeof caseStudySlugs)[number];

type SectionBlock = {
  eyebrow: string;
  title: string;
  description: string;
};

type LinkItem = {
  label: string;
  href: string;
};

export interface CaseStudyContent {
  meta: {
    title: string;
    description: string;
  };
  breadcrumb: {
    projectsLabel: string;
    currentLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: Array<{
      label: string;
      value: string;
      description: string;
    }>;
  };
  overview: {
    title: string;
    summary: string;
    category: string;
    scope: string;
    fit: string;
  };
  challenge: SectionBlock & {
    items: string[];
  };
  approach: SectionBlock & {
    pillars: Array<{
      title: string;
      description: string;
    }>;
  };
  outcome: SectionBlock & {
    items: string[];
  };
  stack: SectionBlock & {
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

const caseStudies: Record<Locale, Record<CaseStudySlug, CaseStudyContent>> = {
  en: {
    "tracking-attribution-infrastructure": {
      meta: {
        title: "Tracking & Attribution Infrastructure Case Study | Samuel Diaz",
        description:
          "A case study on stabilizing server-side tracking, attribution, and measurement infrastructure for more reliable conversion data.",
      },
      breadcrumb: {
        projectsLabel: "Projects",
        currentLabel: "Tracking & Attribution Infrastructure",
      },
      hero: {
        eyebrow: "Case Study 01",
        title:
          "Stabilizing tracking and attribution infrastructure so teams can trust their measurement again.",
        description:
          "This kind of engagement sits at the intersection of backend, analytics, ad platforms, and operational QA. The core objective is not to add more tools. It is to make event behavior, attribution logic, and reporting quality reliable enough for the business to act on.",
        primaryCta: "Discuss a Similar Project",
        secondaryCta: "View All Projects",
        metrics: [
          {
            label: "Primary focus",
            value: "Measurement trust",
            description:
              "Restore confidence in event quality, attribution paths, and conversion visibility.",
          },
          {
            label: "Engineering angle",
            value: "Server-side event flows",
            description:
              "Handle payload behavior, deduplication, and consistency across browser and backend systems.",
          },
          {
            label: "Business result",
            value: "Cleaner decisions",
            description:
              "Give growth and product teams a measurement layer they can operate against with less noise.",
          },
        ],
      },
      overview: {
        title: "Engagement overview",
        summary:
          "A representative project focused on improving trust in conversion data, event mapping, and multi-platform attribution behavior across browser and server-side implementations.",
        category: "Tracking, Data & Measurement",
        scope: "Audit, architecture, implementation validation, QA, monitoring",
        fit: "Best suited for companies where paid acquisition, analytics, or experimentation depends on reliable event data.",
      },
      challenge: {
        eyebrow: "Challenge",
        title: "Measurement had become difficult to trust across tools, payloads, and environments.",
        description:
          "The technical problem usually shows up as inconsistent conversions, weak attribution confidence, or event flows that appear correct in documents but break under real traffic.",
        items: [
          "Browser and server-side tracking were not consistently aligned, creating ambiguity around what each platform was actually receiving.",
          "Deduplication, event mapping, and attribution behavior needed clearer rules so performance analysis was not distorted by implementation noise.",
          "The team needed a stronger QA path for validating payloads, consent behavior, and real production events against the tracking specification.",
        ],
      },
      approach: {
        eyebrow: "Approach",
        title: "Treat tracking as production infrastructure, not as a layer of disconnected tags.",
        description:
          "The work focused on clarifying how events moved through the system, validating the payloads that mattered, and reducing the gap between the tracking plan and what production was actually doing.",
        pillars: [
          {
            title: "Audit the real event flow",
            description:
              "Review browser and server-side implementations, map platform behavior, and compare the intended tracking design to observed payloads.",
          },
          {
            title: "Rebuild consistency into the architecture",
            description:
              "Clarify event ownership, deduplication logic, naming conventions, and the path from product action to downstream attribution platforms.",
          },
          {
            title: "Add operational visibility",
            description:
              "Support the setup with QA patterns, monitoring, and payload validation so the team could keep trusting the system after launch.",
          },
        ],
      },
      outcome: {
        eyebrow: "Outcome",
        title: "A cleaner measurement foundation that improved reporting confidence and reduced debugging drag.",
        description:
          "The result was not cosmetic cleanup. It was a more dependable measurement layer for teams making growth, product, and optimization decisions.",
        items: [
          "Higher confidence in conversion data across platforms and event pathways.",
          "Stronger alignment between tracking specs, payload behavior, and what reporting tools were actually interpreting.",
          "A more maintainable setup with clearer debugging paths when attribution or event quality issues appeared.",
        ],
      },
      stack: {
        eyebrow: "Representative Stack",
        title: "Typical systems involved in this kind of work.",
        description:
          "The exact tools vary by company, but these engagements usually span backend events, analytics, ad platforms, and QA tooling.",
        items: [
          "Segment",
          "GA4",
          "Google Tag Manager (Web and Server-Side)",
          "Meta Pixel and Meta CAPI",
          "Google Ads Enhanced Conversions",
          "TikTok Pixel",
          "LinkedIn Insight Tag",
          "Payload validation and browser debugging",
        ],
      },
      relatedLinks: {
        title: "Explore related pages",
        links: [
          { label: "Tracking & Data Infrastructure Service", href: "/services/tracking-attribution-data-infrastructure" },
          { label: "Projects", href: "/projects" },
          { label: "Contact", href: "/contact" },
        ],
      },
      finalCta: {
        eyebrow: "Start the Conversation",
        title: "If your tracking or attribution stack feels fragile, we can start by finding where trust is breaking.",
        description:
          "These projects move fastest when the conversation starts with the current implementation, the business question behind it, and where the data is no longer reliable enough.",
        primaryCta: "Talk About Your Setup",
        supportingText: "Response within 24 hours",
      },
    },
    "python-backend-operational-automation": {
      meta: {
        title: "Python Backend & Operational Automation Case Study | Samuel Diaz",
        description:
          "A case study on improving Python backend systems, APIs, and automation workflows to reduce operational drag and support production delivery.",
      },
      breadcrumb: {
        projectsLabel: "Projects",
        currentLabel: "Python Backend & Operational Automation",
      },
      hero: {
        eyebrow: "Case Study 02",
        title:
          "Strengthening Python backend systems and operational workflows that had become too manual or too fragile.",
        description:
          "This type of work is usually driven by delivery friction. Backend logic becomes harder to extend, operational tasks stay too manual, and important workflows depend on implementation details that no longer scale cleanly.",
        primaryCta: "Discuss a Similar Project",
        secondaryCta: "View All Projects",
        metrics: [
          {
            label: "Primary focus",
            value: "Backend clarity",
            description:
              "Make service boundaries, APIs, and core workflows easier to evolve without compounding complexity.",
          },
          {
            label: "Engineering angle",
            value: "Automation leverage",
            description:
              "Move repetitive operational work into cleaner jobs, services, and asynchronous processing flows.",
          },
          {
            label: "Business result",
            value: "Faster execution",
            description:
              "Reduce drag for teams depending on the backend to support product and internal operations.",
          },
        ],
      },
      overview: {
        title: "Engagement overview",
        summary:
          "A representative backend engagement focused on redesigning fragile Python services, clarifying APIs, and reducing manual operational work through cleaner automation patterns.",
        category: "Backend, APIs & Automation",
        scope: "Backend architecture, integrations, async jobs, workflow design",
        fit: "Best suited for teams where backend quality affects delivery speed, operations, or internal platform efficiency.",
      },
      challenge: {
        eyebrow: "Challenge",
        title: "Important backend workflows had become harder to change and harder to operate.",
        description:
          "This usually happens when systems grow quickly around product needs, but the underlying implementation does not keep up with that growth.",
        items: [
          "Service boundaries were no longer clear enough, making changes riskier and slowing down delivery.",
          "Operational flows still depended on too much manual handling, creating avoidable friction for the team.",
          "Integrations and API behavior needed more structure so the backend could support future changes without constant rework.",
        ],
      },
      approach: {
        eyebrow: "Approach",
        title: "Use backend architecture to reduce friction, not add ceremony.",
        description:
          "The work centered on identifying the workflows that carried the most operational weight, tightening the technical structure around them, and automating the parts that should no longer depend on manual repetition.",
        pillars: [
          {
            title: "Clarify the core backend paths",
            description:
              "Reshape service responsibilities, API edges, and processing logic so important flows became easier to reason about and safer to extend.",
          },
          {
            title: "Automate high-friction operations",
            description:
              "Replace repetitive operational work with jobs, asynchronous processing, and service workflows that made the system more self-sustaining.",
          },
          {
            title: "Harden for ongoing delivery",
            description:
              "Make the resulting backend easier to support in production with cleaner behavior, clearer responsibilities, and more stable execution patterns.",
          },
        ],
      },
      outcome: {
        eyebrow: "Outcome",
        title: "A backend that supported the team more effectively and created less day-to-day drag.",
        description:
          "The strongest result in projects like this is not only technical cleanup. It is improved execution for everyone who depends on the system.",
        items: [
          "Cleaner backend structure that reduced the cost of future changes.",
          "Less manual operational overhead through better workflow automation.",
          "Improved confidence in the system's ability to support product and operational needs as complexity increased.",
        ],
      },
      stack: {
        eyebrow: "Representative Stack",
        title: "Typical systems involved in this kind of backend work.",
        description:
          "The exact stack changes by engagement, but the pattern is consistent: Python services, APIs, processing flows, and production support systems.",
        items: [
          "Python",
          "FastAPI or Flask-style service layers",
          "REST APIs",
          "SQL and data processing",
          "Async jobs and queues",
          "AWS or cloud-native runtime services",
          "Docker",
          "GitHub Actions and CI/CD",
        ],
      },
      relatedLinks: {
        title: "Explore related pages",
        links: [
          { label: "Python Backend Development Service", href: "/services/python-backend-development" },
          { label: "Projects", href: "/projects" },
          { label: "Contact", href: "/contact" },
        ],
      },
      finalCta: {
        eyebrow: "Start the Conversation",
        title: "If backend complexity is slowing the team down, the next step is usually to simplify the system around the work that matters most.",
        description:
          "That conversation is most useful when we start with the workflows under pressure, what is still too manual, and where the backend has become expensive to change.",
        primaryCta: "Discuss Your Backend",
        supportingText: "Response within 24 hours",
      },
    },
    "production-reliability-platform-hardening": {
      meta: {
        title: "Production Reliability & Platform Hardening Case Study | Samuel Diaz",
        description:
          "A case study on improving release confidence, testing, monitoring, and platform reliability in production-oriented engineering environments.",
      },
      breadcrumb: {
        projectsLabel: "Projects",
        currentLabel: "Production Reliability & Platform Hardening",
      },
      hero: {
        eyebrow: "Case Study 03",
        title:
          "Improving release confidence and platform reliability where reactive debugging had become the norm.",
        description:
          "This category of work matters when teams are shipping, but not with enough confidence. Staging instability, weak validation, and shallow monitoring make every release heavier than it should be.",
        primaryCta: "Discuss a Similar Project",
        secondaryCta: "View All Projects",
        metrics: [
          {
            label: "Primary focus",
            value: "Release confidence",
            description:
              "Improve how reliably teams can validate, ship, and support changes across environments.",
          },
          {
            label: "Engineering angle",
            value: "Quality + observability",
            description:
              "Use testing, monitoring, and operational discipline to reduce reactive failure handling.",
          },
          {
            label: "Business result",
            value: "Predictable delivery",
            description:
              "Create a steadier path from implementation to release for teams operating in production.",
          },
        ],
      },
      overview: {
        title: "Engagement overview",
        summary:
          "A representative reliability engagement focused on staging stability, automated validation, load-oriented checks, observability, and platform confidence around release quality.",
        category: "Quality, CI/CD & Reliability",
        scope: "Testing, monitoring, staging stability, release workflows, platform hardening",
        fit: "Best suited for companies where system instability is slowing releases or increasing operational risk.",
      },
      challenge: {
        eyebrow: "Challenge",
        title: "The team needed stronger confidence in system behavior before and after release.",
        description:
          "In reliability-driven projects, the problem is not usually a single bug. It is the accumulated lack of visibility and validation around important production paths.",
        items: [
          "Staging and release workflows were absorbing too much reactive effort because failures were not surfaced clearly enough or early enough.",
          "The team needed stronger automated checks and more useful signals around system behavior, not only manual validation.",
          "Operational debugging had become too expensive because the platform did not provide enough confidence when something drifted or broke.",
        ],
      },
      approach: {
        eyebrow: "Approach",
        title: "Raise the quality floor around release and runtime behavior.",
        description:
          "The work focused on making failures easier to detect, system behavior easier to observe, and release quality easier to reason about before problems reached production.",
        pillars: [
          {
            title: "Strengthen validation paths",
            description:
              "Improve automated testing, environment checks, and release gates around the flows that most affected delivery confidence.",
          },
          {
            title: "Improve observability",
            description:
              "Use monitoring, notifications, and better operational signals so the team could identify issues earlier and react with more precision.",
          },
          {
            title: "Support production readiness",
            description:
              "Tighten the overall platform workflow so system behavior became easier to verify under realistic load and release conditions.",
          },
        ],
      },
      outcome: {
        eyebrow: "Outcome",
        title: "A more stable delivery posture and less friction around release quality.",
        description:
          "The value of reliability work is that it improves how the team operates every week, not only when incidents happen.",
        items: [
          "Better confidence in staging and release behavior before changes reached production.",
          "Stronger observability and notification paths for identifying and triaging issues faster.",
          "A more predictable delivery environment with less dependence on reactive debugging.",
        ],
      },
      stack: {
        eyebrow: "Representative Stack",
        title: "Typical systems involved in this kind of reliability work.",
        description:
          "These engagements usually span test automation, orchestration, CI/CD, and monitoring across pre-production and production workflows.",
        items: [
          "Python test automation",
          "GraphQL endpoint validation",
          "GitHub Actions",
          "Jenkins",
          "Kubernetes and Helm",
          "Locust",
          "Slack notifications",
          "Datadog monitoring",
        ],
      },
      relatedLinks: {
        title: "Explore related pages",
        links: [
          { label: "Projects", href: "/projects" },
          { label: "Contact", href: "/contact" },
          { label: "Python Backend Development Service", href: "/services/python-backend-development" },
        ],
      },
      finalCta: {
        eyebrow: "Start the Conversation",
        title: "If releases feel heavier than they should, the problem is often reliability architecture rather than delivery effort alone.",
        description:
          "A focused review of validation, monitoring, and runtime behavior usually makes the next technical step much clearer.",
        primaryCta: "Talk About Reliability",
        supportingText: "Response within 24 hours",
      },
    },
  },
  pt: {
    "tracking-attribution-infrastructure": {
      meta: {
        title: "Case de Tracking e Attribution | Samuel Diaz",
        description:
          "Case sobre estabilização de tracking server-side, attribution e infraestrutura de mensuração para dados de conversão mais confiáveis.",
      },
      breadcrumb: {
        projectsLabel: "Projetos",
        currentLabel: "Tracking e Attribution",
      },
      hero: {
        eyebrow: "Case 01",
        title:
          "Estabilizando infraestrutura de tracking e attribution para que o time volte a confiar na mensuração.",
        description:
          "Esse tipo de projeto fica no encontro entre backend, analytics, plataformas de mídia e QA operacional. O objetivo central não é adicionar mais ferramentas. É tornar o comportamento dos eventos, a lógica de attribution e a qualidade dos relatórios confiáveis o suficiente para o negócio tomar decisão.",
        primaryCta: "Falar Sobre um Projeto Parecido",
        secondaryCta: "Ver Todos os Projetos",
        metrics: [
          {
            label: "Foco principal",
            value: "Confiança na mensuração",
            description:
              "Recuperar confiança na qualidade dos eventos, nos caminhos de attribution e na visibilidade de conversão.",
          },
          {
            label: "Ângulo técnico",
            value: "Fluxos de evento server-side",
            description:
              "Tratar comportamento de payload, deduplicação e consistência entre browser e backend.",
          },
          {
            label: "Resultado de negócio",
            value: "Decisão mais limpa",
            description:
              "Dar ao time de growth e produto uma camada de mensuração com menos ruído e mais utilidade prática.",
          },
        ],
      },
      overview: {
        title: "Visão do projeto",
        summary:
          "Projeto representativo focado em aumentar a confiança em dados de conversão, mapeamento de eventos e comportamento de attribution entre implementações client-side e server-side.",
        category: "Tracking, Dados e Mensuração",
        scope: "Auditoria, arquitetura, validação de implementação, QA e monitoramento",
        fit: "Melhor encaixe para empresas nas quais mídia paga, analytics ou experimentação dependem de dados de evento confiáveis.",
      },
      challenge: {
        eyebrow: "Desafio",
        title: "A mensuração tinha ficado difícil de confiar entre ferramentas, payloads e ambientes.",
        description:
          "O problema técnico normalmente aparece como conversões inconsistentes, baixa confiança em attribution ou fluxos de evento que parecem corretos na documentação, mas quebram no tráfego real.",
        items: [
          "Tracking em browser e server-side não estavam alinhados de forma consistente, gerando ambiguidade sobre o que cada plataforma realmente recebia.",
          "Deduplicação, mapeamento de eventos e comportamento de attribution precisavam de regras mais claras para que a análise de performance não ficasse contaminada por ruído de implementação.",
          "O time precisava de um caminho melhor de QA para validar payloads, comportamento de consentimento e eventos reais de produção contra a especificação de tracking.",
        ],
      },
      approach: {
        eyebrow: "Abordagem",
        title: "Tratar tracking como infraestrutura de produção, e não como uma camada solta de tags.",
        description:
          "O trabalho se concentrou em esclarecer como os eventos percorriam o sistema, validar os payloads realmente importantes e reduzir a distância entre o plano de tracking e o que a produção estava fazendo na prática.",
        pillars: [
          {
            title: "Auditar o fluxo real de eventos",
            description:
              "Revisar implementações client-side e server-side, mapear o comportamento das plataformas e comparar o desenho esperado com os payloads observados.",
          },
          {
            title: "Reconstruir consistência na arquitetura",
            description:
              "Clarificar ownership dos eventos, lógica de deduplicação, convenções de naming e o caminho entre ação do produto e plataformas de attribution.",
          },
          {
            title: "Adicionar visibilidade operacional",
            description:
              "Apoiar a implementação com padrões de QA, monitoramento e validação de payload para que o time continue confiando no sistema depois do go-live.",
          },
        ],
      },
      outcome: {
        eyebrow: "Resultado",
        title: "Uma base de mensuração mais limpa, confiável e útil para decisões de negócio.",
        description:
          "O resultado não foi uma limpeza cosmética. Foi uma camada de mensuração mais estável para times que precisam decidir sobre growth, produto e otimização.",
        items: [
          "Mais confiança em dados de conversão entre plataformas e caminhos de evento.",
          "Maior alinhamento entre especificação de tracking, comportamento real de payload e interpretação das ferramentas de reporting.",
          "Setup mais sustentável, com debugging mais claro quando aparecessem problemas de attribution ou qualidade de eventos.",
        ],
      },
      stack: {
        eyebrow: "Stack Representativa",
        title: "Sistemas normalmente envolvidos nesse tipo de trabalho.",
        description:
          "As ferramentas variam conforme a empresa, mas esse tipo de projeto costuma atravessar backend, analytics, plataformas de mídia e QA.",
        items: [
          "Segment",
          "GA4",
          "Google Tag Manager (Web e Server-Side)",
          "Meta Pixel e Meta CAPI",
          "Google Ads Enhanced Conversions",
          "TikTok Pixel",
          "LinkedIn Insight Tag",
          "Validação de payload e debugging no browser",
        ],
      },
      relatedLinks: {
        title: "Explore páginas relacionadas",
        links: [
          { label: "Serviço de Tracking e Infraestrutura de Dados", href: "/services/tracking-attribution-data-infrastructure" },
          { label: "Projetos", href: "/projects" },
          { label: "Contato", href: "/contact" },
        ],
      },
      finalCta: {
        eyebrow: "Iniciar a Conversa",
        title: "Se sua stack de tracking ou attribution parece frágil, podemos começar descobrindo onde a confiança está quebrando.",
        description:
          "Esses projetos andam melhor quando a conversa começa pela implementação atual, pela pergunta de negócio por trás dela e pelo ponto em que os dados deixaram de ser confiáveis o suficiente.",
        primaryCta: "Falar Sobre o Seu Setup",
        supportingText: "Resposta em até 24 horas",
      },
    },
    "python-backend-operational-automation": {
      meta: {
        title: "Case de Backend Python e Automação | Samuel Diaz",
        description:
          "Case sobre melhoria de backends em Python, APIs e workflows de automação para reduzir atrito operacional e fortalecer a entrega em produção.",
      },
      breadcrumb: {
        projectsLabel: "Projetos",
        currentLabel: "Backend Python e Automação",
      },
      hero: {
        eyebrow: "Case 02",
        title:
          "Fortalecendo backends em Python e workflows operacionais que tinham ficado manuais demais ou frágeis demais.",
        description:
          "Esse tipo de trabalho normalmente nasce de atrito de entrega. A lógica de backend fica mais difícil de evoluir, tarefas operacionais seguem manuais demais e fluxos importantes passam a depender de detalhes de implementação que já não escalam bem.",
        primaryCta: "Falar Sobre um Projeto Parecido",
        secondaryCta: "Ver Todos os Projetos",
        metrics: [
          {
            label: "Foco principal",
            value: "Clareza no backend",
            description:
              "Tornar fronteiras de serviço, APIs e workflows centrais mais fáceis de evoluir sem multiplicar complexidade.",
          },
          {
            label: "Ângulo técnico",
            value: "Alavancagem por automação",
            description:
              "Mover trabalho operacional repetitivo para jobs, serviços e fluxos assíncronos mais limpos.",
          },
          {
            label: "Resultado de negócio",
            value: "Execução mais rápida",
            description:
              "Reduzir atrito para os times que dependem do backend para produto e operação.",
          },
        ],
      },
      overview: {
        title: "Visão do projeto",
        summary:
          "Projeto representativo de backend focado em redesenhar serviços Python frágeis, clarificar APIs e reduzir trabalho manual por meio de automação mais limpa.",
        category: "Backend, APIs e Automação",
        scope: "Arquitetura de backend, integrações, jobs assíncronos e desenho de workflows",
        fit: "Melhor encaixe para times em que a qualidade do backend afeta velocidade de entrega, operação ou eficiência de plataformas internas.",
      },
      challenge: {
        eyebrow: "Desafio",
        title: "Workflows importantes de backend tinham ficado mais difíceis de mudar e mais difíceis de operar.",
        description:
          "Isso costuma acontecer quando o sistema cresce rápido ao redor de necessidades de produto, mas a implementação não acompanha esse crescimento com a mesma qualidade.",
        items: [
          "As fronteiras entre serviços já não estavam claras o suficiente, deixando mudanças mais arriscadas e lentas.",
          "Fluxos operacionais ainda dependiam de intervenção manual demais, criando atrito evitável para o time.",
          "Integrações e comportamento de APIs precisavam de mais estrutura para que o backend sustentasse mudanças futuras sem retrabalho constante.",
        ],
      },
      approach: {
        eyebrow: "Abordagem",
        title: "Usar arquitetura de backend para reduzir atrito, e não para adicionar cerimônia.",
        description:
          "O trabalho foi identificar os fluxos com mais peso operacional, apertar a estrutura técnica ao redor deles e automatizar o que já não fazia sentido continuar manual.",
        pillars: [
          {
            title: "Clarificar caminhos centrais do backend",
            description:
              "Reorganizar responsabilidades de serviço, bordas de API e lógica de processamento para que os fluxos importantes ficassem mais legíveis e seguros de evoluir.",
          },
          {
            title: "Automatizar operações de maior atrito",
            description:
              "Substituir trabalho repetitivo por jobs, processamento assíncrono e workflows de serviço que deixassem o sistema mais autossustentável.",
          },
          {
            title: "Fortalecer para a entrega contínua",
            description:
              "Tornar o backend mais fácil de sustentar em produção com comportamento mais limpo, responsabilidades mais claras e execução mais estável.",
          },
        ],
      },
      outcome: {
        eyebrow: "Resultado",
        title: "Um backend que passou a apoiar melhor o time e gerar menos atrito no dia a dia.",
        description:
          "O melhor resultado em projetos assim não é só limpeza técnica. É uma execução melhor para todo mundo que depende do sistema.",
        items: [
          "Estrutura de backend mais limpa, reduzindo o custo de mudanças futuras.",
          "Menos overhead operacional manual por meio de automação mais inteligente dos workflows.",
          "Mais confiança de que o sistema conseguiria sustentar produto e operação conforme a complexidade aumentasse.",
        ],
      },
      stack: {
        eyebrow: "Stack Representativa",
        title: "Sistemas normalmente envolvidos nesse tipo de backend.",
        description:
          "A stack exata muda por projeto, mas o padrão é consistente: serviços Python, APIs, processamento e suporte a produção.",
        items: [
          "Python",
          "Camadas de serviço em FastAPI ou Flask",
          "REST APIs",
          "SQL e processamento de dados",
          "Jobs assíncronos e filas",
          "AWS ou serviços cloud-native",
          "Docker",
          "GitHub Actions e CI/CD",
        ],
      },
      relatedLinks: {
        title: "Explore páginas relacionadas",
        links: [
          { label: "Serviço de Backend em Python", href: "/services/python-backend-development" },
          { label: "Projetos", href: "/projects" },
          { label: "Contato", href: "/contact" },
        ],
      },
      finalCta: {
        eyebrow: "Iniciar a Conversa",
        title: "Se a complexidade do backend está desacelerando o time, o próximo passo costuma ser simplificar o sistema ao redor do que mais importa.",
        description:
          "Essa conversa fica mais útil quando começamos pelos workflows sob pressão, pelo que ainda está manual demais e pelos pontos em que o backend ficou caro de mudar.",
        primaryCta: "Falar Sobre o Backend",
        supportingText: "Resposta em até 24 horas",
      },
    },
    "production-reliability-platform-hardening": {
      meta: {
        title: "Case de Confiabilidade e Fortalecimento de Plataforma | Samuel Diaz",
        description:
          "Case sobre aumento de confiança em releases, testes, monitoramento e confiabilidade de plataforma em ambientes orientados à produção.",
      },
      breadcrumb: {
        projectsLabel: "Projetos",
        currentLabel: "Confiabilidade e Plataforma",
      },
      hero: {
        eyebrow: "Case 03",
        title:
          "Aumentando a confiança em releases e na plataforma quando o debugging reativo já tinha virado rotina.",
        description:
          "Essa categoria de trabalho importa quando o time está entregando, mas sem confiança suficiente. Instabilidade em staging, validação fraca e monitoramento raso tornam cada release mais pesado do que deveria.",
        primaryCta: "Falar Sobre um Projeto Parecido",
        secondaryCta: "Ver Todos os Projetos",
        metrics: [
          {
            label: "Foco principal",
            value: "Confiança no release",
            description:
              "Melhorar a confiabilidade com que o time valida, publica e sustenta mudanças entre ambientes.",
          },
          {
            label: "Ângulo técnico",
            value: "Qualidade e observabilidade",
            description:
              "Usar testes, monitoramento e disciplina operacional para reduzir tratamento reativo de falhas.",
          },
          {
            label: "Resultado de negócio",
            value: "Entrega previsível",
            description:
              "Criar um caminho mais estável da implementação até o release em produção.",
          },
        ],
      },
      overview: {
        title: "Visão do projeto",
        summary:
          "Projeto representativo de confiabilidade com foco em estabilidade de staging, validação automatizada, checks orientados a carga, observabilidade e confiança de plataforma em torno de release quality.",
        category: "Qualidade, CI/CD e Confiabilidade",
        scope: "Testes, monitoramento, estabilidade de staging, workflows de release e fortalecimento de plataforma",
        fit: "Melhor encaixe para empresas em que instabilidade do sistema está atrasando releases ou aumentando risco operacional.",
      },
      challenge: {
        eyebrow: "Desafio",
        title: "O time precisava de mais confiança no comportamento do sistema antes e depois do release.",
        description:
          "Em projetos de confiabilidade, o problema normalmente não é um único bug. É o acúmulo de falta de visibilidade e validação em torno dos caminhos realmente importantes em produção.",
        items: [
          "Staging e workflows de release estavam consumindo esforço reativo demais porque as falhas não apareciam de forma clara nem cedo o suficiente.",
          "O time precisava de checks automatizados mais fortes e sinais mais úteis sobre comportamento do sistema, e não só validação manual.",
          "O debugging operacional tinha ficado caro demais porque a plataforma não dava confiança quando algo saía do esperado.",
        ],
      },
      approach: {
        eyebrow: "Abordagem",
        title: "Elevar o piso de qualidade em torno de release e comportamento em runtime.",
        description:
          "O trabalho foi tornar falhas mais fáceis de detectar, comportamento do sistema mais fácil de observar e qualidade de release mais fácil de entender antes que o problema chegasse em produção.",
        pillars: [
          {
            title: "Fortalecer caminhos de validação",
            description:
              "Melhorar testes automatizados, checks de ambiente e gates de release nos fluxos que mais afetavam a confiança da entrega.",
          },
          {
            title: "Melhorar observabilidade",
            description:
              "Usar monitoramento, notificações e sinais operacionais melhores para que o time identificasse problemas mais cedo e reagisse com mais precisão.",
          },
          {
            title: "Apoiar prontidão para produção",
            description:
              "Ajustar o fluxo geral da plataforma para que o comportamento do sistema ficasse mais fácil de validar sob carga realista e condições de release.",
          },
        ],
      },
      outcome: {
        eyebrow: "Resultado",
        title: "Postura de entrega mais estável e menos atrito ao redor da qualidade de release.",
        description:
          "O valor do trabalho de confiabilidade é melhorar como o time opera toda semana, e não apenas quando há incidente.",
        items: [
          "Mais confiança em staging e no comportamento de release antes das mudanças chegarem à produção.",
          "Melhores caminhos de observabilidade e notificações para identificar e priorizar problemas mais rápido.",
          "Ambiente de entrega mais previsível, com menos dependência de debugging reativo.",
        ],
      },
      stack: {
        eyebrow: "Stack Representativa",
        title: "Sistemas normalmente envolvidos nesse tipo de trabalho de confiabilidade.",
        description:
          "Esses projetos costumam atravessar automação de testes, orquestração, CI/CD e monitoramento entre pré-produção e produção.",
        items: [
          "Automação de testes em Python",
          "Validação de endpoints GraphQL",
          "GitHub Actions",
          "Jenkins",
          "Kubernetes e Helm",
          "Locust",
          "Notificações via Slack",
          "Monitoramento com Datadog",
        ],
      },
      relatedLinks: {
        title: "Explore páginas relacionadas",
        links: [
          { label: "Projetos", href: "/projects" },
          { label: "Contato", href: "/contact" },
          { label: "Serviço de Backend em Python", href: "/services/python-backend-development" },
        ],
      },
      finalCta: {
        eyebrow: "Iniciar a Conversa",
        title: "Se releases parecem mais pesados do que deveriam, o problema muitas vezes está na arquitetura de confiabilidade, e não só no esforço de entrega.",
        description:
          "Uma revisão objetiva de validação, monitoramento e comportamento em runtime costuma deixar o próximo passo técnico muito mais claro.",
        primaryCta: "Falar Sobre Confiabilidade",
        supportingText: "Resposta em até 24 horas",
      },
    },
  },
};

export function isValidCaseStudySlug(slug: string): slug is CaseStudySlug {
  return caseStudySlugs.includes(slug as CaseStudySlug);
}

export function getCaseStudyContent(locale: Locale, slug: CaseStudySlug) {
  return caseStudies[locale][slug];
}
