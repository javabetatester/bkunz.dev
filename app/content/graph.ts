import type { Lang } from "./copy";

type Text = Record<Lang, string>;

export type NodeId =
  | "versatile" | "vxc" | "vtc" | "shinsoku" | "mitoshi" | "connector-engine" | "live-platform" | "agents-vault" | "go-lint"
  | "hydra-ensemble" | "omarchy-omakase";

export type NodeMedia =
  | { kind: "image"; src: string; dark?: string; href?: string; width: number; height: number; alt: Text }
  | { kind: "chart"; title: Text; bars: { label: string; value: number; display: string; hot?: boolean }[]; caption: Text }
  | { kind: "terminal"; code: string; lang: string; caption: Text };

/** `rank` sets the size of a node; `mini` is the line shown on the graph, `body` and `has` fill the panel. */
export type GraphNode = {
  id: NodeId;
  name: string;
  parent: "me" | NodeId;
  rank: "hub" | "main" | "side" | "personal";
  logo?: { light: string; dark?: string; wide?: boolean };
  repo?: string;
  site?: string;
  post?: string;
  doc?: string;
  stack: string;
  mini: Text;
  body: Text;
  has: Record<Lang, string[]>;
  media: NodeMedia[];
};

/** A real dependency between two projects; `label` says what it is. */
export type GraphLink = { from: NodeId; to: NodeId; label: Text };

const gh = (path: string) => `https://github.com/${path}`;

