import type { Post } from "./types";

const base = { slug: "vxc-v0-5-0", category: "releases", date: "2026-12-15", published: "2026-12-21", tags: ["vxc", "Go", "lint", "golangci-lint", "release"] } as const;

const install = "curl -fsSL vxc.versatile.sh/install | sh";

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.5.0: all 115 linters, no borrowed engine",
  summary: "Every linter of golangci-lint 2.15.0 now runs on vxc's own code. On 100 public repositories, no finding of an enabled linter differs.",
  sections: [
    {
      id: "native",
      title: "Nothing borrowed",
      blocks: [
        { kind: "p", text: "In v0.4.0, of golangci-lint's 115 linters, 57 ran on our code, 57 ran the original analyzer untouched and 1 was partial. It worked, but half the engine wasn't ours, and you can't speed up what you don't control." },
        { kind: "chart", title: "Linters running in our own code", bars: [{ label: "v0.4.0", value: 57, display: "57 / 115" }, { label: "v0.5.0", value: 115, display: "115 / 115", hot: true }], caption: "In v0.4.0 the other half was the original analyzer, hosted." },
        { kind: "p", text: "In v0.5.0 all 115 are native: 47 look only at syntax and 68 need types. That includes the 46 govet passes, staticcheck's 160 checks, revive's 105 rules and gocritic's 108 checkers." },
        { kind: "p", text: "golangci-lint still shows up in one situation: when your config asks for something vxlint doesn't run, like a custom plugin or a linter name it doesn't know." },
      ],
    },
    {
      id: "parity",
      title: "Did it match?",
      blocks: [
        { kind: "p", text: "Rewriting a linter is easy. The hard part is getting exactly the same answer, including the odd ones. So it went back to the 100 public repositories, on pinned commits, 62 with their own config and 38 on the defaults:" },
        { kind: "table", head: ["Result", "Config as it is", "After vxc migrate"], rows: [
          ["Same findings and exit code", "91", "90"],
          ["Differs only on a package that doesn't load", "8", "9"],
          ["Both tools fail the same way", "1", "1"],
          ["Different finding of an enabled linter", "0", "0"],
        ] },
        { kind: "p", text: "Those 8 are packages that don't even load at that commit: generated code nobody committed, an embed of a build output, a missing C header. The two tools complain about the broken package in different ways." },
      ],
    },
    {
      id: "more",
      title: "What else came along",
      blocks: [
        { kind: "code", lang: "sh", code: install, caption: "Downloads the archive for your platform, checks the SHA-256 and installs into ~/.local/bin." },
        { kind: "list", items: [
          "`silent-skip`, a new rule that catches a test skipped with no reason given. A silent skip is a test that died and nobody buried.",
          "The Action got `install-only`: it puts vxc on the PATH and stops, for people who want to run the command themselves.",
          "vxtest, in preview: it takes the flags of `go test` and runs only the packages your change can affect.",
          "vxaudit, a new module that looks for tests that can't fail.",
        ] },
        { kind: "callout", tone: "note", text: "About vxtest, straight: on small repositories, on GitHub's runners, it shows no gain over go test and can be slower after an edit. That's why it says preview." },
      ],
    },
    {
      id: "out",
      title: "What stayed out",
      blocks: [
        { kind: "p", text: "There's no `--fix` yet, no language server for `vxc lint`, and the severity gosec gives each finding is missing when no rule of yours sets one. It's written in the release notes with the issue number, because finding out by surprise is worse." },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.5.0: los 115 linters, sin motor prestado",
  summary: "Todos los linters de golangci-lint 2.15.0 ahora corren con código propio de vxc. En 100 repositorios públicos, ningún hallazgo de un linter activado salió distinto.",
  sections: [
    {
      id: "native",
      title: "Nada prestado",
      blocks: [
        { kind: "p", text: "En la v0.4.0, de los 115 linters de golangci-lint, 57 corrían con código nuestro, 57 corrían el analyzer original sin tocarlo y 1 era parcial. Funcionaba, pero la mitad del motor no era nuestra, y no puedes acelerar lo que no controlas." },
        { kind: "chart", title: "Linters en código propio", bars: [{ label: "v0.4.0", value: 57, display: "57 / 115" }, { label: "v0.5.0", value: 115, display: "115 / 115", hot: true }], caption: "En la v0.4.0 la otra mitad era el analyzer original, alojado." },
        { kind: "p", text: "En la v0.5.0 los 115 son nativos: 47 miran solo la sintaxis y 68 necesitan tipos. Ahí entran los 46 passes de govet, los 160 checks de staticcheck, las 105 reglas de revive y los 108 checkers de gocritic." },
        { kind: "p", text: "golangci-lint todavía aparece en una situación: cuando tu config pide algo que vxlint no corre, como un plugin propio o un nombre de linter que no conoce." },
      ],
    },
    {
      id: "parity",
      title: "Bien, ¿pero coincidió?",
      blocks: [
        { kind: "p", text: "Reescribir un linter es fácil. Lo difícil es dar exactamente la misma respuesta, hasta en los casos raros. Así que volvió todo a los 100 repositorios públicos, en un commit fijo, 62 con config propia y 38 con la config por defecto:" },
        { kind: "table", head: ["Resultado", "Config tal como está", "Después de vxc migrate"], rows: [
          ["Mismos hallazgos y exit code", "91", "90"],
          ["Solo cambia en un paquete que no carga", "8", "9"],
          ["Las dos fallan igual", "1", "1"],
          ["Hallazgo distinto de un linter activado", "0", "0"],
        ] },
        { kind: "p", text: "Esos 8 son paquetes que ni siquiera cargan en ese commit: código generado que nadie commiteó, un embed de un archivo de build, un header de C que falta. Las dos herramientas se quejan del paquete roto de forma distinta." },
      ],
    },
    {
      id: "more",
      title: "Qué más vino",
      blocks: [
        { kind: "code", lang: "sh", code: install, caption: "Descarga el archivo de tu plataforma, verifica el SHA-256 y lo instala en ~/.local/bin." },
        { kind: "list", items: [
          "`silent-skip`, una regla nueva que detecta tests saltados sin un motivo escrito. Un skip callado es un test que murió y nadie enterró.",
          "La Action ganó `install-only`: pone vxc en el PATH y se detiene ahí, para quien quiere correr el comando por su cuenta.",
          "vxtest, en preview: acepta los flags de `go test` y corre solo los paquetes que tu cambio puede afectar.",
          "vxaudit, un módulo nuevo que busca tests que no tienen cómo fallar.",
        ] },
        { kind: "callout", tone: "note", text: "Sobre vxtest, sin rodeos: en un repositorio pequeño, en el runner de GitHub, no muestra ganancia sobre go test y puede ser más lento después de una edición. Por eso dice preview." },
      ],
    },
    {
      id: "out",
      title: "Qué quedó fuera",
      blocks: [
        { kind: "p", text: "Todavía no hay `--fix`, no hay language server para `vxc lint`, y falta la severidad que gosec asigna a cada hallazgo cuando ninguna regla tuya la define. Está en la nota del release con el número del issue, porque enterarse por sorpresa es peor." },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.5.0: os 115 linters em código próprio",
  summary: "Todo linter do golangci-lint 2.15.0 agora roda em código do próprio vxc. Em 100 repositórios públicos, nenhum resultado de linter ativo foi diferente.",
  sections: [
    {
      id: "native",
      title: "Tudo em código próprio",
      blocks: [
        { kind: "p", text: "Na v0.4.0, dos 115 linters do golangci-lint, 57 rodavam em código nosso, 57 rodavam o analyzer original sem alterações e 1 era parcial. Funcionava, só que metade do motor não era nossa, e tu não acelera o que não controla." },
        { kind: "chart", title: "Linters em código próprio", bars: [{ label: "v0.4.0", value: 57, display: "57 / 115" }, { label: "v0.5.0", value: 115, display: "115 / 115", hot: true }], caption: "Na v0.4.0 a outra metade era o analyzer original, hospedado." },
        { kind: "p", text: "Na v0.5.0 os 115 são nativos: 47 analisam apenas a sintaxe e 68 precisam de tipos. Isso inclui os 46 passes do govet, os 160 checks do staticcheck, as 105 regras do revive e os 108 checkers do gocritic." },
        { kind: "p", text: "O golangci-lint ainda aparece em uma situação: quando a tua configuração pede algo que o vxlint não roda, como um plugin próprio ou um nome de linter que ele não conhece." },
      ],
    },
    {
      id: "parity",
      title: "Tá, mas o resultado é o mesmo?",
      blocks: [
        { kind: "p", text: "Reescrever linter é fácil, difícil é dar exatamente a mesma resposta, até nos casos esquisitos. Então voltamos nos mesmos 100 repositórios públicos, em commits fixos, 62 com configuração própria e 38 com a padrão:" },
        { kind: "table", head: ["Resultado", "Configuração original", "Depois do vxc migrate"], rows: [
          ["Mesmos resultados e código de saída", "91", "90"],
          ["Diferença só em pacotes que não carregam", "8", "9"],
          ["As duas falham da mesma forma", "1", "1"],
          ["Diferença em linter ativo", "0", "0"],
        ] },
        { kind: "p", text: "Nesses 8, há pacotes que nem carregam naquele commit: código gerado que não foi commitado, embed de um arquivo de build, header de C ausente. As duas ferramentas relatam o pacote quebrado de formas diferentes." },
      ],
    },
    {
      id: "more",
      title: "O que mais mudou",
      blocks: [
        { kind: "code", lang: "sh", code: install, caption: "Baixa o arquivo da tua plataforma, confere o SHA-256 e instala em ~/.local/bin." },
        { kind: "list", items: [
          "`silent-skip`, regra nova que encontra testes pulados sem motivo escrito. Um teste pulado em silêncio é um teste que deixou de existir sem ninguém notar.",
          "A Action ganhou `install-only`: coloca o vxc no PATH e para por aí, para quem prefere rodar o comando por conta própria.",
          "vxtest, em preview: aceita as flags do `go test` e roda só os pacotes que a tua mudança pode afetar.",
          "vxaudit, módulo novo que procura testes que não têm como falhar.",
        ] },
        { kind: "callout", tone: "note", text: "Sobre o vxtest eu vou ser bem sincero, em repositório pequeno, no runner do GitHub, ele não mostra ganho sobre o go test e pode ficar mais lento depois de uma edição. Por isso ele está marcado como preview." },
      ],
    },
    {
      id: "out",
      title: "O que ficou de fora",
      blocks: [
        { kind: "p", text: "Ainda não há `--fix` nem language server para o `vxc lint`, e falta a severidade que o gosec atribui a cada resultado quando nenhuma regra tua define uma. Está tudo na nota da release com o número da issue, porque descobrir de surpresa é bem pior." },
      ],
    },
  ],
};

export default post;
