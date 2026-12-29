import type { ImageMetadata } from 'astro';
import type { L10n } from '../i18n';

import lqHero from '../assets/products/london-quest/square-night.webp';
import lqDay from '../assets/products/london-quest/square-day.webp';
import lqPub from '../assets/products/london-quest/pub.webp';
import lqCafe from '../assets/products/london-quest/cafe.webp';
import lqLibrary from '../assets/products/london-quest/library.webp';
import lqLogo from '../assets/products/london-quest/logo.webp';

import fcHero from '../assets/products/focus-coffee/hero.png';
import fcCard from '../assets/products/focus-coffee/card.webp';
import fcHomeEn from '../assets/products/focus-coffee/home-en.webp';
import fcHomePt from '../assets/products/focus-coffee/home-pt.webp';
import fcFocusEn from '../assets/products/focus-coffee/focus-en.webp';
import fcFocusPt from '../assets/products/focus-coffee/focus-pt.webp';
import fcTasksEn from '../assets/products/focus-coffee/tasks-en.webp';
import fcTasksPt from '../assets/products/focus-coffee/tasks-pt.webp';
import fcStatsEn from '../assets/products/focus-coffee/stats-en.webp';
import fcStatsPt from '../assets/products/focus-coffee/stats-pt.webp';
import fcLogo from '../assets/products/focus-coffee/logo.png';

import tvCard from '../assets/products/the-vilage/card.webp';
import tvDay from '../assets/products/the-vilage/scene-day.webp';
import tvNight from '../assets/products/the-vilage/scene-night.webp';
import tvForest from '../assets/products/the-vilage/dark-forest.webp';
import tvMap from '../assets/products/the-vilage/world-map.webp';
import tvPoster from '../assets/products/the-vilage/trailer-poster.webp';
import tvLogo from '../assets/products/the-vilage/logo.png';

import pfHero from '../assets/products/porquin-finance/hero.png';
import pfCard from '../assets/products/porquin-finance/card.png';
import pfLogo from '../assets/products/porquin-finance/logo.png';

export interface Picture {
  src: L10n<ImageMetadata>;
  alt: L10n;
}

export interface Link {
  url: L10n;
  label: L10n;
}

export type Availability = 'open-beta' | 'live' | 'waitlist' | 'in-development';

export interface Product {
  slug: string;
  name: string;
  /** Highest number first. The first visible product fills the main banner on the home page and on /links. */
  priority: number;
  /** false removes the product from every page, the sitemap and the links hub. */
  visible: boolean;
  icon: 'bridge' | 'coffee' | 'sprout' | 'piggy';
  tagline: L10n;
  /** Short text for cards. */
  summary: L10n;
  /** Paragraphs for the product page. */
  intro: L10n<string[]>;
  features: { title: L10n; text: L10n }[];
  availability: Availability;
  /** The honest one-line status shown beside the name. */
  status: L10n;
  /** The longer explanation on the product page. */
  statusDetail: L10n;
  platforms: L10n;
  languages: L10n;
  price?: L10n;
  logo: ImageMetadata;
  /** Wide picture: main banner and product page. `position` is the CSS object-position. */
  hero: Picture & { position?: string };
  card: Picture & { position?: string };
  gallery: (Picture & { caption: L10n; shape: 'wide' | 'phone' | 'tall' })[];
  /** Required when the gallery has pictures. An empty gallery hides the section. */
  galleryNote?: L10n;
  /** Official links. Leave a field out when there is no confirmed address: nothing is shown for it. */
  website?: L10n;
  signup?: Link;
  /** Opens the product itself, or an official download page. */
  download?: Link;
  /** Shown as the button when the product has neither sign-up nor access yet. */
  follow?: Link;
  extraLinks?: Link[];
  trailer?: { src: string; poster: ImageMetadata; page: L10n; note: L10n };
  schema: { type: 'VideoGame' | 'SoftwareApplication'; category: string };
}

const same = <T>(value: T): L10n<T> => ({ en: value, pt: value });
const pic = (src: ImageMetadata, en: string, pt: string): Picture => ({ src: same(src), alt: { en, pt } });