export const NODES: GraphNode[] = [
  {
    id: "versatile", name: "versatile.sh", parent: "me", rank: "hub",
    logo: { light: "/logos/versatile.svg" },
    repo: gh("versatile-sh"), site: "https://versatile.sh", doc: "versatile-sh", stack: "Go · TypeScript · Rust",
    mini: { "pt-br": "a casa dos projetos", en: "home of the projects", es: "la casa de los proyectos" },
    body: {
      "pt-br": "A organização onde moram as ferramentas. São núcleos pequenos e independentes, tu usa um só ou junta vários, e eles rodam no teu notebook, no teu servidor ou em qualquer nuvem.",
      en: "The organisation where the tools live. Small, independent cores: use one or put several together, on your laptop, your server or any cloud.",
      es: "La organización donde viven las herramientas. Núcleos pequeños e independientes: usas uno o juntas varios, en tu laptop, tu servidor o cualquier nube.",
    },
    has: {
      "pt-br": ["Ferramentas de Go: vxc, vtc, shinsoku e go-lint", "Visão de CI: mitoshi", "Agentes e contas: connector-engine e agents-vault", "Chamada no navegador: live"],
      en: ["Go tools: vxc, vtc, shinsoku and go-lint", "CI insight: mitoshi", "Agents and accounts: connector-engine and agents-vault", "Calls in the browser: live"],
      es: ["Herramientas Go: vxc, vtc, shinsoku y go-lint", "Visión de CI: mitoshi", "Agentes y cuentas: connector-engine y agents-vault", "Llamadas en el navegador: live"],
    },
    media: [
      { kind: "image", src: "/shots/versatile-site.webp", href: "https://versatile.sh", width: 1600, height: 1000, alt: { "pt-br": "versatile.sh, a página da organização.", en: "versatile.sh, the organisation page.", es: "versatile.sh, la página de la organización." } },
      { kind: "image", src: "/shots/versatile-why.webp", href: "https://versatile.sh", width: 1600, height: 1000, alt: { "pt-br": "A premissa: a ferramenta se adapta à tua stack.", en: "The premise: the tools fit around your stack.", es: "La premisa: la herramienta se adapta a tu stack." } },
    ],
  },
  {
    id: "vxc", name: "vxc", parent: "versatile", rank: "main",
    logo: { light: "/logos/vxc-light.svg", dark: "/logos/vxc-dark.svg", wide: true },
    repo: gh("versatile-sh/vxc"), site: "https://vxc.versatile.sh", post: "vxc-v0-5-0", stack: "Go",
    mini: { "pt-br": "lint e format de Go", en: "Go lint and format", es: "lint y format de Go" },
    body: {
      "pt-br": "Uma suíte de ferramentas Go, na linha do que o oxc fez pelo JavaScript. Lê o teu .golangci.yml como ele está, encontra o mesmo que o golangci-lint e termina antes.",
      en: "A suite of Go tools, in the spirit of what oxc did for JavaScript. It reads your .golangci.yml as it is, finds what golangci-lint finds, and finishes first.",
      es: "Una suite de herramientas Go, en la línea de lo que oxc hizo por JavaScript. Lee tu .golangci.yml tal como está, encuentra lo mismo que golangci-lint y termina antes.",
    },
    has: {
      "pt-br": ["Os 115 linters do golangci-lint 2.15.0 em código próprio", "Formatter que faz gofmt, gofumpt, goimports, gci e golines em uma passada", "Mediana de 6,80x sobre o golangci-lint com cache vazio, em 67 repositórios públicos (v0.4.0)", "GitHub Action e instalador com SHA-256 conferido"],
      en: ["All 115 linters of golangci-lint 2.15.0 in its own code", "A formatter that does gofmt, gofumpt, goimports, gci and golines in one pass", "Median 6.80x over golangci-lint with empty caches, on 67 public repositories (v0.4.0)", "A GitHub Action and an installer that checks the SHA-256"],
      es: ["Los 115 linters de golangci-lint 2.15.0 en código propio", "Un formatter que hace gofmt, gofumpt, goimports, gci y golines en una pasada", "Mediana de 6,80x sobre golangci-lint con caché vacío, en 67 repositorios públicos (v0.4.0)", "GitHub Action e instalador que verifica el SHA-256"],
    },
    media: [
      { kind: "image", src: "/shots/vxc-site.webp", href: "https://vxc.versatile.sh", dark: "/shots/vxc-site-dark.webp", width: 1600, height: 1000, alt: { "pt-br": "O site do vxc, com os benchmarks de cada ferramenta.", en: "The vxc site, with the benchmarks of each tool.", es: "El sitio de vxc, con los benchmarks de cada herramienta." } },
      { kind: "image", src: "/shots/vxc-diagram.svg", dark: "/shots/vxc-diagram-dark.svg", width: 1280, height: 1092, alt: { "pt-br": "Arquitetura: as ferramentas dividem parser, loader e cache.", en: "Architecture: the tools share a parser, a loader and a cache.", es: "Arquitectura: las herramientas comparten parser, loader y caché." } },
      { kind: "chart", title: { "pt-br": "Lint do kubernetes, cache vazio", en: "Lint of kubernetes, empty caches", es: "Lint de kubernetes, cachés vacíos" }, bars: [{ label: "golangci-lint 2.15.0", value: 865.2, display: "865.2 s" }, { label: "vxc v0.4.0", value: 45.3, display: "45.3 s", hot: true }], caption: { "pt-br": "Mesmo runner de 4 vCPUs, quanto menor melhor.", en: "Same 4 vCPU runner, shorter is better.", es: "Mismo runner de 4 vCPU, más corto es mejor." } },
      { kind: "terminal", lang: "sh", code: "cd your-module\nvxc migrate   # .golangci.yml -> vxc.yml\nvxc lint\nvxc fmt", caption: { "pt-br": "Três comandos e era isso.", en: "Three commands and that's it.", es: "Tres comandos y listo." } },
    ],
  },
  {
    id: "vtc", name: "vtc", parent: "vxc", rank: "main",
    logo: { light: "/logos/vtc-light.svg", dark: "/logos/vtc-dark.svg", wide: true },
    repo: gh("versatile-sh/vtc"), post: "vtc-split-tests-and-prove-it", stack: "Go",
    mini: { "pt-br": "coordenador de testes", en: "test coordinator", es: "coordinador de tests" },
    body: {
      "pt-br": "Divide a suíte em shards que terminam juntos, roda só o que a mudança alcança e depois prova que nenhum teste se perdeu no caminho.",
      en: "Cuts the suite into shards that finish together, runs only what the change reaches, then proves no test got lost on the way.",
      es: "Corta la suite en shards que terminan juntos, corre solo lo que el cambio alcanza y después prueba que ningún test se perdió en el camino.",
    },
    has: {
      "pt-br": ["Shards equilibrados pelo tempo registrado, para go test e Playwright", "Confere que cada teste rodou em exatamente um shard", "Compara a execução paralela com a serial: SAME ou DIFF", "Histórico, testes instáveis e profile pela linha de comando"],
      en: ["Shards balanced by recorded time, for go test and Playwright", "Checks that every test ran in exactly one shard", "Compares the parallel run with the serial one: SAME or DIFF", "History, flaky tests and profiles from the command line"],
      es: ["Shards balanceados por el tiempo registrado, para go test y Playwright", "Comprueba que cada test corrió en exactamente un shard", "Compara la ejecución paralela con la serial: SAME o DIFF", "Historial, tests inestables y perfiles desde la terminal"],
    },
    media: [
      { kind: "image", src: "/shots/vtc-diagram.svg", dark: "/shots/vtc-diagram-dark.svg", width: 1280, height: 1092, alt: { "pt-br": "Arquitetura: planeja, divide, roda e prova.", en: "Architecture: plan, split, run and prove.", es: "Arquitectura: planea, divide, corre y prueba." } },
      { kind: "image", src: "/shots/vtc-banner.svg", dark: "/shots/vtc-banner-dark.svg", width: 1200, height: 540, alt: { "pt-br": "A capa do repositório.", en: "The repository cover.", es: "La portada del repositorio." } },
      { kind: "chart", title: { "pt-br": "Um commit alterado, cache de build vazio", en: "One commit changed, empty build cache", es: "Un commit cambiado, caché de build vacío" }, bars: [{ label: "go test ./...", value: 65.1, display: "65.1 s" }, { label: "vtc run --affected", value: 27.9, display: "27.9 s", hot: true }], caption: { "pt-br": "Corpus gerado de 200 pacotes. Com cache quente ele não ganha.", en: "Generated corpus of 200 packages. With a warm cache it does not win.", es: "Corpus generado de 200 paquetes. Con caché caliente no gana." } },
      { kind: "terminal", lang: "text", code: "$ vtc compare\nSAME  go-build\nSAME  go-vet\nSAME  go-test-race-count-1", caption: { "pt-br": "A prova: paralelo contra serial, passo por passo.", en: "The proof: parallel against serial, step by step.", es: "La prueba: paralelo contra serial, paso a paso." } },
    ],
  },
  {
    id: "shinsoku", name: "shinsoku", parent: "vxc", rank: "main",
    logo: { light: "/logos/shinsoku.svg" },
    repo: gh("versatile-sh/shinsoku"), post: "shinsoku-a-cache-that-earns-trust", stack: "Go",
    mini: { "pt-br": "task runner com cache", en: "task runner with a cache", es: "task runner con caché" },
    body: {
      "pt-br": "Faz em Go o papel que o Turborepo faz no JavaScript, só que o cache precisa ganhar confiança antes de pular uma tarefa. O nome é 神速, velocidade divina em japonês, por isso o trem-bala.",
      en: "It plays for Go the role Turborepo plays for JavaScript, except the cache has to earn trust before it skips a task. The name is 神速, Japanese for godlike speed, hence the bullet train.",
      es: "Cumple en Go el papel de Turborepo en JavaScript, solo que el caché tiene que ganarse la confianza antes de saltar una tarea. El nombre es 神速, velocidad divina en japonés, por eso el tren bala.",
    },
    has: {
      "pt-br": ["Tarefas em paralelo, em ondas, conforme a dependência", "Compara o cache com a execução real N vezes antes de confiar", "Descobre sozinho os arquivos que cada pacote Go lê", "Lê turbo.json, dá para testar sem migrar nada"],
      en: ["Tasks in parallel, in waves, by dependency", "Compares the cache with the real run N times before trusting it", "Finds by itself the files each Go package reads", "Reads turbo.json, so you can try it without migrating"],
      es: ["Tareas en paralelo, en olas, según la dependencia", "Compara el caché con la ejecución real N veces antes de confiar", "Descubre solo los archivos que lee cada paquete Go", "Lee turbo.json, se puede probar sin migrar nada"],
    },
    media: [
      { kind: "image", src: "/shots/shinsoku-diagram.svg", dark: "/shots/shinsoku-diagram-dark.svg", width: 1280, height: 1092, alt: { "pt-br": "Arquitetura: a chave do cache sai do que a tarefa lê.", en: "Architecture: the cache key comes from what the task reads.", es: "Arquitectura: la clave del caché sale de lo que la tarea lee." } },
      { kind: "terminal", lang: "sh", code: "shinsoku init\nshinsoku run --dry   # the waves, and what the cache would do\nshinsoku run\nshinsoku explain build", caption: { "pt-br": "O explain conta por que o cache não valeu.", en: "explain tells you why the cache did not count.", es: "explain te cuenta por qué no valió el caché." } },
    ],
  },
  {
    id: "mitoshi", name: "mitoshi", parent: "versatile", rank: "main",
    logo: { light: "/logos/mitoshi.svg" },
    repo: gh("versatile-sh/mitoshi"), site: "https://mitoshi.versatile.sh", post: "mitoshi-see-the-run-before-it-ends", stack: "Go · TypeScript",
    mini: { "pt-br": "raio-x do GitHub Actions", en: "x-ray for GitHub Actions", es: "radiografía de GitHub Actions" },
    body: {
      "pt-br": "Mostra cada run do CI ao vivo: qual step consome o tempo, quanto usa de CPU e memória, qual shard atrasa os outros e o que dá para fazer.",
      en: "Shows every CI run live: which step takes the time, how much CPU and memory it uses, which shard holds the others back and what to do about it.",
      es: "Muestra cada run del CI en vivo: qué step se lleva el tiempo, cuánta CPU y memoria usa, qué shard frena a los demás y qué hacer.",
    },
    has: {
      "pt-br": ["Linha do tempo de jobs, steps e shards", "Diagnóstico por regra fixa, sem modelo no meio", "Regressão de cada step contra o próprio histórico", "Saída em JSON, Markdown e MCP para agentes"],
      en: ["A timeline of jobs, steps and shards", "Findings from fixed rules, with no model involved", "Regressions of each step against its own history", "JSON, Markdown and MCP output for agents"],
      es: ["Línea de tiempo de jobs, steps y shards", "Diagnóstico por reglas fijas, sin modelo en el medio", "Regresión de cada step contra su propio historial", "Salida en JSON, Markdown y MCP para agentes"],
    },
    media: [
      { kind: "image", src: "/shots/mitoshi-site.webp", href: "https://mitoshi.versatile.sh", dark: "/shots/mitoshi-site-dark.webp", width: 1600, height: 1000, alt: { "pt-br": "O site do mitoshi, com um run ao vivo.", en: "The mitoshi site, with a live run.", es: "El sitio de mitoshi, con un run en vivo." } },
      { kind: "image", src: "/shots/mitoshi-insights.webp", width: 1080, height: 675, alt: { "pt-br": "mitoshi apontando shards desequilibrados em um run do vtc", en: "mitoshi pointing at unbalanced shards in a vtc run", es: "mitoshi señalando shards desbalanceados en un run de vtc" } },
      { kind: "image", src: "/shots/mitoshi-pipeline.webp", width: 1080, height: 675, alt: { "pt-br": "Linha do tempo dos jobs de um run no mitoshi", en: "Timeline of a run's jobs in mitoshi", es: "Línea de tiempo de los jobs de un run en mitoshi" } },
    ],
  },
  {
    id: "connector-engine", name: "connector-engine", parent: "versatile", rank: "side",
    logo: { light: "/logos/connector-engine.svg" },
    repo: gh("versatile-sh/connector-engine"), doc: "connector-engine", stack: "Go",
    mini: { "pt-br": "gateway MCP para agentes", en: "MCP gateway for agents", es: "gateway MCP para agentes" },
    body: {
      "pt-br": "Fica entre as tuas IAs e as ferramentas que elas chamam. Tu decide, por app e por função, o que roda, o que não roda e o que pede permissão antes.",
      en: "Sits between your AI apps and the tools they call. You decide, per app and per function, what runs, what does not and what asks first.",
      es: "Se ubica entre tus apps de IA y las herramientas que llaman. Decides, por app y por función, qué corre, qué no y qué pide permiso antes.",
    },
    has: {
      "pt-br": ["Um endpoint só na frente de MCP, REST e gRPC", "Cada função em off, on ou perguntar", "Definição fixada por hash: mudou, fica parada até tu aceitar", "Console local, servidor do time ou embutido no teu produto"],
      en: ["One endpoint in front of MCP, REST and gRPC", "Each function set to off, on or ask", "Definitions pinned by hash: if one changes, it is held until you accept it", "A local console, a team server or embedded in your product"],
      es: ["Un solo endpoint delante de MCP, REST y gRPC", "Cada función en off, on o preguntar", "Definición fijada por hash: si cambia, queda detenida hasta que la aceptes", "Consola local, servidor del equipo o embebido en tu producto"],
    },
    media: [
      { kind: "image", src: "/shots/connector-engine-diagram.svg", dark: "/shots/connector-engine-diagram-dark.svg", width: 1200, height: 712, alt: { "pt-br": "O caminho de uma chamada, da IA até a ferramenta.", en: "The path of one call, from the AI app to the tool.", es: "El camino de una llamada, de la IA a la herramienta." } },
      { kind: "image", src: "/shots/connector-engine-banner.svg", dark: "/shots/connector-engine-banner-dark.svg", width: 1200, height: 540, alt: { "pt-br": "A capa do repositório.", en: "The repository cover.", es: "La portada del repositorio." } },
      { kind: "terminal", lang: "sh", code: "mise run up\nclaude mcp add --transport http versatile http://127.0.0.1:7465/mcp", caption: { "pt-br": "Sobe local e liga no Claude Code.", en: "Start it locally and connect Claude Code.", es: "Levántalo local y conéctalo a Claude Code." } },
    ],
  },
  {
    id: "live-platform", name: "live", parent: "versatile", rank: "side",
    logo: { light: "/logos/live-platform.svg" },
    repo: gh("versatile-sh/live-platform"), site: "https://live.versatile.sh", doc: "live-platform", stack: "Go · TypeScript",
    mini: { "pt-br": "tela, voz e câmera por link", en: "screen, voice and camera by link", es: "pantalla, voz y cámara por link" },
    body: {
      "pt-br": "Uma chamada no navegador que nasce de um link. Sem conta e sem instalar nada: escolhe um nome, manda o link e conversa. O servidor de mídia é próprio, em Go.",
      en: "A browser call that starts from a link. No account, nothing to install: pick a name, send the link, talk. It runs on its own media server, in Go.",
      es: "Una llamada en el navegador que nace de un link. Sin cuenta y sin instalar nada: eliges un nombre, mandas el link y hablas. Usa su propio servidor de medios, en Go.",
    },
    has: {
      "pt-br": ["Salas de até 10 pessoas, públicas ou com código", "Tela com o som do computador, câmera e voz com redução de ruído", "Chat, quadro branco e mão levantada", "Um binário Go, sem banco de dados"],
      en: ["Rooms for up to 10 people, public or with a code", "Screen with the computer's sound, camera, and voice with noise reduction", "Chat, whiteboard and raised hands", "One Go binary, no database"],
      es: ["Salas de hasta 10 personas, públicas o con código", "Pantalla con el sonido de la computadora, cámara y voz con reducción de ruido", "Chat, pizarra y mano levantada", "Un binario Go, sin base de datos"],
    },
    media: [
      { kind: "image", src: "/shots/live-call.webp", width: 1600, height: 894, alt: { "pt-br": "Uma chamada com quatro pessoas e o chat ao lado.", en: "A call with four people and the chat beside it.", es: "Una llamada con cuatro personas y el chat al lado." } },
      { kind: "image", src: "/shots/live-front.webp", href: "https://live.versatile.sh", dark: "/shots/live-front-dark.webp", width: 1600, height: 1000, alt: { "pt-br": "A entrada: cria a sala ou cola um link.", en: "The front door: create a room or paste a link.", es: "La entrada: crea la sala o pega un link." } },
      { kind: "image", src: "/shots/live-rooms.webp", width: 1600, height: 894, alt: { "pt-br": "As salas abertas, com o país e quantas pessoas tem.", en: "Open rooms, with the country and how many people are in.", es: "Las salas abiertas, con el país y cuántas personas hay." } },
    ],
  },
  {
    id: "agents-vault", name: "agents-vault", parent: "versatile", rank: "side",
    logo: { light: "/logos/agents-vault.webp" },
    repo: gh("versatile-sh/agents-vault"), doc: "agents-vault", stack: "Rust",
    mini: { "pt-br": "contas de IA em ordem", en: "AI accounts in order", es: "cuentas de IA en orden" },
    body: {
      "pt-br": "Um lugar só para as contas de Claude Code, Codex e Grok. Tu clica na conta e abre um terminal já logado, cada uma na sua pasta, sem misturar credencial.",
      en: "One place for Claude Code, Codex and Grok accounts. Click an account and a terminal opens already signed in, each in its own folder, with no credentials mixed.",
      es: "Un solo lugar para las cuentas de Claude Code, Codex y Grok. Haces clic en la cuenta y se abre una terminal ya conectada, cada una en su carpeta, sin mezclar credenciales.",
    },
    has: {
      "pt-br": ["Limites de 5 horas e da semana na bandeja do sistema", "Chaves de API no cofre do sistema operacional", "Nunca guarda, copia nem renova token OAuth", "Linux, macOS e Windows"],
      en: ["5-hour and weekly limits in the system tray", "API keys in the operating system's keychain", "Never stores, copies or refreshes an OAuth token", "Linux, macOS and Windows"],
      es: ["Límites de 5 horas y de la semana en la bandeja del sistema", "API keys en el llavero del sistema operativo", "Nunca guarda, copia ni renueva un token OAuth", "Linux, macOS y Windows"],
    },
    media: [
      { kind: "image", src: "/shots/agents-vault-diagram.svg", dark: "/shots/agents-vault-diagram-dark.svg", width: 1200, height: 500, alt: { "pt-br": "Como uma conta abre: a chave é lida só no fim.", en: "How an account opens: the key is read last.", es: "Cómo se abre una cuenta: la clave se lee al final." } },
      { kind: "image", src: "/shots/agents-vault-banner.svg", dark: "/shots/agents-vault-banner-dark.svg", width: 1200, height: 540, alt: { "pt-br": "A capa do repositório.", en: "The repository cover.", es: "La portada del repositorio." } },
      { kind: "terminal", lang: "sh", code: "vvault add work       # official Claude Code sign-in\nvvault list           # accounts, limits and session state\nvvault open work      # new terminal on that account", caption: { "pt-br": "O mesmo pela linha de comando.", en: "The same from the command line.", es: "Lo mismo desde la terminal." } },
    ],
  },
  {
    id: "go-lint", name: "go-lint", parent: "vxc", rank: "side",
    logo: { light: "/logos/go-lint.svg" },
    repo: gh("versatile-sh/go-lint"), doc: "go-lint", stack: "Go",
    mini: { "pt-br": "as nossas regras no vxlint", en: "our own rules, in vxlint", es: "nuestras reglas en vxlint" },
    body: {
      "pt-br": "O nosso flavor de lint para Go, sete regras nossas para o que os linters comuns não enxergam. Elas já rodam dentro do vxlint, e aqui ficam a versão original e a config do golangci-lint do nosso jeito.",
      en: "Our flavor of Go lint: seven rules of our own for what stock linters cannot see. They already run inside vxlint; this repository keeps the original version and golangci-lint set up our way.",
      es: "Nuestro flavor de lint para Go, siete reglas propias para lo que los linters comunes no ven. Ya corren dentro de vxlint, y aquí quedan la versión original y la config de golangci-lint a nuestra manera.",
    },
    has: {
      "pt-br": ["Configuração do golangci-lint gerada de um lugar só", "Falha quando o arquivo do repositório diverge", "Três níveis: no commit, no push e completo", "Nada entra no teu go.mod"],
      en: ["golangci-lint config generated from one place", "Fails when a repository's file drifts", "Three tiers: on commit, on push and full", "Adds nothing to your go.mod"],
      es: ["Configuración de golangci-lint generada desde un solo lugar", "Falla cuando el archivo del repositorio se desvía", "Tres niveles: en el commit, en el push y completo", "No agrega nada a tu go.mod"],
    },
    media: [
      { kind: "image", src: "/shots/go-lint-diagram.svg", dark: "/shots/go-lint-diagram-dark.svg", width: 1200, height: 538, alt: { "pt-br": "O gate: configuração, analyzers e linters.", en: "The gate: config, analyzers and linters.", es: "El gate: configuración, analyzers y linters." } },
      { kind: "image", src: "/shots/go-lint-banner.svg", dark: "/shots/go-lint-banner-dark.svg", width: 1200, height: 540, alt: { "pt-br": "A capa do repositório.", en: "The repository cover.", es: "La portada del repositorio." } },
      { kind: "terminal", lang: "sh", code: "vlint golangci          # writes the config\nvlint golangci -check   # fails on drift\nvlint ./...             # the seven analyzers", caption: { "pt-br": "Gera, confere, analisa.", en: "Generate, check, analyse.", es: "Genera, comprueba, analiza." } },
    ],
  },
  {
    id: "hydra-ensemble", name: "hydra-ensemble", parent: "me", rank: "personal",
    logo: { light: "/logos/hydra-ensemble.webp" },
    repo: gh("javabetatester/hydra-ensemble"), doc: "hydra-ensemble", stack: "TypeScript · Tauri",
    mini: { "pt-br": "Claude Code em paralelo", en: "Claude Code in parallel", es: "Claude Code en paralelo" },
    body: {
      "pt-br": "App desktop que roda várias sessões do Claude Code ao mesmo tempo, cada uma na própria git worktree, com o estado ao vivo de quem está pensando, escrevendo ou parado.",
      en: "A desktop app that runs several Claude Code sessions at once, each in its own git worktree, with a live view of which one is thinking, writing or idle.",
      es: "Una app de escritorio que corre varias sesiones de Claude Code a la vez, cada una en su propio git worktree, con el estado en vivo de cuál piensa, escribe o está quieta.",
    },
    has: {
      "pt-br": ["Um terminal, uma worktree e uma conta por sessão", "Estado lido direto do terminal", "Custo em tokens por sessão"],
      en: ["One terminal, one worktree and one account per session", "State read straight from the terminal", "Token cost per session"],
      es: ["Una terminal, un worktree y una cuenta por sesión", "Estado leído directo de la terminal", "Costo en tokens por sesión"],
    },
    media: [
      { kind: "image", src: "/shots/hydra-cover.webp", width: 1280, height: 800, alt: { "pt-br": "O polvo do Hydra: uma cabeça, vários braços.", en: "Hydra's octopus: one head, many arms.", es: "El pulpo de Hydra: una cabeza, varios brazos." } },
    ],
  },
  {
    id: "omarchy-omakase", name: "omarchy-omakase", parent: "me", rank: "personal",
    logo: { light: "/logos/omarchy-omakase.png" },
    repo: gh("javabetatester/omarchy-omakase"), doc: "omarchy-omakase", stack: "QML · Python · Shell",
    mini: { "pt-br": "meu Linux do dia a dia", en: "my daily Linux", es: "mi Linux de cada día" },
    body: {
      "pt-br": "A minha camada por cima do Omarchy: Kitty, Neovim, Hyprland, uma barra em Quickshell e Starship, tudo aplicado por um script que não mexe na instalação do sistema.",
      en: "My layer on top of Omarchy: Kitty, Neovim, Hyprland, a Quickshell bar and Starship, all applied by one script that leaves the system install alone.",
      es: "Mi capa encima de Omarchy: Kitty, Neovim, Hyprland, una barra en Quickshell y Starship, todo aplicado por un script que no toca la instalación del sistema.",
    },
    has: {
      "pt-br": ["Um script aplica tudo", "Barra própria em Quickshell", "Config de Neovim e Hyprland"],
      en: ["One script applies everything", "Its own Quickshell bar", "Neovim and Hyprland config"],
      es: ["Un script aplica todo", "Barra propia en Quickshell", "Config de Neovim y Hyprland"],
    },
    media: [
      { kind: "image", src: "/shots/omarchy-desktop.webp", width: 1600, height: 900, alt: { "pt-br": "O meu desktop de hoje, barra e painéis em Quickshell.", en: "My desktop today, bar and panels in Quickshell.", es: "Mi escritorio de hoy, barra y paneles en Quickshell." } },
    ],
  },
];

