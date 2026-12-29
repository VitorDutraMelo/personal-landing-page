import type { L10n } from '../i18n';

export const services: { title: L10n; text: L10n }[] = [
  { title: { en: 'API development', pt: 'Desenvolvimento de APIs' }, text: { en: 'REST APIs, authentication and a clear architecture.', pt: 'APIs REST, autenticação e uma arquitetura clara.' } },
  { title: { en: 'Databases', pt: 'Bancos de dados' }, text: { en: 'Modelling, optimisation and integration of relational databases.', pt: 'Modelagem, otimização e integração de bancos relacionais.' } },
  { title: { en: 'Integrations', pt: 'Integrações' }, text: { en: 'Connecting systems, external services and automations.', pt: 'Comunicação entre sistemas, serviços externos e automações.' } },
  { title: { en: 'Web development', pt: 'Desenvolvimento web' }, text: { en: 'Responsive applications and websites with modern interfaces.', pt: 'Aplicações e sites responsivos com interfaces modernas.' } },
];

export const experience: { role: L10n; company: string; period: L10n; text: L10n }[] = [
  {
    role: { en: 'Backend Developer', pt: 'Desenvolvedor Back-end' },
    company: 'Freelance',
    period: { en: 'Jan 2022 – present', pt: 'jan. 2022 – hoje' },
    text: {
      en: 'REST APIs in Node.js and Express for clients, with JWT authentication, reusable middleware and database query optimisation. Projects include a digital wallet API and a booking system for a barbershop.',
      pt: 'APIs REST em Node.js e Express para clientes, com autenticação JWT, middlewares reutilizáveis e otimização de consultas ao banco. Entre os projetos, uma API de carteira digital e um sistema de agendamento para barbearia.',
    },
  },
  {
    role: { en: 'Systems Analyst', pt: 'Analista de Sistemas' },
    company: 'GOX',
    period: { en: 'May 2024 – Feb 2025', pt: 'mai. 2024 – fev. 2025' },
    text: {
      en: 'System and API analysis to find backend issues early, with reproducible bug reports and documentation shared across teams.',
      pt: 'Análise de sistemas e APIs para encontrar falhas no back-end mais cedo, com relatos de erro reproduzíveis e documentação compartilhada entre equipes.',
    },
  },
  {
    role: { en: 'IT & Network Technician', pt: 'Técnico de TI e Redes' },
    company: 'Casa Rena S.A.',
    period: { en: 'Dec 2021 – Mar 2024', pt: 'dez. 2021 – mar. 2024' },
    text: {
      en: 'Network and infrastructure troubleshooting, technical support, and setup and maintenance of company devices.',
      pt: 'Diagnóstico de redes e infraestrutura, suporte técnico e configuração e manutenção dos equipamentos da empresa.',
    },
  },
];

export const skills: { group: L10n; items: L10n<string[]> }[] = [
  { group: { en: 'Backend', pt: 'Back-end' }, items: { en: ['Node.js', 'TypeScript', 'Express.js', 'REST APIs', 'JWT authentication', 'Integrations', 'Python'], pt: ['Node.js', 'TypeScript', 'Express.js', 'APIs REST', 'Autenticação JWT', 'Integrações', 'Python'] } },
  { group: { en: 'Data', pt: 'Dados' }, items: { en: ['PostgreSQL', 'Prisma', 'MySQL', 'MongoDB'], pt: ['PostgreSQL', 'Prisma', 'MySQL', 'MongoDB'] } },
  { group: { en: 'Quality and delivery', pt: 'Qualidade e entrega' }, items: { en: ['Automated tests', 'Git and GitHub', 'GitHub Actions', 'Docker', 'Linux'], pt: ['Testes automatizados', 'Git e GitHub', 'GitHub Actions', 'Docker', 'Linux'] } },
  { group: { en: 'Front end', pt: 'Front-end' }, items: { en: ['React', 'JavaScript', 'HTML', 'CSS'], pt: ['React', 'JavaScript', 'HTML', 'CSS'] } },
];

