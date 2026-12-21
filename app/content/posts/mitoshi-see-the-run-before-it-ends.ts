import type { Post } from "./types";

const base = { slug: "mitoshi-see-the-run-before-it-ends", category: "releases", date: "2026-12-21", published: "2026-12-21", tags: ["mitoshi", "GitHub Actions", "CI", "observability", "MCP"] } as const;

const commands = "curl -fsSL mitoshi.versatile.sh/install | sh\n\nmitoshi serve --repo owner/name --open\nmitoshi analyze <run-url> --format md\nclaude mcp add mitoshi -- mitoshi mcp";

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "mitoshi: see the run before it ends",
  summary: "A live x-ray of GitHub Actions: which step is eating the time, how much CPU and memory it uses, which shard is dragging the others and what to do about it.",
  sections: [
    {
      id: "problem",
      title: "\"This step took 14 minutes\"",
      blocks: [
        { kind: "p", text: "That's what the GitHub page tells you. Took 14 minutes doing what? Was it CPU, was it memory, was it waiting on the network? Is it always like that or did it get worse this week? You open the log, scroll through ten thousand lines and leave with a guess." },
        { kind: "p", text: "I got tired of looking at a yellow circle spinning without knowing whether it was worth waiting." },
      ],
    },
    {
      id: "what",
      title: "What it shows",
      blocks: [
        { kind: "list", items: [
          "How much of the job each step took, live, with an estimate for the one still running.",
          "CPU, memory and disk per step, and where the runner hit the ceiling.",
          "Whether the matrix shards end together or one is carrying everybody.",
          "Whether a step got better or worse against its own history.",
          "The slowest and the flakiest tests over many runs.",
        ] },
        { kind: "p", text: "A real example, from a public vtc run with 28 jobs: in the Windows group one shard took 822 s while the average was about 305 s. That's 2.70 times. Three finished and the run stood there waiting for the fourth. On GitHub's page it's four green circles." },
        { kind: "chart", title: "Windows shards in that run", bars: [{ label: "shard 1", value: 822, display: "822 s", hot: true }, { label: "shard 2", value: 125, display: "125 s" }, { label: "shard 3", value: 147, display: "147 s" }, { label: "shard 4", value: 125, display: "125 s" }], caption: "Three machines waiting for one." },
        { kind: "image", src: "/shots/mitoshi-insights.webp", width: 1080, height: 675, alt: "mitoshi listing two unbalanced shard groups in a vtc run", caption: "The same run in mitoshi, with what to do about it." },
      ],
    },
    {
      id: "start",
      title: "To try it",
      blocks: [
        { kind: "code", lang: "sh", code: commands },
        { kind: "p", text: "`serve` doesn't touch your workflow: mitoshi reads GitHub's API and opens a panel on your machine. If you want CPU and memory per step, then you add one step at the start of the job and another at the end." },
        { kind: "p", text: "There's a mode for a whole team too, with a server, GitHub sign-in and access per repository." },
      ],
    },
    {
      id: "agents",
      title: "Made for agents too",
      blocks: [
        { kind: "p", text: "Today, when CI breaks, half the time the one who goes and looks is an agent. Handing it a raw log is burning tokens. So every finding comes out with the evidence, the baseline and a suggested fix, in JSON, Markdown or over MCP." },
        { kind: "p", text: "And finding the problem doesn't use a model. It's a deterministic rule: the same run gives the same finding, always." },
      ],
    },
    {
      id: "status",
      title: "Where it stands",
      blocks: [
        { kind: "p", text: "The repository opened on December 18, so it's three days old as I write this. There's no published release: the installer builds from source and needs Go. It's MIT and moving fast." },
        { kind: "p", text: "[mitoshi.versatile.sh](https://mitoshi.versatile.sh) and [github.com/versatile-sh/mitoshi](https://github.com/versatile-sh/mitoshi)" },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "mitoshi: mira el run antes de que termine",
  summary: "Una radiografía en vivo de GitHub Actions: qué step se está comiendo el tiempo, cuánta CPU y memoria usa, qué shard está frenando a los demás y qué hacer con eso.",
  sections: [
    {
      id: "problem",
      title: "\"Ese step tardó 14 minutos\"",
      blocks: [
        { kind: "p", text: "Eso es lo que te cuenta la página de GitHub. ¿Tardó 14 minutos haciendo qué? ¿Era CPU, memoria, esperando la red? ¿Siempre es así o empeoró esta semana? Abres el log, haces scroll por diez mil líneas y sales con una corazonada." },
        { kind: "p", text: "Me cansé de quedarme mirando la bolita amarilla girar sin saber si valía la pena esperar." },
      ],
    },
    {
      id: "what",
      title: "Qué muestra",
      blocks: [
        { kind: "list", items: [
          "Cuánto del job tomó cada step, en vivo, con una estimación para lo que aún está corriendo.",
          "CPU, memoria y disco por step, y dónde el runner tocó el techo.",
          "Si los shards de la matriz terminan juntos o si hay uno cargando a todos.",
          "Si un step mejoró o empeoró frente a su propio historial.",
          "Los tests más lentos y los más flaky a lo largo de varios runs.",
        ] },
        { kind: "p", text: "Un ejemplo real, de un run público de vtc con 28 jobs: en el grupo de Windows, un shard tardó 822 s mientras el promedio era de unos 305 s. Son 2,70 veces. Tres terminaron y el run se quedó esperando a la cuarta. En la página de GitHub son cuatro bolitas verdes." },
        { kind: "chart", title: "Shards de Windows en ese run", bars: [{ label: "shard 1", value: 822, display: "822 s", hot: true }, { label: "shard 2", value: 125, display: "125 s" }, { label: "shard 3", value: 147, display: "147 s" }, { label: "shard 4", value: 125, display: "125 s" }], caption: "Tres máquinas esperando a una." },
        { kind: "image", src: "/shots/mitoshi-insights.webp", width: 1080, height: 675, alt: "mitoshi mostrando dos grupos de shards desbalanceados en un run de vtc", caption: "El mismo run en mitoshi, con qué hacer al respecto." },
      ],
    },
    {
      id: "start",
      title: "Para probarlo",
      blocks: [
        { kind: "code", lang: "sh", code: commands },
        { kind: "p", text: "`serve` no toca tu workflow: mitoshi lee la API de GitHub y abre un panel en tu máquina. Si quieres CPU y memoria por step, entonces pon un step al inicio del job y otro al final." },
        { kind: "p", text: "También hay un modo para todo el equipo, con servidor, login de GitHub y acceso por repositorio." },
      ],
    },
    {
      id: "agents",
      title: "Hecho también para agentes",
      blocks: [
        { kind: "p", text: "Hoy, cuando el CI se rompe, la mitad de las veces quien va a mirar es un agente. Tirarle un log crudo es quemar tokens. Así que cada hallazgo sale con la evidencia, la base de comparación y una sugerencia de arreglo, en JSON, Markdown o vía MCP." },
        { kind: "p", text: "Y encontrar el problema no usa ningún modelo. Son reglas deterministas: el mismo run da el mismo hallazgo, siempre." },
      ],
    },
    {
      id: "status",
      title: "En qué punto está",
      blocks: [
        { kind: "p", text: "El repositorio se abrió el 18 de diciembre, así que tiene tres días mientras escribo esto. No hay release publicado: el instalador compila desde el código y necesita Go. Es MIT y avanza rápido." },
        { kind: "p", text: "[mitoshi.versatile.sh](https://mitoshi.versatile.sh) y [github.com/versatile-sh/mitoshi](https://github.com/versatile-sh/mitoshi)" },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "mitoshi: veja o run antes de ele acabar",
  summary: "Um raio-x ao vivo do GitHub Actions: qual step consome o tempo, quanto usa de CPU e memória, qual shard atrasa os outros e o que fazer com isso.",
  sections: [
    {
      id: "problem",
      title: "\"Este step levou 14 minutos\"",
      blocks: [
        { kind: "p", text: "É isso que a página do GitHub informa. Levou 14 minutos fazendo o quê? Era CPU, memória ou espera de rede? É sempre assim ou piorou essa semana? Tu abre o log, rola dez mil linhas e sai com um palpite." },
        { kind: "p", text: "Bah, cansei de ficar olhando bolinha amarela girar sem saber se valia a pena esperar." },
      ],
    },
    {
      id: "what",
      title: "O que ele mostra",
      blocks: [
        { kind: "list", items: [
          "Quanto do job cada step levou, ao vivo, com estimativa para o que ainda está rodando.",
          "CPU, memória e disco por step, e onde o runner chegou ao limite.",
          "Se os shards da matriz terminam juntos ou se um deles atrasa todos.",
          "Se um step melhorou ou piorou em relação ao próprio histórico.",
          "Os testes mais lentos e os mais instáveis ao longo de vários runs.",
        ] },
        { kind: "p", text: "Um exemplo real, de um run público do vtc com 28 jobs: no grupo de Windows, um shard levou 822 s enquanto a média era de cerca de 305 s, ou seja, 2,70 vezes mais. Três máquinas terminaram, e o run ficou esperando a quarta. Na página do GitHub são quatro bolinhas verdes." },
        { kind: "chart", title: "Shards do Windows nesse run", bars: [{ label: "shard 1", value: 822, display: "822 s", hot: true }, { label: "shard 2", value: 125, display: "125 s" }, { label: "shard 3", value: 147, display: "147 s" }, { label: "shard 4", value: 125, display: "125 s" }], caption: "Três máquinas esperando uma." },
        { kind: "image", src: "/shots/mitoshi-insights.webp", width: 1080, height: 675, alt: "mitoshi mostrando dois grupos de shards desequilibrados em um run do vtc", caption: "O mesmo run no mitoshi, já com o que fazer." },
      ],
    },
    {
      id: "start",
      title: "Como testar",
      blocks: [
        { kind: "code", lang: "sh", code: commands },
        { kind: "p", text: "O `serve` não mexe no teu workflow, o mitoshi lê a API do GitHub e abre um painel na tua máquina. Se tu quiser CPU e memória por step, bota um step no começo do job e outro no fim." },
        { kind: "p", text: "Também há um modo para o time inteiro, com servidor, login do GitHub e acesso por repositório." },
      ],
    },
    {
      id: "agents",
      title: "Feito também para agentes",
      blocks: [
        { kind: "p", text: "Hoje, quando o CI quebra, muitas vezes quem investiga é um agente. Jogar log cru nele é queimar token. Por isso, todo diagnóstico sai com a evidência, a base de comparação e uma sugestão de correção, em JSON, Markdown ou via MCP." },
        { kind: "p", text: "E encontrar o problema não depende de nenhum modelo. São regras determinísticas: o mesmo run produz sempre o mesmo diagnóstico." },
      ],
    },
    {
      id: "status",
      title: "Situação atual",
      blocks: [
        { kind: "p", text: "O repositório abriu no dia 18 de dezembro, tem três dias enquanto eu escrevo isso. Ainda não tem release publicada, o instalador compila a partir do código e precisa de Go. A licença é MIT, e o projeto avança rápido." },
        { kind: "p", text: "[mitoshi.versatile.sh](https://mitoshi.versatile.sh) e [github.com/versatile-sh/mitoshi](https://github.com/versatile-sh/mitoshi)" },
      ],
    },
  ],
};

export default post;
