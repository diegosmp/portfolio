export type Mission = {
  slug: string;
  number: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  detail: string;
  confirmed: string[];
  stack: string[];
  demoUrl?: string;
  repositories: { label: string; href: string }[];
  en: {
    title: string;
    category: string;
    status: string;
    summary: string;
    detail: string;
    confirmed: string[];
    repositoryLabels: string[];
  };
};

export const missions: Mission[] = [
  {
    slug: "admin-school",
    number: "01",
    title: "Admin School",
    category: "Gestão escolar",
    status: "Repositórios públicos",
    summary: "Sistema de gestão escolar com cadastro, organização de salas e controle de presença.",
    detail: "O projeto reúne uma API e uma interface para gerenciar pessoas e salas de uma escola. Os READMEs descrevem cadastro, consulta, edição e exclusão de registros, além do controle de presença dos alunos.",
    confirmed: [
      "Cadastro e gestão de alunos, professores, monitores, funcionários e salas descritos no README.",
      "Consulta de detalhes e controle de presença dos alunos documentados no repositório.",
      "Back-end em TypeScript, Express e Prisma; interface em Next.js, segundo os READMEs."
    ],
    stack: ["TypeScript", "Express", "Prisma", "Next.js"],
    repositories: [
      { label: "API no GitHub", href: "https://github.com/diegosmp/adminSchool" },
      { label: "Interface no GitHub", href: "https://github.com/diegosmp/adminSchoolFront" }
    ],
    en: {
      title: "Admin School",
      category: "School management",
      status: "Public repositories",
      summary: "A school management system for registration, classroom organization, and attendance tracking.",
      detail: "The project brings together an API and an interface for managing people and classrooms at a school. The READMEs describe creating, viewing, editing, and deleting records, as well as tracking student attendance.",
      confirmed: [
        "Registration and management of students, teachers, monitors, staff, and classrooms are described in the README.",
        "Detailed views and student attendance tracking are documented in the repository.",
        "The READMEs list TypeScript, Express, and Prisma for the back end, and Next.js for the interface."
      ],
      repositoryLabels: ["API on GitHub", "Interface on GitHub"]
    }
  },
  {
    slug: "api-check-in",
    number: "02",
    title: "API de check-in",
    category: "API e regras de negócio",
    status: "Regras e testes documentados",
    summary: "API de academias com check-in, busca de unidades e regras de proximidade e tempo.",
    detail: "O api-solid documenta cadastro, autenticação, busca de academias, check-in e validação. O README marca como implementadas as regras de um check-in por dia, distância máxima de 100 metros e validação em até 20 minutos. O pacote inclui scripts para testes unitários, e2e e cobertura; isso indica a configuração dos testes, sem afirmar que foram executados aqui.",
    confirmed: [
      "Check-in, histórico, contagem de check-ins e busca de academias marcados como concluídos no README.",
      "Regras de um check-in por dia, raio de 100 metros e validação em até 20 minutos marcadas como concluídas.",
      "Scripts test, test:e2e e test:coverage definidos no package.json; permissões exclusivas de administrador ainda aparecem pendentes no README."
    ],
    stack: ["TypeScript", "Fastify", "Prisma", "PostgreSQL", "Vitest"],
    repositories: [{ label: "Repositório no GitHub", href: "https://github.com/diegosmp/api-solid" }],
    en: {
      title: "Check-in API",
      category: "API and business rules",
      status: "Documented rules and tests",
      summary: "A gym API with check-ins, gym search, and distance and time rules.",
      detail: "The api-solid repository documents registration, authentication, gym search, check-ins, and validation. Its README marks the rules for one check-in per day, a maximum distance of 100 meters, and validation within 20 minutes as implemented. The package defines scripts for unit, end-to-end, and coverage tests; their presence does not mean those tests were run here.",
      confirmed: [
        "Check-ins, history, check-in counts, and gym search are marked complete in the README.",
        "The one-check-in-per-day, 100-meter radius, and 20-minute validation rules are marked complete.",
        "The package.json defines test, test:e2e, and test:coverage scripts; admin-only permissions are still marked incomplete in the README."
      ],
      repositoryLabels: ["Repository on GitHub"]
    }
  },
  {
    slug: "knowledge-academy",
    number: "03",
    title: "Knowledge Academy",
    category: "Landing page",
    status: "Coming soon",
    summary: "Landing page de apresentação para uma futura plataforma de prática de inglês.",
    detail: "O repositório público contém a landing page de pré-lançamento da Knowledge Academy. Ela apresenta a proposta da plataforma, uma contagem regressiva e a entrada para lista VIP. A plataforma de aulas descrita no texto é uma proposta futura, não uma funcionalidade confirmada como entregue.",
    confirmed: [
      "Landing page responsiva de pré-lançamento descrita no README.",
      "Contagem regressiva, formatação e validação de WhatsApp e estado de confirmação da lista VIP documentados.",
      "Projeto em Next.js 16, React 19, TypeScript e Tailwind CSS 4."
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    repositories: [{ label: "Repositório no GitHub", href: "https://github.com/diegosmp/knowledgeacademylp" }],
    en: {
      title: "Knowledge Academy",
      category: "Landing page",
      status: "Coming soon",
      summary: "A landing page introducing a future English practice platform.",
      detail: "The public repository contains the Knowledge Academy prelaunch landing page. It introduces the platform concept, a countdown, and a VIP list signup. The teaching platform described in the copy is a future proposal, not a confirmed delivered feature.",
      confirmed: [
        "The README describes a responsive prelaunch landing page.",
        "A countdown, WhatsApp formatting and validation, and a VIP list confirmation state are documented.",
        "The project uses Next.js 16, React 19, TypeScript, and Tailwind CSS 4."
      ],
      repositoryLabels: ["Repository on GitHub"]
    }
  },
  {
    slug: "ambar-odontologia",
    number: "04",
    title: "Âmbar Odontologia",
    category: "Landing page",
    status: "Projeto conceitual",
    summary: "Landing page para uma clínica fictícia, com catálogo de tratamentos e uma demonstração de agendamento.",
    detail: "A Âmbar adapta a linguagem editorial da landing page Pausa ao contexto odontológico. O catálogo facilita a descoberta de tratamentos, e a seção da primeira consulta apresenta três etapas: conversa, avaliação e próximos passos.",
    confirmed: [
      "Catálogo filtrável por Prevenção, Estética e Ortodontia, com painéis de detalhes.",
      "Interface responsiva, ilustrações em SVG e suporte a movimento reduzido.",
      "Agendamento demonstrativo sem coleta de dados. Um link configurável pode abrir o WhatsApp, sem enviar mensagens."
    ],
    stack: ["React", "TypeScript", "Vite", "CSS", "SVG"],
    demoUrl: "https://ambar-diegosmp.vercel.app/",
    repositories: [{ label: "Repositório no GitHub", href: "https://github.com/diegosmp/lp-odontologia" }],
    en: {
      title: "Âmbar Odontologia",
      category: "Landing page",
      status: "Concept project",
      summary: "A landing page for a fictional dental clinic, with a filterable treatment catalog and a booking demo.",
      detail: "Âmbar adapts the editorial style of the Pausa landing page to a dental clinic. Visitors can explore treatments and see what a first visit looks like in three steps: conversation, evaluation, and next steps.",
      confirmed: [
        "Treatments can be filtered by Prevention, Aesthetics, and Orthodontics, with detail dialogs.",
        "Responsive interface, SVG illustrations, and support for reduced motion.",
        "The booking demo does not collect data. An optional link opens WhatsApp without sending messages."
      ],
      repositoryLabels: ["Repository on GitHub"]
    }
  }
];
