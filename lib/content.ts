// Single source of content for both routes (`/` and `/curriculo`).
// All copy comes from the author's resume — do not invent data.

import type {
  CodeLine,
  CodeToken,
  CompactProject,
  Education,
  FeaturedProject,
  Job,
  Language,
  NavItem,
  Practice,
  ProjectCard,
  SkillGroup,
  Stat,
  YearMonth,
} from "./types";

export const site = {
  title: "Taciano da Hora · Engenheiro de Software Pleno",
  description:
    "Portfólio de Taciano da Hora, Engenheiro de Software Pleno em Salvador, BA. Resolvo problemas com software, da primeira linha de código à produção.",
  resumeTitle: "Currículo · Taciano da Hora",
  year: 2026,
};

export const profile = {
  name: "Taciano da Hora",
  title: "Engenheiro de Software Pleno",
  location: "Salvador, BA",
  tagline: "Resolvo problemas com software, da primeira linha de código à produção.",
  resumeSummary:
    "Backend, automação e integrações em Python, com alcance fullstack em Node.js, Next.js e React. Experiência em migração de dados, pagamentos, tempo real e RPA.",
};

export const contact = {
  email: "taciano.dev@outlook.com",
  phone: "(71) 98896-3996",
  github: "https://github.com/taciodev",
  linkedin: "https://www.linkedin.com/in/taciano-da-hora",
};

/** Section anchors. Values are part of public URLs (e.g. `/#sobre`), so they stay in Portuguese. */
export const sectionIds = {
  hero: "inicio",
  about: "sobre",
  skills: "skills",
  experience: "experiencia",
  projects: "projetos",
  contact: "contato",
} as const;

export const navItems: NavItem[] = [
  { id: sectionIds.about, label: "sobre" },
  { id: sectionIds.skills, label: "skills" },
  { id: sectionIds.experience, label: "experiência" },
  { id: sectionIds.projects, label: "projetos" },
  { id: sectionIds.contact, label: "contato" },
];

export const stats: Stat[] = [
  { prefix: "~", value: 800, suffix: " mil", caption: "negócios migrados" },
  { prefix: ">", value: 90, suffix: "%", caption: "menos tempo no IHS", highlight: true },
  { prefix: "~", value: 13000, caption: "viagens por mês" },
  { value: 417, caption: "municípios analisados" },
];

export const about = {
  title: "Desde 2022, um problema diferente em cada empresa por onde passei.",
  body: "Minha trajetória começa em desenvolvimento web fullstack, passa por RPA e dados, Cloud e DevSecOps, e chega a sistemas de produção com pagamento e tempo real. O fio comum é entregar de ponta a ponta: já atuei em cada camada, do banco de dados à interface e da infraestrutura ao app.",
};

export const education: Education[] = [
  { course: "Ciência da Computação", school: "UNIJORGE" },
  { course: "IA e Automação Digital", school: "UNIFECAF", inProgress: true },
];

export const certifications = ["AWS Certified Cloud Practitioner", "GitHub Foundations"];

export const languages: Language[] = [{ name: "Inglês", level: "A2–B1" }];

export const practices: Practice[] = [
  { title: "Backend e integrações", techs: ["Python", "Node.js", "PostgreSQL"], companies: ["motopema", "jvm", "bivotal"] },
  { title: "Web fullstack", techs: ["Next.js", "React.js", "TypeScript"], companies: ["motopema", "jvm", "bivotal"] },
  { title: "Mobile", techs: ["React Native"], companies: ["jvm"] },
  { title: "Automação e RPA", techs: ["Python", "Selenium"], companies: ["motopema", "tcm ba", "horus"] },
  { title: "Dados", techs: ["Pandas", "NumPy", "SQL"], companies: ["tcm ba", "horus"] },
  { title: "Cloud e DevOps", techs: ["AWS", "Terraform", "Docker", "Kubernetes"], companies: ["compass uol"] },
];

export const skillGroups: SkillGroup[] = [
  {
    layer: "linguagens",
    items: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "TypeScript", icon: "devicon-typescript-plain colored" },
      { name: "JavaScript", icon: "devicon-javascript-plain colored" },
      { name: "PHP", icon: "devicon-php-plain colored" },
    ],
    usedAt: "motopema · tcm ba · horus · jvm · bivotal",
  },
  {
    layer: "frameworks",
    items: [
      { name: "Node.js", icon: "devicon-nodejs-plain colored" },
      { name: "Next.js", icon: "devicon-nextjs-plain" },
      { name: "React.js", icon: "devicon-react-original colored" },
    ],
    usedAt: "motopema · jvm · bivotal",
  },
  {
    layer: "dados",
    items: [
      { name: "PostgreSQL", icon: "devicon-postgresql-plain colored" },
      { name: "Redis", icon: "devicon-redis-plain colored" },
      { name: "SQL" },
      { name: "NoSQL" },
    ],
    usedAt: "motopema · jvm · bivotal",
  },
  {
    layer: "cloud & devops",
    items: [
      { name: "AWS", icon: "devicon-amazonwebservices-plain-wordmark colored" },
      { name: "Docker", icon: "devicon-docker-plain colored" },
      { name: "Kubernetes", icon: "devicon-kubernetes-plain colored" },
      { name: "Terraform", icon: "devicon-terraform-plain colored" },
      { name: "CI/CD", emoji: "🔁" },
    ],
    usedAt: "compass uol",
  },
  {
    layer: "engenharia",
    items: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Testes automatizados", emoji: "✅" },
      { name: "Postman", icon: "devicon-postman-plain colored" },
      { name: "Insomnia", icon: "devicon-insomnia-plain colored" },
    ],
    usedAt: "todas",
  },
];