export const LINKS_BETWEEN: GraphLink[] = [
  { from: "vtc", to: "vxc", label: { "pt-br": "o vtc usa pacotes do vxc e roda o vxlint e o vxtest", en: "vtc uses vxc packages and runs vxlint and vxtest", es: "vtc usa paquetes de vxc y corre vxlint y vxtest" } },
  { from: "shinsoku", to: "vxc", label: { "pt-br": "o shinsoku é construído com o vxc/kit e o vxc/test", en: "shinsoku is built with vxc/kit and vxc/test", es: "shinsoku está construido con vxc/kit y vxc/test" } },
  { from: "shinsoku", to: "vtc", label: { "pt-br": "o CI do shinsoku usa o vtc", en: "shinsoku's CI uses vtc", es: "el CI de shinsoku usa vtc" } },
  { from: "mitoshi", to: "vtc", label: { "pt-br": "o mitoshi lê os registros do vtc e devolve os tempos", en: "mitoshi reads vtc's records and gives timings back", es: "mitoshi lee los registros de vtc y devuelve los tiempos" } },
  { from: "vxc", to: "go-lint", label: { "pt-br": "as sete regras do go-lint rodam no vxlint", en: "all seven go-lint rules run in vxlint", es: "las siete reglas de go-lint corren en vxlint" } },
];
