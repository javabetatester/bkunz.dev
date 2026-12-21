export const LANGS = ["pt-br", "en", "es"] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = "pt-br";
export const LANG_PATH: Record<Lang, string> = { "pt-br": "/", en: "/en", es: "/es" };
export const LANG_LABEL: Record<Lang, string> = { en: "en", es: "es", "pt-br": "pt" };

export const TABS = ["whoami", "work", "projects", "posts"] as const;
export type Tab = (typeof TABS)[number];

export type FocusItem = { id: "devx" | "tooling" | "platform" | "ai"; title: string; body: string };

/** `hero.line` is the headline in three parts; the middle one carries the emphasis. */
export type Copy = {
  meta: { title: string; description: string };
  nav: Record<Tab, string>;
  hero: { name: string; line: [string, string, string]; roles: string[]; lead: string; wave: string };
  products: { title: string; lead: string; read: string; code: string; site: string };
  focus: { title: string; items: FocusItem[] };
  background: { title: string; body: string };
  recent: { title: string; all: string };
  track: { title: string; all: string };
  elsewhere: { title: string; lead: string };
  theme: { label: string; light: string; dark: string };
  notFound: { title: string; body: string; back: string };
  footer: string;
};

const ptBr: Copy = {
  meta: {
    title: "Bernardo Kunz · bkunz.dev",
    description:
      "Bernardo Kunz: DevX, tooling, platform e AI engineering. Criador do vxc, do vtc, do shinsoku e do mitoshi: linter, testes, task runner e raio-x de CI.",
  },
  nav: { whoami: "Início", work: "Trajetória", projects: "Projetos", posts: "Textos" },
  hero: {
    name: "Bernardo Kunz",
    line: ["Ferramenta boa é a que tu nem percebe que ", "rodou", "."],
    roles: ["DevX", "Tooling", "Platform", "AI Engineering"],
    lead: "Eu faço ferramenta pra dev: linter, testes, task runner e raio-x de CI. Tudo medido contra quem já existe, porque rápido sem prova é só opinião.",
    wave: "“bkunz” em SPI, modo 0, MSB primeiro. Na mão, um bit por vez.",
  },
  products: {
    title: "O que eu tô construindo",
    lead: "Quatro ferramentas, um problema só: o tempo que tu perde esperando a máquina te responder.",
    read: "Ler o texto",
    code: "Código",
    site: "Site",
  },
  focus: {
    title: "Onde eu foco",
    items: [
      { id: "devx", title: "DevX", body: "Check lento é check que a galera pula. Eu corto a espera entre salvar o arquivo e saber se deu boa." },
      { id: "tooling", title: "Tooling", body: "Linter, formatter, runner. O resultado tem que bater com o da ferramenta que tu já usa, em menos tempo." },
      { id: "platform", title: "Platform", body: "CI, cache, shard, runner. Pipeline que mostra o que tá fazendo e onde o tempo tá indo." },
      { id: "ai", title: "AI Engineering", body: "Agente com ferramenta, permissão e eval. Prompt novo só entra se ganhar do antigo nos mesmos casos." },
    ],
  },
  background: {
    title: "De onde vem isso",
    body: "Desde 2016 eu trabalho perto do limite: rede de jogo com 40k+ jogadores simultâneos e p99 abaixo de 50 ms, anti-cheat dentro do pipeline de rede, engenharia reversa, cobrança em Kafka. Sistema distribuído e segurança me ensinaram a desconfiar de tudo que eu não medi.",
  },
  recent: { title: "Textos", all: "Todos os textos" },
  track: { title: "Trajetória", all: "Trajetória completa" },
  elsewhere: { title: "Em outros lugares", lead: "Código, conversa e o que ainda tá no forno." },
  theme: { label: "Tema", light: "Claro", dark: "Escuro" },
  notFound: { title: "NACK", body: "O nono clock passou e ninguém puxou a linha pra baixo. Essa página não existe.", back: "Voltar pro início" },
  footer: "Estático, pré-renderizado, servido do edge.",
};