/**
 * Experience timeline range. Current jobs are drawn up to `asOf`,
 * a fixed date so the static build is deterministic.
 */
export const timeline: { startYear: number; endYear: number; asOf: YearMonth } = {
  startYear: 2022,
  endYear: 2026,
  asOf: "2026-11",
};

export const jobs: Job[] = [
  {
    company: "Grupo Motopema",
    title: "Engenheiro de Software Pleno",
    location: "Salvador, BA",
    start: "2026-03",
    end: null,
    role: "engineer",
    timeline: { label: "motopema", emphasis: true },
    highlights: [
      "Migração crítica do CRM Bitrix Cloud para On‑Premise em 15 dias, processando ~800 mil negócios com scripts em Python.",
      "Automações que reduziram o tempo do sistema IHS da Honda em >90% e integraram a captura de leads da OLX ao CRM.",
      "Checkout fullstack do zero (Python, Next.js, PostgreSQL) para múltiplas lojas, com PIX e cartões via Itaú e Santander.",
      "Manutenção diária da aplicação Bitrix24, em PHP.",
    ],
    resumeSummary:
      "Migração crítica do CRM Bitrix Cloud para On-Premise em 15 dias, processando ~800 mil negócios com scripts em Python. Automações que reduziram o tempo do sistema IHS da Honda em >90% e integraram leads da OLX ao CRM. Checkout fullstack do zero (Python, Next.js, PostgreSQL) com PIX e cartões via Itaú e Santander. Manutenção diária da aplicação Bitrix24, em PHP.",
  },
  {
    company: "JVM Transportes",
    title: "Engenheiro de Software Pleno",
    location: "Remoto",
    start: "2025-02",
    end: null,
    role: "engineer",
    timeline: { label: "jvm" },
    highlights: [
      "Aplicações Web (Next.js/Node.js) e Mobile (React Native) para logística: ~13.000 viagens mensais, mais de 2.100 passageiros e 30 empresas.",
      "Rastreamento em tempo real, do mobile para a web, para monitoramento contínuo das rotas.",
      "Manutenção contínua do ecossistema, com mais estabilidade e menos bugs reportados.",
    ],
    resumeSummary:
      "Aplicações Web (Next.js/Node.js) e Mobile (React Native) para logística: ~13.000 viagens mensais, mais de 2.100 passageiros e 30 empresas. Rastreamento em tempo real, do mobile para a web.",
  },
  {
    company: "TCM BA",
    companyFullName: "Tribunal de Contas dos Municípios do Estado da Bahia",
    resumeCompany: "Tribunal de Contas dos Municípios do Estado da Bahia (TCM BA)",
    title: "Estágio em Automação e Dados",
    location: "Salvador, BA",
    start: "2024-07",
    end: "2026-03",
    role: "intern",
    timeline: { label: "tcm ba" },
    highlights: [
      "RPA em Python para extrair trâmites do e-tcm, eliminando horas diárias de preenchimento manual de planilhas.",
      "Assistente virtual integrado ao WhatsApp corporativo, com alertas em tempo real sobre novos processos.",
      "Limpeza e análise da base de infraestrutura escolar dos 417 municípios da Bahia.",
    ],
    resumeSummary:
      "RPA em Python para extrair trâmites do e-tcm, eliminando horas diárias de preenchimento manual. Assistente virtual no WhatsApp corporativo com alertas em tempo real. Limpeza e análise da base de infraestrutura escolar dos 417 municípios da Bahia.",
  },
  {
    company: "Compass UOL",
    title: "Estágio em Cloud & DevSecOps",
    location: "Remoto",
    start: "2023-10",
    end: "2024-01",
    role: "intern",
    timeline: { label: "compass uol" },
    highlights: [
      "Provisionamento de infraestrutura na AWS com Terraform e práticas de DevSecOps; Docker e Kubernetes para orquestração.",
      "Pipelines CI/CD com Jenkins e GitLab CI em simulações de projetos reais.",
    ],
    resumeSummary:
      "Infraestrutura na AWS com Terraform e práticas de DevSecOps; Docker e Kubernetes; pipelines CI/CD com Jenkins e GitLab CI.",
  },
  {
    company: "Horus CDA",
    title: "Estágio em Automação e Dados",
    location: "Salvador, BA",
    start: "2023-08",
    end: "2023-10",
    role: "intern",
    timeline: { label: "horus cda" },
    highlights: [
      "RPA com Python para clientes corporativos, reduzindo o tempo de execução em até 40%.",
      "Coleta e preparação de dados com Pandas, NumPy e Selenium para relatórios e dashboards.",
    ],
    resumeSummary:
      "RPA com Python para clientes corporativos, reduzindo o tempo de execução em até 40%. Preparação de dados com Pandas, NumPy e Selenium.",
  },
  {
    company: "Bivotal",
    title: "Engenheiro de Software Junior",
    location: "Remoto",
    start: "2022-02",
    end: "2022-07",
    role: "engineer",
    timeline: { label: "bivotal" },
    highlights: [
      "MVP de um CRM web do zero, com React.js, Node.js, TypeScript, Firebase e PostgreSQL.",
      "Módulos de dashboards e relatórios personalizados, com integração fullstack completa.",
    ],
    resumeSummary:
      "MVP de um CRM web do zero com React.js, Node.js, TypeScript, Firebase e PostgreSQL; módulos de dashboards e relatórios.",
  },
];

