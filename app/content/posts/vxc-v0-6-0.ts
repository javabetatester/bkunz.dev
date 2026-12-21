import type { Post } from "./types";

const base = { slug: "vxc-v0-6-0", draft: true, category: "releases", date: "2026-12-21", published: "2026-12-21", tags: ["vxc", "Go", "golangci-lint", "vxtest", "release"] } as const;

const agent = `vxc agent install -dry-run   # shows what it would write
vxc agent install
vxc agent pick               # everything, or tool by tool`;

const verify = "gh attestation verify <archive> --repo versatile-sh/vxc";

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.6.0: a cache that stops lying",
  summary: "vxc now follows golangci-lint 2.16.0, vxtest closes the holes where a stored pass could hide a failure, and every release ships with signed provenance.",
  sections: [
    {
      id: "cache",
      title: "The worst bug a test runner can have",
      blocks: [
        { kind: "p", text: "A slow test runner is annoying. One that says `ok` where `go test` would fail is dangerous, because you merge. Most of this release is about that: we went looking for ways vxtest, still in preview, could answer from the cache when it shouldn't, and found several." },
        { kind: "flow", nodes: [{ id: "e", label: "something changed", col: 0, row: 1 }, { id: "s", label: "sources", col: 1, row: 0 }, { id: "v", label: "env vars", col: 1, row: 1 }, { id: "f", label: "files it asked about", col: 1, row: 2 }, { id: "r", label: "run again", col: 2, row: 1, hot: true }], edges: [["e", "s"], ["e", "v"], ["e", "f"], ["s", "r"], ["v", "r"], ["f", "r"]], caption: "If any of the three changed, the stored result no longer counts." },
        { kind: "list", items: [
          "Every environment variable the test read now counts. Before, `PATH` and `HOME` were left out, so a test that needs a tool kept passing after the tool was gone.",
          "What the test asked about a file counts too: time, size, permissions, link target. A symlink pointed elsewhere used to go unnoticed.",
          "If a source changes while the run is building, nothing from that run is stored, even when the old content comes back.",
          "`--shard i/n` splits by the size of the test files, not by the times each machine recorded. Two machines could disagree, and then a package ran in no shard at all.",
        ] },
        { kind: "callout", tone: "note", text: "Results stored by earlier versions are not used. The first run after the update does the work again, on purpose." },
      ],
    },
    {
      id: "parity",
      title: "golangci-lint 2.16.0",
      blocks: [
        { kind: "p", text: "The reference moved from 2.15.0 to 2.16.0 and vxlint moved with it: gosec with the new G125, exhaustive with its three new settings, depguard, modernize and the rest. The Action also installs 2.16.0 by default." },
        { kind: "p", text: "In the v0.5.0 post I said the severity gosec gives each finding was missing. It's in now. What is still open is issue #833: with issue limits and one finding per line, goconst, mnd and errcheck can keep different findings than golangci-lint does." },
      ],
    },
    {
      id: "faster",
      title: "Less work after an edit",
      blocks: [
        { kind: "p", text: "On linux/amd64, with `-build scheduled`, vxtest now patches the test binary of the package you edited instead of linking it again. The binary is the one a full link makes, and Go's own linker takes over wherever the patch can't. Runs with coverage are cached too, and editing a `_test.go` links only that package." },
        { kind: "chart", title: "Test binaries left on disk, kubernetes", bars: [{ label: "before", value: 25, display: "25 GB" }, { label: "cache limit", value: 4, display: "4 GB", hot: true }], caption: "The limit existed and wasn't respected. Now it is." },
      ],
    },
    {
      id: "trust",
      title: "Proof of where it came from",
      blocks: [
        { kind: "p", text: "Releases are built on a GitHub runner with signed provenance, SBOMs in SPDX and CycloneDX, and third-party licences in every archive. There's a threat model listing what each tool reads, writes and sends, and a check that fails if a network package slips in without a stated reason." },
        { kind: "code", lang: "sh", code: verify, caption: "Don't take my word for it." },
      ],
    },
    {
      id: "agents",
      title: "Your agent sets it up",
      blocks: [
        { kind: "p", text: "The binary now carries its own skill for Claude Code, Codex, Copilot, Gemini CLI and Cursor. It writes the files, leaves a short pointer in the AGENTS.md or CLAUDE.md you already have, and touches nothing else." },
        { kind: "code", lang: "sh", code: agent },
        { kind: "p", text: "And if your Action stopped in the cache step because the workspace had no `go.sum`, that was ours, on v0.5.0 and v0.5.1. Fixed." },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.6.0: un caché que deja de mentir",
  summary: "vxc ahora sigue a golangci-lint 2.16.0, vxtest cierra los huecos donde un resultado guardado podía esconder una falla, y cada release sale con procedencia firmada.",
  sections: [
    {
      id: "cache",
      title: "El peor bug que puede tener un test runner",
      blocks: [
        { kind: "p", text: "Un test runner lento molesta. Uno que dice `ok` donde `go test` fallaría es peligroso, porque haces merge. Casi toda esta release trata de eso: buscamos en qué casos vxtest, todavía en preview, podía responder desde el caché sin deber, y encontramos varios." },
        { kind: "flow", nodes: [{ id: "e", label: "algo cambió", col: 0, row: 1 }, { id: "s", label: "fuentes", col: 1, row: 0 }, { id: "v", label: "variables", col: 1, row: 1 }, { id: "f", label: "archivos consultados", col: 1, row: 2 }, { id: "r", label: "corre de nuevo", col: 2, row: 1, hot: true }], edges: [["e", "s"], ["e", "v"], ["e", "f"], ["s", "r"], ["v", "r"], ["f", "r"]], caption: "Si cambió cualquiera de los tres, el resultado guardado ya no vale." },
        { kind: "list", items: [
          "Ahora cuenta cada variable de entorno que el test leyó. Antes `PATH` y `HOME` quedaban fuera, y un test que necesita una herramienta seguía pasando cuando ella ya no estaba.",
          "También cuenta lo que el test preguntó sobre un archivo: fecha, tamaño, permisos, destino del link. Un symlink apuntado a otro lado pasaba sin que nadie lo notara.",
          "Si una fuente cambia mientras la ejecución compila, no se guarda nada de ella, aunque vuelva el contenido anterior.",
          "`--shard i/n` divide por el tamaño de los archivos de test, no por los tiempos de cada máquina. Dos máquinas podían no coincidir, y entonces un paquete no corría en ningún shard.",
        ] },
        { kind: "callout", tone: "note", text: "Los resultados guardados por versiones anteriores no se usan. La primera ejecución después de actualizar hace todo el trabajo de nuevo, a propósito." },
      ],
    },
    {
      id: "parity",
      title: "golangci-lint 2.16.0",
      blocks: [
        { kind: "p", text: "La referencia pasó de la 2.15.0 a la 2.16.0 y vxlint fue con ella: gosec con el nuevo G125, exhaustive con sus tres opciones nuevas, depguard, modernize y los demás. La Action también instala la 2.16.0 por defecto." },
        { kind: "p", text: "En el texto de la v0.5.0 dije que faltaba la severidad que gosec da a cada hallazgo. Ya está. Lo que sigue abierto es la issue #833: con límites de issues y un hallazgo por línea, goconst, mnd y errcheck pueden conservar hallazgos distintos a los de golangci-lint." },
      ],
    },
    {
      id: "faster",
      title: "Menos trabajo después de editar",
      blocks: [
        { kind: "p", text: "En linux/amd64, con `-build scheduled`, vxtest ahora parchea el binario de test del paquete que editaste en vez de enlazarlo de nuevo. El binario es el mismo que da un link completo, y el linker de Go se encarga de lo que el parche no cubre. Las ejecuciones con coverage también usan caché, y editar un `_test.go` enlaza solo ese paquete." },
        { kind: "chart", title: "Binarios de test en disco, kubernetes", bars: [{ label: "antes", value: 25, display: "25 GB" }, { label: "límite del caché", value: 4, display: "4 GB", hot: true }], caption: "El límite existía y no se respetaba. Ahora sí." },
      ],
    },
    {
      id: "trust",
      title: "Prueba de dónde vino",
      blocks: [
        { kind: "p", text: "Las releases se compilan en un runner de GitHub con procedencia firmada, SBOM en SPDX y CycloneDX y las licencias de terceros en cada archivo. Hay un threat model con lo que cada herramienta lee, escribe y envía, y un check que falla si entra un paquete de red sin motivo escrito." },
        { kind: "code", lang: "sh", code: verify, caption: "No me creas a mí." },
      ],
    },
    {
      id: "agents",
      title: "Tu agente lo configura",
      blocks: [
        { kind: "p", text: "El binario ahora trae su propia skill para Claude Code, Codex, Copilot, Gemini CLI y Cursor. Escribe los archivos, deja una nota corta en el AGENTS.md o CLAUDE.md que ya tienes, y no toca nada más." },
        { kind: "code", lang: "sh", code: agent },
        { kind: "p", text: "Y si tu Action se detenía en el paso de caché porque el workspace no tenía `go.sum`, la culpa era nuestra, en la v0.5.0 y la v0.5.1. Corregido." },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.6.0: um cache que para de mentir",
  summary: "O vxc agora segue o golangci-lint 2.16.0, o vxtest fecha os buracos onde um resultado guardado podia esconder uma falha, e toda release sai com procedência assinada.",
  sections: [
    {
      id: "cache",
      title: "O pior bug que um test runner pode ter",
      blocks: [
        { kind: "p", text: "Test runner lento incomoda, agora, um que diz `ok` onde o `go test` ia falhar é perigoso, porque daí tu faz o merge. Quase toda essa release é sobre isso, a gente foi caçar onde o vxtest, que ainda é preview, podia responder do cache sem poder, e bah, achou vários." },
        { kind: "flow", nodes: [{ id: "e", label: "algo mudou", col: 0, row: 1 }, { id: "s", label: "código", col: 1, row: 0 }, { id: "v", label: "variáveis", col: 1, row: 1 }, { id: "f", label: "arquivos consultados", col: 1, row: 2 }, { id: "r", label: "roda de novo", col: 2, row: 1, hot: true }], edges: [["e", "s"], ["e", "v"], ["e", "f"], ["s", "r"], ["v", "r"], ["f", "r"]], caption: "Mudou qualquer um dos três, o resultado guardado não vale mais." },
        { kind: "list", items: [
          "Agora conta toda variável de ambiente que o teste leu. Antes `PATH` e `HOME` ficavam de fora, daí um teste que precisa de uma ferramenta seguia passando depois que ela sumia.",
          "Conta também o que o teste perguntou sobre um arquivo: data, tamanho, permissão, destino do link. Tu apontava um symlink para outro lugar e ninguém notava.",
          "Se o código muda enquanto a execução está compilando, nada dela é guardado, nem se o conteúdo antigo voltar.",
          "O `--shard i/n` divide pelo tamanho dos arquivos de teste, não pelo tempo que cada máquina anotou. Duas máquinas podiam discordar, e daí um pacote não rodava em shard nenhum.",
        ] },
        { kind: "callout", tone: "note", text: "Resultado guardado por versão antiga não é usado. A primeira execução depois de atualizar refaz tudo, e é de propósito." },
      ],
    },
    {
      id: "parity",
      title: "golangci-lint 2.16.0",
      blocks: [
        { kind: "p", text: "A referência foi da 2.15.0 para a 2.16.0 e o vxlint foi junto: gosec com o G125 novo, exhaustive com as três opções novas, depguard, modernize e o resto da turma. A Action também instala a 2.16.0 por padrão." },
        { kind: "p", text: "No texto da v0.5.0 eu disse que faltava a severidade que o gosec dá para cada resultado, agora tem. O que segue aberto é a issue #833: com limite de issues e um resultado por linha, goconst, mnd e errcheck podem manter resultados diferentes dos do golangci-lint." },
      ],
    },
    {
      id: "faster",
      title: "Menos trabalho depois de editar",
      blocks: [
        { kind: "p", text: "No linux/amd64, com `-build scheduled`, o vxtest agora remenda o binário de teste do pacote que tu editou em vez de linkar tudo de novo. O binário é o mesmo que um link completo faz, e onde o remendo não dá conta o linker do Go assume. Execução com coverage também entrou no cache, e editar um `_test.go` linka só aquele pacote." },
        { kind: "chart", title: "Binários de teste no disco, kubernetes", bars: [{ label: "antes", value: 25, display: "25 GB" }, { label: "limite do cache", value: 4, display: "4 GB", hot: true }], caption: "O limite existia e não era respeitado, agora é." },
      ],
    },
    {
      id: "trust",
      title: "Prova de onde veio",
      blocks: [
        { kind: "p", text: "A release é compilada em um runner do GitHub com procedência assinada, SBOM em SPDX e CycloneDX e as licenças de terceiros dentro de cada arquivo. Tem um threat model com o que cada ferramenta lê, escreve e envia, e um check que falha se um pacote de rede entrar sem motivo escrito." },
        { kind: "code", lang: "sh", code: verify, caption: "Não precisa acreditar em mim." },
      ],
    },
    {
      id: "agents",
      title: "O teu agente configura",
      blocks: [
        { kind: "p", text: "O binário agora traz a própria skill para Claude Code, Codex, Copilot, Gemini CLI e Cursor. Ele escreve os arquivos, deixa um recado curto no AGENTS.md ou CLAUDE.md que tu já tem, e não mexe em mais nada." },
        { kind: "code", lang: "sh", code: agent },
        { kind: "p", text: "E se a tua Action parava no passo do cache porque o workspace não tinha `go.sum`, a culpa era nossa, na v0.5.0 e na v0.5.1. Está corrigido." },
      ],
    },
  ],
};

export default post;