const products: Product[] = [
  {
    slug: 'london-quest',
    name: 'London Quest',
    priority: 100,
    visible: true,
    icon: 'bridge',
    tagline: { en: 'Learn English. Explore London.', pt: 'Aprenda inglês. Explore Londres.' },
    summary: {
      en: 'A multiplayer pixel-art London for practising real British English.',
      pt: 'Uma Londres multijogador em pixel art para praticar inglês britânico de verdade.',
    },
    intro: {
      en: [
        'London Quest is a social multiplayer game for learning and practising British English. You make a character, walk into a small, recognisable London and meet other people who are learning too.',
        'Chat with the locals, try everyday situations at your own level and build your own word notebook. The world is the classroom.',
      ],
      pt: [
        'London Quest é um jogo social multijogador para aprender e praticar inglês britânico. Você cria um personagem, entra em uma Londres pequena e reconhecível e encontra outras pessoas que também estão aprendendo.',
        'Converse com os moradores, experimente situações do dia a dia no seu nível e monte seu próprio caderno de palavras. O mundo é a sala de aula.',
      ],
    },
    features: [
      { title: { en: 'Explore four places', pt: 'Explore quatro lugares' }, text: { en: 'A London square, a pub, a café and a library, all entered through real doors.', pt: 'Uma praça londrina, um pub, um café e uma biblioteca, sempre entrando pela porta.' } },
      { title: { en: 'Talk to real people', pt: 'Converse com pessoas reais' }, text: { en: 'Text chat, friends, groups and voice, including conversations around a table.', pt: 'Chat, amigos, grupos e voz, inclusive conversas em volta de uma mesa.' } },
      { title: { en: 'Practise at your level', pt: 'Pratique no seu nível' }, text: { en: 'Conversations with eight locals at beginner, intermediate and advanced level.', pt: 'Conversas com oito moradores nos níveis iniciante, intermediário e avançado.' } },
      { title: { en: 'Keep a word notebook', pt: 'Monte um caderno de palavras' }, text: { en: 'Save the expressions you meet and come back to practise them.', pt: 'Guarde as expressões que encontrar e volte para praticá-las.' } },
      { title: { en: 'Make it yours', pt: 'Deixe do seu jeito' }, text: { en: 'Create your own character and explore with a companion.', pt: 'Crie seu personagem e explore com um companheiro.' } },
      { title: { en: 'Play in your browser', pt: 'Jogue no navegador' }, text: { en: 'Works on computers and phones, and can be installed as a web app.', pt: 'Funciona no computador e no celular, e pode ser instalado como app web.' } },
    ],
    availability: 'open-beta',
    status: { en: 'Free beta · 18+ · limited places', pt: 'Beta gratuito · 18+ · vagas limitadas' },
    statusDetail: {
      en: 'The first beta is free, for adults (18+), with limited places. The game shows whether there are places left.',
      pt: 'O primeiro beta é gratuito, para maiores de 18 anos e com vagas limitadas. O próprio jogo mostra se ainda há vagas.',
    },
    platforms: { en: 'Web, on computers and phones', pt: 'Web, no computador e no celular' },
    languages: { en: 'British English and Brazilian Portuguese', pt: 'Inglês britânico e português do Brasil' },
    price: { en: 'Free during the beta', pt: 'Gratuito durante o beta' },
    logo: lqLogo,
    hero: { ...pic(lqHero, 'The London Quest square at night: two players by the fountain under glowing street lamps', 'A praça do London Quest à noite: dois jogadores junto à fonte, sob os postes acesos'), position: '50% 42%' },
    card: { ...pic(lqDay, 'The London Quest square by day', 'A praça do London Quest de dia'), position: '50% 40%' },
    gallery: [
      { ...pic(lqDay, 'Two players greet each other by the fountain in the square', 'Dois jogadores se cumprimentam junto à fonte da praça'), caption: { en: 'The square by day', pt: 'A praça de dia' }, shape: 'wide' },
      { ...pic(lqPub, 'A brick-walled pub with a bar, a fireplace and players at a table', 'Um pub de tijolos com balcão, lareira e jogadores à mesa'), caption: { en: 'The Kettle & Crown, the pub', pt: 'The Kettle & Crown, o pub' }, shape: 'wide' },
      { ...pic(lqCafe, 'A bright café with wooden floors, armchairs and a counter', 'Um café claro com piso de madeira, poltronas e balcão'), caption: { en: 'Bramble & Bean, the café', pt: 'Bramble & Bean, o café' }, shape: 'wide' },
      { ...pic(lqLibrary, 'A library with bookshelves, study tables and a reception desk', 'Uma biblioteca com estantes, mesas de estudo e recepção'), caption: { en: 'Hartwell Library', pt: 'Hartwell Library, a biblioteca' }, shape: 'wide' },
    ],
    galleryNote: { en: 'Real captures from the game, without the interface.', pt: 'Capturas reais do jogo, sem a interface.' },
    website: { en: 'https://playlondonquest.com/', pt: 'https://playlondonquest.com/pt/' },
    // The game itself: "sign in or create an account" is on its first screen, as on the official website's button.
    signup: {
      url: same('https://play.playlondonquest.com/'),
      label: { en: 'Join the beta', pt: 'Participar do beta' },
    },
    extraLinks: [
      { url: { en: 'https://playlondonquest.com/quiz/', pt: 'https://playlondonquest.com/pt/quiz/' }, label: { en: 'Test your English', pt: 'Teste seu inglês' } },
    ],
    schema: { type: 'VideoGame', category: 'GameApplication' },
  },
  {
    slug: 'focus-coffee',
    name: 'Focus Coffee',
    priority: 80,
    visible: true,
    icon: 'coffee',
    tagline: { en: 'Your time. Your coffee. Your focus.', pt: 'Seu tempo. Seu café. Seu foco.' },
    summary: {
      en: 'A cosy focus timer with tasks and rewards that build your own café.',
      pt: 'Um timer de foco aconchegante, com tarefas e recompensas que constroem o seu café.',
    },
    intro: {
      en: [
        'Focus Coffee is a cosy, gamified productivity app. Start a focus session, get your work done, and the minutes you concentrate turn into coins and experience.',
        'Spend them to decorate and grow your own illustrated coffee shop, with a barista, Mocha the cat and a café that changes with the time of day.',
      ],
      pt: [
        'Focus Coffee é um aplicativo de produtividade gamificado e aconchegante. Comece uma sessão de foco, faça o seu trabalho e veja os minutos de concentração virarem moedas e experiência.',
        'Use as moedas para decorar e fazer crescer a sua própria cafeteria ilustrada, com barista, a gata Mocha e um café que muda conforme a hora do dia.',
      ],
    },
    features: [
      { title: { en: 'Focus your way', pt: 'Foque do seu jeito' }, text: { en: 'Classic, Pomodoro, Deep Focus and custom sessions from 5 to 180 minutes.', pt: 'Sessões clássicas, Pomodoro, Foco Profundo e personalizadas, de 5 a 180 minutos.' } },
      { title: { en: 'Plan your tasks', pt: 'Organize suas tarefas' }, text: { en: 'Categories, priorities and due dates, with the time you spent on each one.', pt: 'Categorias, prioridades e prazos, com o tempo dedicado a cada uma.' } },
      { title: { en: 'Build your café', pt: 'Monte seu café' }, text: { en: 'More than 60 items to earn with coins, across five stages of growth.', pt: 'Mais de 60 itens para conquistar com moedas, em cinco estágios de crescimento.' } },
      { title: { en: 'Goals and missions', pt: 'Metas e missões' }, text: { en: 'Daily and weekly goals, 29 achievements and rest days that keep your streak.', pt: 'Metas diárias e semanais, 29 conquistas e dias de descanso que preservam a sequência.' } },
      { title: { en: 'See your progress', pt: 'Veja seu progresso' }, text: { en: 'Statistics by day, week and month, including your most productive hours.', pt: 'Estatísticas por dia, semana e mês, inclusive seus horários mais produtivos.' } },
      { title: { en: 'Private and offline', pt: 'Privado e offline' }, text: { en: 'No account needed. Your progress stays on your device.', pt: 'Sem conta. Seu progresso fica no seu aparelho.' } },
    ],
    availability: 'live',
    status: { en: 'Web app live · Android in testing', pt: 'App web no ar · Android em testes' },
    statusDetail: {
      en: 'The web version is live and free. The Android app is being tested and is not on Google Play yet.',
      pt: 'A versão web está no ar e é gratuita. O app Android está em testes e ainda não está no Google Play.',
    },
    platforms: { en: 'Web, installable on phones and computers', pt: 'Web, instalável no celular e no computador' },
    languages: { en: 'British English and Brazilian Portuguese', pt: 'Inglês britânico e português do Brasil' },
    price: { en: 'Free on the web', pt: 'Gratuito na web' },
    logo: fcLogo,
    hero: { ...pic(fcHero, 'The illustrated Focus Coffee café: a barista, the cat Mocha asleep on the floor and a round window', 'A cafeteria ilustrada do Focus Coffee: barista, a gata Mocha dormindo no chão e uma janela redonda'), position: '68% 50%' },
    card: pic(fcCard, 'The Focus Coffee café with its barista and Mocha the cat', 'A cafeteria do Focus Coffee com a barista e a gata Mocha'),
    gallery: [
      { src: { en: fcHomeEn, pt: fcHomePt }, alt: { en: 'Home screen with the café and the Start Focus button', pt: 'Tela inicial com a cafeteria e o botão de começar o foco' }, caption: { en: 'Your café', pt: 'Seu café' }, shape: 'phone' },
      { src: { en: fcFocusEn, pt: fcFocusPt }, alt: { en: 'A focus session with the countdown running', pt: 'Uma sessão de foco com a contagem em andamento' }, caption: { en: 'Focus session', pt: 'Sessão de foco' }, shape: 'phone' },
      { src: { en: fcTasksEn, pt: fcTasksPt }, alt: { en: 'Task list with priorities and due dates', pt: 'Lista de tarefas com prioridades e prazos' }, caption: { en: 'Tasks', pt: 'Tarefas' }, shape: 'phone' },
      { src: { en: fcStatsEn, pt: fcStatsPt }, alt: { en: 'Statistics with a chart of the last 14 days', pt: 'Estatísticas com o gráfico dos últimos 14 dias' }, caption: { en: 'Statistics', pt: 'Estatísticas' }, shape: 'phone' },
    ],
    galleryNote: { en: 'Real screenshots with sample data.', pt: 'Telas reais com dados de exemplo.' },
    download: {
      url: same('https://focus-coffee.vitordutra1125.workers.dev/'),
      label: { en: 'Open the web app', pt: 'Abrir o app web' },
    },
    schema: { type: 'SoftwareApplication', category: 'ProductivityApplication' },
  },
  {
    slug: 'the-vilage',
    name: 'The Vilage',
    priority: 60,
    visible: true,
    icon: 'sprout',
    tagline: { en: 'Your real-life journey. Your fantasy world.', pt: 'Sua jornada real. Seu mundo de fantasia.' },
    summary: {
      en: 'A cosy medieval game where your real habits help a village grow.',
      pt: 'Um jogo medieval aconchegante em que seus hábitos reais fazem uma vila crescer.',
    },
    intro: {
      en: [
        'The Vilage is a cosy medieval RPG in pixel art. The habits you keep in real life become quests: reading, training, studying, resting.',
        'Every quest you complete makes your hero stronger and helps a forgotten village come back to life. Rest is never punished.',
      ],
      pt: [
        'The Vilage é um RPG medieval aconchegante em pixel art. Os hábitos da sua vida real viram missões: ler, treinar, estudar, descansar.',
        'Cada missão cumprida fortalece o seu herói e ajuda uma vila esquecida a voltar à vida. Descansar nunca é punido.',
      ],
    },
    features: [
      { title: { en: 'Turn habits into quests', pt: 'Transforme hábitos em missões' }, text: { en: 'Choose your habits and the days you want to keep them.', pt: 'Escolha seus hábitos e os dias em que quer cumpri-los.' } },
      { title: { en: 'Choose your hero', pt: 'Escolha seu herói' }, text: { en: 'Mage, Warlock, Archer or Berserker, with a look of your own.', pt: 'Mago, Bruxo, Arqueiro ou Berserker, com a sua aparência.' } },
      { title: { en: 'Build the village', pt: 'Construa a vila' }, text: { en: 'Raise homes, lay out paths and welcome the villagers who move in.', pt: 'Erga casas, trace caminhos e receba os moradores que chegam.' } },
      { title: { en: 'Farm and raise animals', pt: 'Plante e crie animais' }, text: { en: 'Crops ripen over real days, and the stable fills with hens, sheep and cows.', pt: 'As colheitas amadurecem em dias reais, e o estábulo se enche de galinhas, ovelhas e vacas.' } },
      { title: { en: 'Explore the kingdom', pt: 'Explore o reino' }, text: { en: 'Six regions on an illustrated world map, each unlocked in its own way.', pt: 'Seis regiões em um mapa-múndi ilustrado, cada uma desbloqueada de um jeito.' } },
      { title: { en: 'Day and night follow your clock', pt: 'Dia e noite pelo seu relógio' }, text: { en: 'Windows and the campfire glow when it is dark where you live.', pt: 'As janelas e a fogueira brilham quando escurece onde você mora.' } },
    ],
    availability: 'waitlist',
    status: { en: 'In development · launch list open', pt: 'Em desenvolvimento · lista de lançamento aberta' },
    statusDetail: {
      en: 'The game is not open to the public yet and has no release date. Join the launch list to be told when it comes out.',
      pt: 'O jogo ainda não está aberto ao público e não tem data de lançamento. Entre na lista para ser avisado quando ele sair.',
    },
    platforms: { en: 'To be announced', pt: 'A anunciar' },
    languages: { en: 'British English and Brazilian Portuguese', pt: 'Inglês britânico e português do Brasil' },
    logo: tvLogo,
    hero: { ...pic(tvDay, 'The village by day: a house, the watchtower, a campfire and villagers in a forest clearing', 'A vila de dia: uma casa, a torre de vigia, a fogueira e os moradores em uma clareira na floresta'), position: '50% 56%' },
    card: pic(tvCard, 'The village in a forest clearing, with its watchtower and villagers', 'A vila em uma clareira na floresta, com a torre de vigia e os moradores'),
    gallery: [
      { ...pic(tvNight, 'The same village at night, with lit windows and the campfire glowing', 'A mesma vila à noite, com janelas acesas e a fogueira brilhando'), caption: { en: 'The village at night', pt: 'A vila à noite' }, shape: 'wide' },
      { ...pic(tvForest, 'The hero on a path through the Dark Forest', 'O herói em uma trilha da Floresta Sombria'), caption: { en: 'Exploring the Dark Forest', pt: 'Explorando a Floresta Sombria' }, shape: 'wide' },
      { ...pic(tvMap, 'The illustrated world map, with the Central Village in the middle', 'O mapa-múndi ilustrado, com a Vila Central no meio'), caption: { en: 'The world map', pt: 'O mapa-múndi' }, shape: 'tall' },
    ],
    galleryNote: { en: 'Real captures from the current version. Features and art can still change.', pt: 'Capturas reais da versão atual. Funções e arte ainda podem mudar.' },
    website: { en: 'https://thevilage.net/', pt: 'https://thevilage.net/pt/' },
    signup: {
      url: { en: 'https://thevilage.net/#launch', pt: 'https://thevilage.net/pt/#launch' },
      label: { en: 'Join the launch list', pt: 'Entrar na lista de lançamento' },
    },
    extraLinks: [{ url: same('https://www.instagram.com/thevilagegame/'), label: { en: 'The Vilage on Instagram', pt: 'The Vilage no Instagram' } }],
    trailer: {
      src: 'https://thevilage.net/media/trailer-720p.mp4',
      poster: tvPoster,
      page: { en: 'https://thevilage.net/', pt: 'https://thevilage.net/pt/' },
      note: { en: '55 seconds, with sound. On-screen text in Brazilian Portuguese.', pt: '55 segundos, com som. Textos em português do Brasil.' },
    },
    schema: { type: 'VideoGame', category: 'GameApplication' },
  },
  {
    slug: 'porquin-finance',
    name: 'Porquin Finance',
    priority: 40,
    visible: true,
    icon: 'piggy',
    tagline: { en: 'Small savings. Big achievements.', pt: 'Pequenas economias. Grandes conquistas.' },
    summary: {
      en: 'A calm, private way to organise your accounts, spending and goals.',
      pt: 'Um jeito calmo e privado de organizar contas, gastos e metas.',
    },
    intro: {
      en: [
        'Porquin Finance is a calm, private personal-finance organiser. It brings income, spending, accounts, savings goals and recurring bills into one clear picture.',
        'Porquin is an organiser, not a bank: it never moves your money and never asks for bank passwords or full card numbers.',
      ],
      pt: [
        'Porquin Finance é um organizador financeiro pessoal, calmo e privado. Ele reúne receitas, gastos, contas, metas de economia e contas recorrentes em uma visão clara.',
        'O Porquin é um organizador, não um banco: nunca movimenta o seu dinheiro nem pede senhas bancárias ou o número completo do cartão.',
      ],
    },
    features: [
      { title: { en: 'See the whole month', pt: 'Veja o mês inteiro' }, text: { en: 'Balance, income and spending, compared with the month before.', pt: 'Saldo, receitas e gastos, comparados com o mês anterior.' } },
      { title: { en: 'All your accounts', pt: 'Todas as suas contas' }, text: { en: 'Current, savings, cash and cards, in pounds, reais, dollars or euros.', pt: 'Conta corrente, poupança, dinheiro e cartões, em libras, reais, dólares ou euros.' } },
      { title: { en: 'Goals and savings pots', pt: 'Metas e cofrinhos' }, text: { en: 'Set a target and a deadline, and see how much to save each month.', pt: 'Defina um valor e um prazo e veja quanto guardar por mês.' } },
      { title: { en: 'Plan your bills', pt: 'Planeje suas contas' }, text: { en: 'Recurring bills on a calendar, with alerts for anything overdue.', pt: 'Contas recorrentes em um calendário, com alertas de atraso.' } },
      { title: { en: 'Clear reports', pt: 'Relatórios claros' }, text: { en: 'Spending by category and period, with trends and averages.', pt: 'Gastos por categoria e período, com tendências e médias.' } },
      { title: { en: 'No ads', pt: 'Sem anúncios' }, text: { en: 'Your data is yours to export or delete, and is never used for ads.', pt: 'Seus dados são seus para exportar ou apagar, e nunca são usados em anúncios.' } },
    ],
    availability: 'in-development',
    status: { en: 'In development · not released yet', pt: 'Em desenvolvimento · ainda não lançado' },
    statusDetail: {
      en: 'It is not available to the public, on the web or in app stores, and has no release date.',
      pt: 'Ainda não está disponível ao público, na web ou nas lojas, e não tem data de lançamento.',
    },
    platforms: { en: 'Web and Android planned for launch', pt: 'Web e Android previstos para o lançamento' },
    languages: { en: 'British English and Brazilian Portuguese', pt: 'Inglês britânico e português do Brasil' },
    logo: pfLogo,
    hero: { ...pic(pfHero, 'Illustration: a piggy bank beside four growing stacks of coins', 'Ilustração: um cofrinho ao lado de quatro pilhas de moedas que crescem'), position: '61% 60%' },
    card: pic(pfCard, 'Illustration: a piggy bank beside growing stacks of coins', 'Ilustração: um cofrinho ao lado de pilhas de moedas que crescem'),
    gallery: [],
    follow: {
      url: same('https://instagram.com/vitormelodev'),
      label: { en: 'Follow on Instagram', pt: 'Acompanhar no Instagram' },
    },
    schema: { type: 'SoftwareApplication', category: 'FinanceApplication' },
  },
];

export const visibleProducts = products.filter((p) => p.visible).sort((a, b) => b.priority - a.priority);

/** The banner product, then the cards. */
export const [featured, ...others] = visibleProducts as [Product, ...Product[]];

/** The one button that matters for a product, given what is really available. */
export const primaryLink = (p: Product): (Link & { kind: 'signup' | 'open' | 'follow' }) | undefined =>
  p.signup ? { ...p.signup, kind: 'signup' } : p.download ? { ...p.download, kind: 'open' } : p.follow ? { ...p.follow, kind: 'follow' } : undefined;