export const featuredProject: FeaturedProject = {
  label: "run 01 · grupo motopema · 2026",
  title: "Um CRM inteiro, da nuvem para",
  titleNoWrap: "On‑Premise",
  description:
    "Migração crítica do Bitrix Cloud para a infraestrutura própria do grupo, feita com scripts em Python.",
  tags: [
    { name: "python", icon: "devicon-python-plain" },
    { name: "bitrix24", brand: "bitrix24" },
  ],
  metrics: [
    { value: 800, suffix: "k", caption: "negócios processados", highlight: true },
    { value: 15, caption: "dias de prazo" },
  ],
};

export const projectCards: ProjectCard[] = [
  {
    label: "run 02 · grupo motopema · 2026",
    title: "PIX e cartão em um checkout próprio para as lojas do grupo",
    description:
      "Sistema fullstack implementado do zero, com PIX e cartões integrados aos provedores Itaú e Santander.",
    facts: [
      ["pagamento", "pix · cartão"],
      ["provedores", "itaú · santander"],
    ],
    tags: [
      { name: "python", icon: "devicon-python-plain colored" },
      { name: "next.js", icon: "devicon-nextjs-plain" },
      { name: "postgresql", icon: "devicon-postgresql-plain colored" },
    ],
  },
  {
    label: "run 03 · jvm transportes · 2025",
    title: "Rotas acompanhadas em tempo real, do app ao painel",
    description:
      "Posição enviada pelo app mobile e acompanhada no painel web, para monitoramento contínuo das rotas pelos operadores.",
    facts: [
      ["viagens/mês", "~13.000"],
      ["passageiros · empresas", "2.100+ · 30"],
    ],
    tags: [
      { name: "next.js", icon: "devicon-nextjs-plain" },
      { name: "node.js", icon: "devicon-nodejs-plain colored" },
      { name: "react native", icon: "devicon-react-original colored" },
    ],
  },
];

export const compactProject: CompactProject = {
  label: "run 04 · tcm ba · 2024–26",
  title: "Novos processos avisados no WhatsApp, trâmites extraídos por RPA",
  description: "Assistente virtual no WhatsApp corporativo e automação em Python sobre o e-tcm.",
  tags: [
    { name: "python", icon: "devicon-python-plain colored" },
    { name: "rpa", emoji: "🤖" },
  ],
};

const str = (text: string): CodeToken => ({ kind: "string", text });

/** Hero code snippet. Indentation uses real tab characters. */
export const codeSnippet: { fileName: string; language: string; lines: CodeLine[] } = {
  fileName: "taciano.py",
  language: "python",
  lines: [
    [{ kind: "keyword", text: "class" }, { text: " " }, { kind: "name", text: "Taciano" }, { text: ":" }],
    [{ text: "\tcargo = " }, str('"Engenheiro de Software Pleno"')],
    [{ text: "\tbase = " }, str('"Salvador, BA"')],
    [],
    [{ text: "\tstack = {" }],
    [{ text: "\t\t" }, str('"linguagens"'), { text: ": [" }, str('"Python"'), { text: ", " }, str('"TypeScript"'), { text: "]," }],
    [{ text: "\t\t" }, str('"frameworks"'), { text: ": [" }, str('"Node.js"'), { text: ", " }, str('"Next.js"'), { text: "]," }],
    [{ text: "\t\t" }, str('"dados"'), { text: ": [" }, str('"PostgreSQL"'), { text: ", " }, str('"Redis"'), { text: "]," }],
    [{ text: "\t\t" }, str('"cloud"'), { text: ": [" }, str('"AWS"'), { text: ", " }, str('"Docker"'), { text: "]," }],
    [{ text: "\t}" }],
    [],
    [{ text: "\t" }, { kind: "keyword", text: "def" }, { text: " " }, { kind: "name", text: "construir" }, { text: "(self, problema):" }],
    [{ text: "\t\t" }, { kind: "keyword", text: "return" }, { text: " problema.resolver(self.stack)" }],
  ],
};
