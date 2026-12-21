import type { Post } from "./types";

const base = { slug: "vxc-v0-1-0", category: "releases", date: "2026-12-08", published: "2026-12-21", tags: ["vxc", "Go", "release"] } as const;

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.1.0: the door is open",
  summary: "The first public release of vxc, the suite of Go tools we build because our own linter was slow enough to skip.",
  sections: [
    {
      id: "why",
      title: "Why it exists",
      blocks: [
        { kind: "p", text: "I use a linter all day, and so do the agents that write code with me. When it takes long, everybody does the same thing: skips it and finds out in CI. The rule is still there, but it stopped protecting anything." },
        { kind: "p", text: "vxc came out of that. It's a suite of Go tools in the spirit of what oxc did for JavaScript: one repository, several tools, all sharing the same parser and the same way of reading a project." },
        { kind: "flow", nodes: [{ id: "parser", label: "parser", col: 0, row: 1 }, { id: "kit", label: "kit", col: 0, row: 2 }, { id: "lint", label: "vxlint", col: 1, row: 0 }, { id: "fmt", label: "vxfmt", col: 1, row: 1 }, { id: "test", label: "vxtest", col: 1, row: 2 }, { id: "vxc", label: "vxc", col: 2, row: 1, hot: true }], edges: [["parser", "lint"], ["parser", "fmt"], ["parser", "test"], ["kit", "lint"], ["kit", "test"], ["lint", "vxc"], ["fmt", "vxc"], ["test", "vxc"]], caption: "One parser at the base, several tools on top, one suite." },
      ],
    },
    {
      id: "what",
      title: "What shipped",
      blocks: [
        { kind: "p", text: "This one is the public starting line, not a feature list. The release notes have one sentence and the list of modules that got a tag:" },
        { kind: "table", head: ["Module", "What it is"], rows: [
          ["cmd/vxc", "the command that puts the suite together"],
          ["lint", "the linter, vxlint"],
          ["fmt", "the formatter, vxfmt"],
          ["parser", "the Go parser the tools share"],
          ["kit", "the common pieces, such as package loading"],
          ["test", "the test runner, vxtest"],
          ["tools/staticcheck, bench", "support for the checks and the measurements"],
        ] },
        { kind: "p", text: "Each module has its own tag because in Go that's how you install only the piece you want." },
      ],
    },
    {
      id: "bar",
      title: "The bar from day one",
      blocks: [
        { kind: "p", text: "Being fast is easy if you're allowed to be wrong. So the rule was set before the first tag: what goes in and what comes out must equal the tool you already use. How it works inside is our problem, and there anything goes." },
        { kind: "p", text: "The next release is where that starts to show in numbers." },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.1.0: se abrió la puerta",
  summary: "El primer release público de vxc, la suite de herramientas Go que hacemos porque nuestro propio linter era tan lento que daban ganas de saltárselo.",
  sections: [
    {
      id: "why",
      title: "Por qué existe",
      blocks: [
        { kind: "p", text: "Uso un linter todo el día, y los agentes que escriben código conmigo también. Cuando tarda, todos hacemos lo mismo: lo saltamos y nos enteramos en el CI. La regla sigue ahí, pero ya no protege nada." },
        { kind: "p", text: "vxc salió de ahí. Es una suite de herramientas Go, en la línea de lo que oxc hizo por JavaScript: un repositorio, varias herramientas, todas compartiendo el mismo parser y la misma forma de leer un proyecto." },
        { kind: "flow", nodes: [{ id: "parser", label: "parser", col: 0, row: 1 }, { id: "kit", label: "kit", col: 0, row: 2 }, { id: "lint", label: "vxlint", col: 1, row: 0 }, { id: "fmt", label: "vxfmt", col: 1, row: 1 }, { id: "test", label: "vxtest", col: 1, row: 2 }, { id: "vxc", label: "vxc", col: 2, row: 1, hot: true }], edges: [["parser", "lint"], ["parser", "fmt"], ["parser", "test"], ["kit", "lint"], ["kit", "test"], ["lint", "vxc"], ["fmt", "vxc"], ["test", "vxc"]], caption: "Un parser en la base, varias herramientas encima, una suite." },
      ],
    },
    {
      id: "what",
      title: "Qué salió",
      blocks: [
        { kind: "p", text: "Este es el punto de partida público, no una lista de features. La nota del release tiene una frase y los módulos que recibieron tag:" },
        { kind: "table", head: ["Módulo", "Qué es"], rows: [
          ["cmd/vxc", "el comando que junta la suite"],
          ["lint", "el linter, vxlint"],
          ["fmt", "el formatter, vxfmt"],
          ["parser", "el parser de Go que comparten las herramientas"],
          ["kit", "las piezas en común, como cargar paquetes"],
          ["test", "el runner de tests, vxtest"],
          ["tools/staticcheck, bench", "apoyo para los checks y las mediciones"],
        ] },
        { kind: "p", text: "Cada módulo tiene su propio tag porque en Go así se instala solo la pieza que quieres." },
      ],
    },
    {
      id: "bar",
      title: "La vara desde el día uno",
      blocks: [
        { kind: "p", text: "Ser rápido es fácil si te permites equivocarte. Por eso la regla vino antes del primer tag: lo que entra y lo que sale tiene que ser igual a lo de la herramienta que ya usas. Cómo funciona por dentro es problema nuestro, y ahí todo vale." },
        { kind: "p", text: "En el siguiente release eso empieza a verse en números." },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.1.0: a primeira versão pública",
  summary: "A primeira release pública do vxc, a suíte de ferramentas Go que construímos porque o nosso próprio linter era lento a ponto de dar vontade de pular.",
  sections: [
    {
      id: "why",
      title: "Por que isso existe",
      blocks: [
        { kind: "p", text: "Eu uso linter o dia inteiro, e os agentes que escrevem código comigo também. Quando ele demora todo mundo faz a mesma coisa, pula e descobre no CI. A regra continua lá, só que daí já não protege mais nada." },
        { kind: "p", text: "O vxc nasceu disso aí, é uma suíte de ferramentas Go, na linha do que o oxc fez pelo JavaScript: um repositório, várias ferramentas, todas compartilhando o mesmo parser e o mesmo jeito de ler um projeto." },
        { kind: "flow", nodes: [{ id: "parser", label: "parser", col: 0, row: 1 }, { id: "kit", label: "kit", col: 0, row: 2 }, { id: "lint", label: "vxlint", col: 1, row: 0 }, { id: "fmt", label: "vxfmt", col: 1, row: 1 }, { id: "test", label: "vxtest", col: 1, row: 2 }, { id: "vxc", label: "vxc", col: 2, row: 1, hot: true }], edges: [["parser", "lint"], ["parser", "fmt"], ["parser", "test"], ["kit", "lint"], ["kit", "test"], ["lint", "vxc"], ["fmt", "vxc"], ["test", "vxc"]], caption: "Um parser na base, várias ferramentas em cima, uma suíte só." },
      ],
    },
    {
      id: "what",
      title: "O que saiu",
      blocks: [
        { kind: "p", text: "Essa aqui é a largada, não é lista de funcionalidade. A nota da release tem uma frase só, mais os módulos que receberam tag:" },
        { kind: "table", head: ["Módulo", "O que é"], rows: [
          ["cmd/vxc", "o comando que reúne a suíte"],
          ["lint", "o linter, vxlint"],
          ["fmt", "o formatter, vxfmt"],
          ["parser", "o parser de Go que as ferramentas compartilham"],
          ["kit", "as peças em comum, como o carregamento de pacotes"],
          ["test", "o executor de testes, vxtest"],
          ["tools/staticcheck, bench", "apoio para as verificações e as medições"],
        ] },
        { kind: "p", text: "Cada módulo tem a tag dele porque em Go é assim que tu instala só o pedaço que quer." },
      ],
    },
    {
      id: "bar",
      title: "A régua desde o primeiro dia",
      blocks: [
        { kind: "p", text: "Ser rápido é fácil se tu puder errar. Por isso a regra veio antes da primeira tag, o que entra e o que sai tem que ser igual à ferramenta que tu já usa. Como funciona por dentro é problema nosso, e ali vale tudo." },
        { kind: "p", text: "Na release seguinte isso começa a aparecer em números." },
      ],
    },
  ],
};

export default post;