const en: Copy = {
  meta: {
    title: "Bernardo Kunz · bkunz.dev",
    description:
      "Bernardo Kunz: DevX, tooling, platform and AI engineering. Creator of vxc, vtc, shinsoku and mitoshi: linting, tests, task running and a live x-ray of CI.",
  },
  nav: { whoami: "Home", work: "Work", projects: "Projects", posts: "Writing" },
  hero: {
    name: "Bernardo Kunz",
    line: ["A good tool is one you never notice ", "running", "."],
    roles: ["DevX", "Tooling", "Platform", "AI Engineering"],
    lead: "I build tools for developers: a linter, a test coordinator, a task runner and an x-ray for CI. All measured against what already exists, because fast without proof is just an opinion.",
    wave: "“bkunz” over SPI, mode 0, MSB first. By hand, one bit at a time.",
  },
  products: {
    title: "What I'm building",
    lead: "Four tools, one problem: the time you lose waiting for the machine to answer.",
    read: "Read the post",
    code: "Code",
    site: "Site",
  },
  focus: {
    title: "Where I focus",
    items: [
      { id: "devx", title: "DevX", body: "A slow check is a check people skip. I cut the wait between saving a file and knowing it's fine." },
      { id: "tooling", title: "Tooling", body: "Linter, formatter, runner. The result has to match the tool you already use, in less time." },
      { id: "platform", title: "Platform", body: "CI, caches, shards, runners. A pipeline that shows what it's doing and where the time goes." },
      { id: "ai", title: "AI Engineering", body: "Agents with tools, permissions and evals. A new prompt ships only if it beats the old one on the same cases." },
    ],
  },
  background: {
    title: "Where this comes from",
    body: "Since 2016 I've worked close to the limit: a game network with 40k+ concurrent players and p99 under 50 ms, anti-cheat inside the network pipeline, reverse engineering, billing on Kafka. Distributed systems and security taught me to distrust anything I haven't measured.",
  },
  recent: { title: "Writing", all: "All posts" },
  track: { title: "Work", all: "Full history" },
  elsewhere: { title: "Elsewhere", lead: "Code, conversation and whatever is still in the oven." },
  theme: { label: "Theme", light: "Light", dark: "Dark" },
  notFound: { title: "NACK", body: "The ninth clock went by and nobody pulled the line low. This page doesn't exist.", back: "Back to the start" },
  footer: "Static, prerendered, served from the edge.",
};

const es: Copy = {
  meta: {
    title: "Bernardo Kunz · bkunz.dev",
    description:
      "Bernardo Kunz: DevX, tooling, platform y AI engineering. Creador de vxc, vtc, shinsoku y mitoshi: linter, tests, task runner y radiografía de CI.",
  },
  nav: { whoami: "Inicio", work: "Trayectoria", projects: "Proyectos", posts: "Textos" },
  hero: {
    name: "Bernardo Kunz",
    line: ["Una buena herramienta es la que ni notas que ", "corrió", "."],
    roles: ["DevX", "Tooling", "Platform", "AI Engineering"],
    lead: "Hago herramientas para devs: linter, tests, task runner y radiografía de CI. Todo medido contra lo que ya existe, porque rápido sin prueba es solo opinión.",
    wave: "“bkunz” en SPI, modo 0, MSB primero. A mano, un bit a la vez.",
  },
  products: {
    title: "Lo que estoy construyendo",
    lead: "Cuatro herramientas, un solo problema: el tiempo que pierdes esperando a que la máquina te responda.",
    read: "Leer el texto",
    code: "Código",
    site: "Sitio",
  },
  focus: {
    title: "Dónde pongo el foco",
    items: [
      { id: "devx", title: "DevX", body: "Un check lento es un check que la gente se salta. Recorto la espera entre guardar el archivo y saber si está bien." },
      { id: "tooling", title: "Tooling", body: "Linter, formatter, runner. El resultado tiene que coincidir con la herramienta que ya usas, en menos tiempo." },
      { id: "platform", title: "Platform", body: "CI, caché, shards, runners. Un pipeline que muestra qué hace y dónde se va el tiempo." },
      { id: "ai", title: "AI Engineering", body: "Agentes con herramientas, permisos y evals. Un prompt nuevo solo entra si le gana al anterior en los mismos casos." },
    ],
  },
  background: {
    title: "De dónde viene esto",
    body: "Desde 2016 trabajo cerca del límite: una red de juegos con más de 40k jugadores simultáneos y p99 por debajo de 50 ms, anti-cheat dentro del pipeline de red, ingeniería inversa, cobros sobre Kafka. Los sistemas distribuidos y la seguridad me enseñaron a desconfiar de todo lo que no medí.",
  },
  recent: { title: "Textos", all: "Todos los textos" },
  track: { title: "Trayectoria", all: "Trayectoria completa" },
  elsewhere: { title: "En otros lugares", lead: "Código, conversación y lo que todavía está en el horno." },
  theme: { label: "Tema", light: "Claro", dark: "Oscuro" },
  notFound: { title: "NACK", body: "Pasó el noveno clock y nadie bajó la línea. Esta página no existe.", back: "Volver al inicio" },
  footer: "Estático, prerenderizado, servido desde el edge.",
};

export const COPY: Record<Lang, Copy> = { en, es, "pt-br": ptBr };

export const LINKS = [
  { id: "github", label: "github.com/javabetatester", short: "GitHub", href: "https://github.com/javabetatester" },
  { id: "linkedin", label: "linkedin.com/in/bernardokunz", short: "LinkedIn", href: "https://www.linkedin.com/in/bernardokunz/" },
  { id: "x", label: "x.com/jxstbk", short: "X", href: "https://x.com/jxstbk" },
  { id: "versatile", label: "versatile.sh", short: "versatile.sh", href: "https://versatile.sh" },
] as const;

export const langFromPath = (pathname: string): Lang =>
  LANGS.find((l) => l !== DEFAULT_LANG && (pathname === LANG_PATH[l] || pathname.startsWith(`${LANG_PATH[l]}/`))) ?? DEFAULT_LANG;
