import type { Post } from "./types";

const base = { slug: "vxc-v0-5-1", category: "releases", date: "2026-12-15", published: "2026-12-21", tags: ["vxc", "GitHub Actions", "YAML", "release"] } as const;

const before = "install-only:\n  description: true puts vxc on PATH and stops: it installs no golangci-lint, runs no lint and uses no cache.";
const after = "install-only:\n  description: 'true puts vxc on PATH and stops: it installs no golangci-lint, runs no lint and uses no cache.'";

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.5.1: a colon took the Action down",
  summary: "v0.5.0 shipped with a GitHub Action that didn't load. The cause was two characters in a description, and the fix came out nine hours later.",
  sections: [
    {
      id: "what",
      title: "What happened",
      blocks: [
        { kind: "p", text: "Rewriting 115 linters went fine. What broke was a sentence. In v0.5.0 every job that used the vxc Action failed in \"Set up job\", before running a single line of ours." },
        { kind: "flow", nodes: [{ id: "w", label: "workflow", col: 0, row: 0 }, { id: "s", label: "Set up job", col: 1, row: 0 }, { id: "y", label: "action.yml", col: 2, row: 0, hot: true }, { id: "v", label: "vxc lint", col: 3, row: 0 }], edges: [["w", "s"], ["s", "y"]], caption: "It stopped at the third node, vxc never got to run." },
        { kind: "code", lang: "yaml", code: before, caption: "v0.5.0. Look at the middle of the sentence: \"stops: it\"." },
        { kind: "p", text: "In YAML, a colon followed by a space separates a key from its value. In text without quotes, the parser reaches \"stops: it\", thinks another key is starting and gives up on the file. It wasn't logic, it was punctuation." },
      ],
    },
    {
      id: "fix",
      title: "The fix",
      blocks: [
        { kind: "code", lang: "yaml", code: after, caption: "v0.5.1. The same sentence, with quotes." },
        { kind: "p", text: "Two quotes, one release. v0.5.0 went out at 04:50 UTC and v0.5.1 at 13:51 on the same day. If you pinned `versatile-sh/vxc@v0.5.0` in a workflow, move to `v0.5.1`. The binaries of v0.5.0 were never the problem." },
      ],
    },
    {
      id: "lesson",
      title: "What stays with me",
      blocks: [
        { kind: "p", text: "The parser doesn't care about what you meant. It reads what is written, and two characters were enough for it to read something else." },
        { kind: "p", text: "The file you never think of as code is still an interface. A description field takes down production just like a nil pointer does, so it has to be loaded by a real parser before the tag, same as everything else." },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.5.1: unos dos puntos tumbaron la Action",
  summary: "La v0.5.0 salió con una GitHub Action que no cargaba. La culpa fue de dos caracteres en una descripción, y la corrección salió nueve horas después.",
  sections: [
    {
      id: "what",
      title: "Qué pasó",
      blocks: [
        { kind: "p", text: "Reescribir 115 linters salió bien. Lo que se rompió fue una frase. En la v0.5.0, todo job que usaba la Action de vxc fallaba en \"Set up job\", antes de correr una sola línea nuestra." },
        { kind: "flow", nodes: [{ id: "w", label: "workflow", col: 0, row: 0 }, { id: "s", label: "Set up job", col: 1, row: 0 }, { id: "y", label: "action.yml", col: 2, row: 0, hot: true }, { id: "v", label: "vxc lint", col: 3, row: 0 }], edges: [["w", "s"], ["s", "y"]], caption: "Se detuvo en el tercer nodo, vxc nunca llegó a correr." },
        { kind: "code", lang: "yaml", code: before, caption: "v0.5.0. Mira la mitad de la frase: \"stops: it\"." },
        { kind: "p", text: "En YAML, dos puntos seguidos de un espacio separan la clave del valor. En un texto sin comillas, el parser llega a \"stops: it\", cree que empieza otra clave y abandona el archivo. No era lógica, era puntuación." },
      ],
    },
    {
      id: "fix",
      title: "El arreglo",
      blocks: [
        { kind: "code", lang: "yaml", code: after, caption: "v0.5.1. La misma frase, con comillas." },
        { kind: "p", text: "Dos comillas, un release. La v0.5.0 salió a las 04:50 UTC y la v0.5.1 a las 13:51 del mismo día. Si fijaste `versatile-sh/vxc@v0.5.0` en un workflow, pasa a `v0.5.1`. Los binarios de la v0.5.0 nunca fueron el problema." },
      ],
    },
    {
      id: "lesson",
      title: "Qué queda",
      blocks: [
        { kind: "p", text: "Al parser no le importa lo que quisiste decir. Lee lo que está escrito, y dos caracteres bastaron para que leyera otra cosa." },
        { kind: "p", text: "El archivo que ni piensas como código sigue siendo interfaz. Un campo de descripción tumba producción igual que un puntero nulo, así que también tiene que pasar por un parser de verdad antes del tag, como todo lo demás." },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.5.1: dois-pontos derrubaram a Action",
  summary: "A v0.5.0 saiu com uma GitHub Action que não carregava. A culpa era de dois caracteres em uma descrição, e a correção saiu nove horas depois.",
  sections: [
    {
      id: "what",
      title: "O que aconteceu",
      blocks: [
        { kind: "p", text: "Reescrever 115 linters deu certo, o que quebrou foi uma frase. Capaz, né? Na v0.5.0, todo job que usava a Action do vxc falhava no \"Set up job\", antes de executar qualquer linha nossa." },
        { kind: "flow", nodes: [{ id: "w", label: "workflow", col: 0, row: 0 }, { id: "s", label: "Set up job", col: 1, row: 0 }, { id: "y", label: "action.yml", col: 2, row: 0, hot: true }, { id: "v", label: "vxc lint", col: 3, row: 0 }], edges: [["w", "s"], ["s", "y"]], caption: "Parou no terceiro nó, o vxc nem chegou a rodar." },
        { kind: "code", lang: "yaml", code: before, caption: "v0.5.0. Repara no meio da frase: \"stops: it\"." },
        { kind: "p", text: "Em YAML, dois-pontos seguidos de espaço separam a chave do valor. Em um texto sem aspas, o parser chega a \"stops: it\", entende que está começando outra chave e desiste do arquivo. Não era lógica, era pontuação." },
      ],
    },
    {
      id: "fix",
      title: "A correção",
      blocks: [
        { kind: "code", lang: "yaml", code: after, caption: "v0.5.1. A mesma frase, com aspas." },
        { kind: "p", text: "Duas aspas, uma release. A v0.5.0 saiu às 04:50 UTC e a v0.5.1 às 13:51 do mesmo dia. Se tu fixou `versatile-sh/vxc@v0.5.0` em um workflow, passa para `v0.5.1`. Os binários da v0.5.0 nunca foram o problema." },
      ],
    },
    {
      id: "lesson",
      title: "O que fica",
      blocks: [
        { kind: "p", text: "O parser não quer saber o que tu quis dizer, ele lê o que está escrito, e dois caracteres bastaram para ele ler outra coisa." },
        { kind: "p", text: "Um arquivo que ninguém vê como código continua sendo uma interface. Um campo de descrição derruba a produção tanto quanto um ponteiro nulo, então ele também precisa passar por um parser real antes da tag, como todo o resto." },
      ],
    },
  ],
};

export default post;
