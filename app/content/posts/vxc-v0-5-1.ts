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
        { kind: "p", text: "Anyone who has driven a pin by hand knows this one: one level wrong at the wrong moment and the other side understands something else. The protocol doesn't care about what you meant." },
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
        { kind: "p", text: "Quien alguna vez tocó un pin a mano conoce esta: un nivel equivocado en el momento equivocado y el otro lado entiende otra cosa. Al protocolo no le importa lo que quisiste decir." },
        { kind: "p", text: "El archivo que ni piensas como código sigue siendo interfaz. Un campo de descripción tumba producción igual que un puntero nulo, así que también tiene que pasar por un parser de verdad antes del tag, como todo lo demás." },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.5.1: dois-pontos derrubou a Action",
  summary: "A v0.5.0 saiu com uma GitHub Action que não carregava. A culpa era de dois caracteres numa descrição, e a correção saiu nove horas depois.",
  sections: [
    {
      id: "what",
      title: "O que rolou",
      blocks: [
        { kind: "p", text: "Reescrever 115 linters deu boa. O que quebrou foi uma frase. Na v0.5.0, todo job que usava a Action do vxc falhava no \"Set up job\", antes de rodar uma linha nossa." },
        { kind: "code", lang: "yaml", code: before, caption: "v0.5.0. Olha o meio da frase: \"stops: it\"." },
        { kind: "p", text: "Em YAML, dois-pontos seguido de espaço separa a chave do valor. Num texto sem aspas, o parser chega no \"stops: it\", acha que tá começando outra chave e desiste do arquivo. Não era lógica, era pontuação." },
      ],
    },
    {
      id: "fix",
      title: "O conserto",
      blocks: [
        { kind: "code", lang: "yaml", code: after, caption: "v0.5.1. A mesma frase, com aspas." },
        { kind: "p", text: "Duas aspas, uma release. A v0.5.0 saiu às 04:50 UTC e a v0.5.1 às 13:51 do mesmo dia. Se tu fixou `versatile-sh/vxc@v0.5.0` num workflow, passa pra `v0.5.1`. Os binários da v0.5.0 nunca foram o problema." },
      ],
    },
    {
      id: "lesson",
      title: "O que fica",
      blocks: [
        { kind: "p", text: "Quem já mexeu num pino na mão conhece essa: um nível errado na hora errada e o outro lado entende outra coisa. O protocolo não quer saber o que tu quis dizer." },
        { kind: "p", text: "O arquivo que tu nem pensa como código continua sendo interface. Um campo de descrição derruba produção igual a um ponteiro nulo, então ele também tem que passar por um parser de verdade antes da tag, que nem todo o resto." },
      ],
    },
  ],
};

export default post;
