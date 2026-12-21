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
  hero: { name: string; line: [string, string, string]; roles: string[]; lead: string; graph: string };
  products: { title: string; read: string; code: string; site: string };
  focus: { title: string; items: FocusItem[] };
  background: { title: string; body: string };
  recent: { title: string; all: string };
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
    line: ["Ferramenta boa é aquela que você nem percebe que ", "rodou", "."],
    roles: ["DevX", "Tooling", "Platform", "AI Engineering"],
    lead: "Ferramentas para desenvolvedores, medidas contra o que já existe.",
    graph: "Grafo de um pipeline: o commit passa por lint e build, os testes se dividem em três shards e tudo converge no merge. O caminho crítico está em destaque.",
  },
  products: {
    title: "Projetos recentes",
    read: "Ler o texto",
    code: "Código",
    site: "Site",
  },
  focus: {
    title: "Onde concentro meu trabalho",
    items: [
      { id: "devx", title: "DevX", body: "Uma verificação lenta é uma verificação que as pessoas pulam. Eu reduzo a espera entre salvar o arquivo e saber se está tudo certo." },
      { id: "tooling", title: "Tooling", body: "Linter, formatter, runner. O resultado precisa ser igual ao da ferramenta que você já usa, em menos tempo." },
      { id: "platform", title: "Platform", body: "CI, cache, shards e runners. Pipelines que mostram o que estão fazendo e para onde vai o tempo." },
      { id: "ai", title: "AI Engineering", body: "Agentes com ferramentas, permissões e avaliações. Um prompt novo só entra se superar o antigo nos mesmos casos." },
    ],
  },
  background: {
    title: "De onde vem essa experiência",
    body: "Desde 2016 trabalho perto do limite: uma rede de jogos com mais de 40 mil jogadores simultâneos e p99 abaixo de 50 ms, anti-cheat dentro do pipeline de rede, engenharia reversa, cobrança em Kafka. Sistemas distribuídos e segurança me ensinaram a desconfiar de tudo o que não medi.",
  },
  recent: { title: "Textos", all: "Todos os textos" },
  theme: { label: "Tema", light: "Claro", dark: "Escuro" },
  notFound: { title: "Nó sem arestas", body: "Nenhum caminho chega até aqui. Esta página não existe.", back: "Voltar ao início" },
  footer: "Estático, pré-renderizado, servido pela borda da rede.",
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
    lead: "Tools for developers, measured against what already exists.",
    graph: "A pipeline graph: the commit goes through lint and build, tests split into three shards and everything converges on the merge. The critical path is highlighted.",
  },
  products: {
    title: "Recent projects",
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
  theme: { label: "Theme", light: "Light", dark: "Dark" },
  notFound: { title: "Node without edges", body: "No path leads here. This page doesn't exist.", back: "Back to the start" },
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
    lead: "Herramientas para desarrolladores, medidas contra lo que ya existe.",
    graph: "Grafo de un pipeline: el commit pasa por lint y build, los tests se dividen en tres shards y todo converge en el merge. El camino crítico está destacado.",
  },
  products: {
    title: "Proyectos recientes",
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
  theme: { label: "Tema", light: "Claro", dark: "Oscuro" },
  notFound: { title: "Nodo sin aristas", body: "Ningún camino llega hasta aquí. Esta página no existe.", back: "Volver al inicio" },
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
