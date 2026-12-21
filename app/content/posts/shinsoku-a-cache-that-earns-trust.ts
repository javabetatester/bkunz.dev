import type { Post } from "./types";

const base = { slug: "shinsoku-a-cache-that-earns-trust", category: "releases", date: "2026-12-21", published: "2026-12-21", tags: ["shinsoku", "Go", "task runner", "cache"] } as const;

const commands = "go install github.com/versatile-sh/shinsoku/cmd/shinsoku@latest\n\nshinsoku init\nshinsoku run --dry\nshinsoku run\nshinsoku explain build";

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "shinsoku: a cache has to earn trust",
  summary: "A task runner for Go repositories that runs everything in parallel and only skips a task after the cache has agreed with the real run.",
  sections: [
    {
      id: "name",
      title: "The name",
      blocks: [
        { kind: "p", text: "神速, shinsoku, is Japanese for \"godlike speed\". It's a big name for something that runs shell commands, I know. But the interesting part isn't the speed, it's what it refuses to do to get there." },
      ],
    },
    {
      id: "problem",
      title: "A wrong cache is worse than no cache",
      blocks: [
        { kind: "p", text: "Every task runner promises the same thing: if nothing changed, don't run it again. The trouble is that \"nothing changed\" depends on you having declared every file, variable and tool the task reads. Forget one and the cache hands you an old green with full confidence." },
        { kind: "p", text: "You lose an afternoon on that and never trust it again. Then you start running with `--force`, and the cache is there for nothing." },
      ],
    },
    {
      id: "how",
      title: "What it does differently",
      blocks: [
        { kind: "p", text: "In shinsoku, a hit isn't served right away. The command still runs and the result is compared with what was stored. Only after agreeing N times in a row, and you pick the N, does it start skipping." },
        { kind: "flow", nodes: [{ id: "h", label: "cache hit", col: 0, row: 0 }, { id: "r", label: "run anyway", col: 1, row: 0 }, { id: "c", label: "compare", col: 2, row: 0 }, { id: "n", label: "agrees N times", col: 3, row: 0 }, { id: "s", label: "skip", col: 4, row: 0, hot: true }], edges: [["h", "r"], ["r", "c"], ["c", "n"], ["n", "s"]], caption: "Only the last node saves time, the others are there to earn it." },
        { kind: "list", items: [
          "In Go, you name the packages and it finds the files they read, `testdata` included. You don't keep a list by hand.",
          "A failed command is never stored.",
          "Remote cache only counts with a verified signature, and still has to earn trust on your machine.",
          "When a task misses, `shinsoku explain` says what changed: which file, which variable, which tool.",
        ] },
        { kind: "code", lang: "sh", code: commands },
        { kind: "p", text: "Tasks run in parallel, in waves, according to what each one needs. And a `go vet` or `go test` waits for the `go build` of the same folder, so the packages compile once and not once per process." },
      ],
    },
    {
      id: "coming",
      title: "If you come from another runner",
      blocks: [
        { kind: "p", text: "The commands are the ones you already know: `run`, `ls`, `graph`, `watch`, `prune`, `--filter`, `--affected`. It also reads `turbo.json`, so you can try it without migrating anything." },
      ],
    },
    {
      id: "status",
      title: "Where it stands",
      blocks: [
        { kind: "p", text: "It's new, MIT, and has no published release. There's also no published benchmark, so I'm not going to tell you how many times faster it is. When there's a number, it comes with the conditions next to it." },
        { kind: "p", text: "[github.com/versatile-sh/shinsoku](https://github.com/versatile-sh/shinsoku)" },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "shinsoku: un caché tiene que ganarse la confianza",
  summary: "Un task runner para repositorios Go que corre todo en paralelo y solo se salta una tarea después de que el caché coincidió con la ejecución real.",
  sections: [
    {
      id: "name",
      title: "El nombre",
      blocks: [
        { kind: "p", text: "神速, shinsoku, significa \"velocidad divina\" en japonés. Es un nombre grande para algo que corre comandos de shell, lo sé. Pero lo interesante no es la velocidad, es lo que se niega a hacer para llegar a ella." },
      ],
    },
    {
      id: "problem",
      title: "Un caché equivocado es peor que no tener caché",
      blocks: [
        { kind: "p", text: "Todo task runner promete lo mismo: si nada cambió, no corre de nuevo. El problema es que \"nada cambió\" depende de que hayas declarado cada archivo, variable y herramienta que la tarea lee. Olvidas uno y el caché te entrega un verde viejo con toda la confianza del mundo." },
        { kind: "p", text: "Pierdes una tarde en eso y no vuelves a confiar. Entonces empiezas a correr todo con `--force`, y el caché queda ahí de adorno." },
      ],
    },
    {
      id: "how",
      title: "Qué hace distinto",
      blocks: [
        { kind: "p", text: "En shinsoku, un hit no se sirve de inmediato. El comando corre igual y el resultado se compara con lo que estaba guardado. Solo después de coincidir N veces seguidas, y el N lo eliges tú, empieza a saltarse la tarea." },
        { kind: "flow", nodes: [{ id: "h", label: "hay caché", col: 0, row: 0 }, { id: "r", label: "corre igual", col: 1, row: 0 }, { id: "c", label: "compara", col: 2, row: 0 }, { id: "n", label: "coincide N veces", col: 3, row: 0 }, { id: "s", label: "salta", col: 4, row: 0, hot: true }], edges: [["h", "r"], ["r", "c"], ["c", "n"], ["n", "s"]], caption: "Solo el último nodo ahorra tiempo, los demás están para ganárselo." },
        { kind: "list", items: [
          "En Go, tú indicas los paquetes y él descubre los archivos que leen, `testdata` incluido. No tienes que mantener una lista a mano.",
          "Un comando que falló nunca se guarda.",
          "El caché remoto solo vale con firma verificada, y aun así tiene que ganar confianza en tu máquina.",
          "Cuando una tarea falla con el caché, `shinsoku explain` dice qué cambió: qué archivo, qué variable, qué herramienta.",
        ] },
        { kind: "code", lang: "sh", code: commands },
        { kind: "p", text: "Las tareas corren en paralelo, en oleadas, según lo que cada una necesita. Y un `go vet` o `go test` espera al `go build` de la misma carpeta, para compilar los paquetes una sola vez y no una vez por proceso." },
      ],
    },
    {
      id: "coming",
      title: "Si vienes de otro runner",
      blocks: [
        { kind: "p", text: "Los comandos son los que ya conoces: `run`, `ls`, `graph`, `watch`, `prune`, `--filter`, `--affected`. También lee `turbo.json`, así que puedes probarlo sin migrar nada." },
      ],
    },
    {
      id: "status",
      title: "En qué punto está",
      blocks: [
        { kind: "p", text: "Es nuevo, MIT, y no tiene release publicado. Tampoco tiene benchmark publicado, así que no te voy a decir cuántas veces más rápido es. Cuando haya números, vendrán con la condición al lado." },
        { kind: "p", text: "[github.com/versatile-sh/shinsoku](https://github.com/versatile-sh/shinsoku)" },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "shinsoku: cache precisa merecer confiança",
  summary: "Um task runner para repositórios Go que roda tudo em paralelo e só pula uma tarefa depois que o cache coincide com a execução real.",
  sections: [
    {
      id: "name",
      title: "O nome",
      blocks: [
        { kind: "p", text: "神速, shinsoku, é \"velocidade divina\" em japonês. É um baita nome para uma coisa que roda comando de shell, eu sei. Só que o interessante não é a velocidade, é o que ele se recusa a fazer para chegar nela." },
      ],
    },
    {
      id: "problem",
      title: "Cache errado é pior do que nenhum cache",
      blocks: [
        { kind: "p", text: "Todo task runner promete a mesma coisa: se nada mudou, a tarefa não roda de novo. O problema é que \"nada mudou\" depende de tu ter declarado cada arquivo, variável e ferramenta que a tarefa lê. Esquece um só e o cache te entrega um resultado antigo com toda a confiança do mundo." },
        { kind: "p", text: "Tu perde uma tarde nisso e nunca mais confia, daí começa a rodar tudo com `--force` e o cache vira enfeite." },
      ],
    },
    {
      id: "how",
      title: "O que ele faz diferente",
      blocks: [
        { kind: "p", text: "No shinsoku, um acerto de cache não é usado de imediato. O comando roda mesmo assim, e o resultado é comparado com o que estava guardado. Só depois de coincidir N vezes seguidas, e o N é tu que escolhe, ele começa a pular a tarefa." },
        { kind: "flow", nodes: [{ id: "h", label: "tem cache", col: 0, row: 0 }, { id: "r", label: "roda igual", col: 1, row: 0 }, { id: "c", label: "compara", col: 2, row: 0 }, { id: "n", label: "bate N vezes", col: 3, row: 0 }, { id: "s", label: "pula", col: 4, row: 0, hot: true }], edges: [["h", "r"], ["r", "c"], ["c", "n"], ["n", "s"]], caption: "Só o último nó economiza tempo, os outros existem para merecer isso." },
        { kind: "list", items: [
          "Em Go, tu informa os pacotes e ele descobre os arquivos que eles leem, inclusive `testdata`. Não é preciso manter uma lista manual.",
          "O resultado de um comando que falhou nunca é guardado.",
          "Cache remoto só vale com assinatura verificada, e ainda precisa ganhar confiança na tua máquina.",
          "Quando uma tarefa não encontra cache, o `shinsoku explain` diz o que mudou: qual arquivo, qual variável, qual ferramenta.",
        ] },
        { kind: "code", lang: "sh", code: commands },
        { kind: "p", text: "As tarefas rodam em paralelo, em ondas, conforme o que cada uma precisa. E um `go vet` ou `go test` espera o `go build` da mesma pasta, para compilar os pacotes uma única vez, e não uma vez por processo." },
      ],
    },
    {
      id: "coming",
      title: "Se tu vem de outro runner",
      blocks: [
        { kind: "p", text: "Os comandos são os que tu já conhece: `run`, `ls`, `graph`, `watch`, `prune`, `--filter`, `--affected`. Ele também lê `turbo.json`, então é possível testar sem migrar nada." },
      ],
    },
    {
      id: "status",
      title: "Situação atual",
      blocks: [
        { kind: "p", text: "O projeto é novo, tem licença MIT e ainda não tem release publicada. Também não tem benchmark publicado, então eu não vou te dizer quantas vezes mais rápido ele é. Quando tiver número, vem com a condição do lado." },
        { kind: "p", text: "[github.com/versatile-sh/shinsoku](https://github.com/versatile-sh/shinsoku)" },
      ],
    },
  ],
};

export default post;