/** Public repositories only. Never add a commercial product here. */
export const technicalProjects: { name: string; text: L10n; stack: string; url: string }[] = [
  { name: 'Link Analytics', text: { en: 'URL shortener with click analytics, ownership-protected data and full OpenAPI documentation.', pt: 'Encurtador de URLs com análise de cliques, dados protegidos por dono e documentação OpenAPI completa.' }, stack: 'TypeScript · Express 5 · PostgreSQL · Prisma · Vitest', url: 'https://github.com/VitorDutraMelo/link-analytics' },
  { name: 'Payment & Wallet API', text: { en: 'Digital wallet with deposits, atomic transfers between users and JWT authentication.', pt: 'Carteira digital com depósitos, transferências atômicas entre usuários e autenticação JWT.' }, stack: 'Node.js · Express · PostgreSQL · Prisma · JWT', url: 'https://github.com/VitorDutraMelo/payment-wallet-api' },
  { name: 'TaskFlow API', text: { en: 'Task management API that sends e-mail notifications through Mailgun.', pt: 'API de gestão de tarefas que envia notificações por e-mail pelo Mailgun.' }, stack: 'TypeScript · Express · Prisma · Zod · Vitest', url: 'https://github.com/VitorDutraMelo/taskflow-api' },
  { name: 'Retail POS API', text: { en: 'Point-of-sale backend with products, users and transactional sales.', pt: 'Back-end de ponto de venda com produtos, usuários e vendas transacionais.' }, stack: 'TypeScript · Express · PostgreSQL · Prisma · JWT', url: 'https://github.com/VitorDutraMelo/retail-pos-system' },
  { name: 'Transaction Statistics API', text: { en: 'Real-time statistics over a sliding time window, built for the Itaú backend challenge.', pt: 'Estatísticas em tempo real sobre uma janela de tempo, feita para o desafio back-end do Itaú.' }, stack: 'Java 21 · Spring Boot · JUnit', url: 'https://github.com/VitorDutraMelo/Desafio_ITAU' },
  { name: 'ShiftMark', text: { en: 'Offline-first app for shift workers: time clock, earnings and PDF invoices.', pt: 'App offline para quem trabalha por turno: ponto, ganhos e faturas em PDF.' }, stack: 'React · TypeScript · IndexedDB', url: 'https://github.com/VitorDutraMelo/shiftmark' },
];

/** Work already shown on the previous version of the site. The code is private, so there are no links. */
export const collaborations: { name: string; text: L10n; stack: string }[] = [
  { name: 'The Club', text: { en: 'Social fitness platform with challenges, rankings and rewards.', pt: 'Plataforma fitness social com desafios, rankings e recompensas.' }, stack: 'Node.js · TypeScript · Express · PostgreSQL · Prisma' },
  { name: 'PIKO', text: { en: 'Virtual companion for children, with tasks, rewards and an app for parents.', pt: 'Assistente virtual infantil com tarefas, recompensas e aplicativo dos pais.' }, stack: 'C++ · LVGL · ESP32 · Node.js' },
  { name: 'TradePulse', text: { en: 'Market analysis platform with signals and indicators, for information only.', pt: 'Plataforma de análise de mercado com sinais e indicadores, apenas informativa.' }, stack: 'Python · Node.js · TypeScript · React' },
  { name: 'LoyaltyQR', text: { en: 'QR-code loyalty platform for local businesses, in development.', pt: 'Plataforma de fidelidade com QR Code para negócios locais, em desenvolvimento.' }, stack: 'Node.js · TypeScript · PostgreSQL' },
];

export const journey: { title: L10n; text: L10n }[] = [
  { title: { en: 'Where it began', pt: 'Onde tudo começou' }, text: { en: 'Curiosity led me to find out how systems, computers and networks work. That is how my path in technology started.', pt: 'Minha curiosidade pela tecnologia me levou a descobrir como sistemas, computadores e redes funcionam. Foi assim que comecei a construir minha trajetória.' } },
  { title: { en: 'First steps', pt: 'Meus primeiros passos' }, text: { en: 'I worked with networks, technical support and systems analysis. I learned to investigate problems, reproduce errors and understand what users really need.', pt: 'Trabalhei com redes, suporte técnico e análise de sistemas. Aprendi a investigar problemas, reproduzir erros e compreender as necessidades reais dos usuários.' } },
  { title: { en: 'From ideas to code', pt: 'Transformando ideias em código' }, text: { en: 'I specialised in backend development with Node.js, TypeScript, PostgreSQL and APIs, and began building my own digital products.', pt: 'Eu me especializei em desenvolvimento back-end com Node.js, TypeScript, PostgreSQL e APIs, e comecei a desenvolver meus próprios produtos digitais.' } },
  { title: { en: 'London', pt: 'Londres' }, text: { en: 'Today I live in London. My goal is to create solutions that matter, work with good teams and turn ideas into real products.', pt: 'Hoje moro em Londres. Meu objetivo é criar soluções de impacto, colaborar com boas equipes e transformar ideias em produtos reais.' } },
];
