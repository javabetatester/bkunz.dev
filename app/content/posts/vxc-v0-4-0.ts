import type { Post } from "./types";

const base = { slug: "vxc-v0-4-0", category: "releases", date: "2026-12-10", published: "2026-12-21", tags: ["vxc", "Go", "lint", "performance", "release"] } as const;

const install = "go install vxc.versatile.sh/cmd/vxc@v0.4.0 vxc.versatile.sh/cmd/vxc/vxc-typed@v0.4.0\n\ncd your-module\nvxc migrate\nvxc lint";

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.4.0: same findings, less waiting",
  summary: "vxc now reads your .golangci.yml as it is. On the 67 repositories where both tools found the same things, the median was 6.80x faster with empty caches.",
  sections: [
    {
      id: "what",
      title: "One binary, three commands",
      blocks: [
        { kind: "p", text: "Here vxc became a tool you can actually drop into a project: `vxc lint`, `vxc fmt` and `vxc migrate`. It's also the first release with archives for the GitHub Action to download." },
        { kind: "code", lang: "sh", code: install },
        { kind: "p", text: "The part I care about most: you don't have to rewrite your config. `vxc lint` reads the `.golangci.yml` you have and reports what golangci-lint 2.15.0 reports. If the config turns on a linter vxc doesn't have, it calls golangci-lint for that one and merges the findings." },
      ],
    },
    {
      id: "how",
      title: "Where the time went",
      blocks: [
        { kind: "p", text: "Plenty of rules don't need to know types. They need the file, parsed, and that's it. So vxlint runs them as soon as each file comes out of the parser, without loading packages. What does need types runs one package at a time, with a cache per package." },
        { kind: "p", text: "The formatter follows the same idea. gofmt, gofumpt, goimports, gci and golines became one pass over each file, and the output is byte-identical to running each one in golangci-lint's order." },
      ],
    },
    {
      id: "numbers",
      title: "The numbers, with their conditions",
      blocks: [
        { kind: "p", text: "We ran it on 100 public Go repositories, each with its own config, both tools in the same job on 4 vCPU GitHub runners. The timing only counts where both found the same things, because comparing speed with different results is comparing nothing. 67 were left." },
        { kind: "chart", title: "Lint of kubernetes, empty caches", bars: [{ label: "golangci-lint 2.15.0", value: 865.2, display: "865.2 s" }, { label: "vxc v0.4.0", value: 45.3, display: "45.3 s", hot: true }], caption: "Same repository, same config, same 4 vCPU runner. Shorter is better." },
        { kind: "table", head: ["Scenario", "Median", "Range or time"], rows: [
          ["Empty caches", "6.80x faster", "1.32x to 41.46x"],
          ["After editing one file", "2.57x faster", "lowest 1.27x"],
          ["kubernetes, empty caches", "19.0x faster", "865.2 s to 45.3 s"],
          ["kubernetes, after an edit", "3.66x faster", "40.9 s to 10.7 s"],
        ] },
        { kind: "p", text: "It won on 52 of the 67 by more than the noise of the machine itself, and lost on none. The other 15 ran on a Go version with no noise band measured, so they don't get a verdict." },
        { kind: "p", text: "On findings, 90 repositories were identical and 10 had a known difference explained by their config." },
      ],
    },
    {
      id: "jump",
      title: "Why it jumped from 0.1 to 0.4",
      blocks: [
        { kind: "p", text: "Old tags. The repository had an earlier history with v0.2.0 and v0.3.0, and `go install @latest` kept picking those. The Go proxy doesn't forget a tag, so deleting it doesn't help. The way out was to retract both and move past them." },
        { kind: "p", text: "Lesson learned the boring way: in Go, a tag is forever. Think before you push one." },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.4.0: mismo resultado, menos espera",
  summary: "vxc ahora lee tu .golangci.yml tal como está. En los 67 repositorios donde las dos herramientas encontraron lo mismo, la mediana fue 6,80x más rápida con cachés vacíos.",
  sections: [
    {
      id: "what",
      title: "Un binario, tres comandos",
      blocks: [
        { kind: "p", text: "Aquí vxc pasó a ser una herramienta que se puede poner en un proyecto de verdad: `vxc lint`, `vxc fmt` y `vxc migrate`. También es el primer release con un archivo listo para que lo descargue la GitHub Action." },
        { kind: "code", lang: "sh", code: install },
        { kind: "p", text: "Lo que más me importa: no necesitas reescribir tu config. `vxc lint` lee el `.golangci.yml` que ya tienes y reporta lo que reporta golangci-lint 2.15.0. Si la config activa un linter que vxc no tiene, llama a golangci-lint solo para ese y junta los hallazgos." },
      ],
    },
    {
      id: "how",
      title: "A dónde se iba el tiempo",
      blocks: [
        { kind: "p", text: "Un montón de reglas no necesitan saber de tipos. Necesitan el archivo parseado y nada más. Así que vxlint corre esas reglas apenas cada archivo sale del parser, sin cargar paquetes. Lo que necesita tipos corre un paquete a la vez, con caché por paquete." },
        { kind: "p", text: "El formatter sigue la misma idea. gofmt, gofumpt, goimports, gci y golines pasaron a ser una sola pasada por archivo, y la salida es igual byte a byte a correr cada uno en el orden de golangci-lint." },
      ],
    },
    {
      id: "numbers",
      title: "Los números, con la condición al lado",
      blocks: [
        { kind: "p", text: "Lo corrimos en 100 repositorios Go públicos, cada uno con su config, las dos herramientas en el mismo job en un runner de 4 vCPU de GitHub. El tiempo solo cuenta donde las dos encontraron lo mismo, porque comparar velocidad con resultados distintos es comparar nada. Quedaron 67." },
        { kind: "chart", title: "Lint de kubernetes, cachés vacíos", bars: [{ label: "golangci-lint 2.15.0", value: 865.2, display: "865,2 s" }, { label: "vxc v0.4.0", value: 45.3, display: "45,3 s", hot: true }], caption: "Mismo repositorio, misma config, mismo runner de 4 vCPU. Más corto es mejor." },
        { kind: "table", head: ["Escenario", "Mediana", "Rango o tiempo"], rows: [
          ["Caché vacío", "6,80x más rápido", "de 1,32x a 41,46x"],
          ["Después de editar un archivo", "2,57x más rápido", "mínimo 1,27x"],
          ["kubernetes, caché vacío", "19,0x más rápido", "de 865,2 s a 45,3 s"],
          ["kubernetes, después de editar", "3,66x más rápido", "de 40,9 s a 10,7 s"],
        ] },
        { kind: "p", text: "Ganó en 52 de los 67 por más que el ruido de la propia máquina, y no perdió en ninguno. Los otros 15 corrieron en una versión de Go sin rango de ruido medido, así que quedan sin veredicto." },
        { kind: "p", text: "En los hallazgos, 90 repositorios dieron idénticos y 10 tenían una diferencia conocida, explicada por su config." },
      ],
    },
    {
      id: "jump",
      title: "Por qué saltó del 0.1 al 0.4",
      blocks: [
        { kind: "p", text: "Tags viejos. El repositorio tuvo una historia anterior con v0.2.0 y v0.3.0, y `go install @latest` seguía tomando esas. El proxy de Go no olvida tags, así que borrarlos no sirve. La salida fue marcar las dos como retiradas y pasar por encima." },
        { kind: "p", text: "Lo aprendí por las malas: en Go, un tag es para siempre. Piénsalo antes de hacer push de uno." },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "vxc v0.4.0: mesmo resultado, menos espera",
  summary: "O vxc agora lê o teu .golangci.yml como ele está. Nos 67 repositórios em que as duas ferramentas encontraram os mesmos problemas, a mediana foi 6,80x mais rápida com cache vazio.",
  sections: [
    {
      id: "what",
      title: "Um binário, três comandos",
      blocks: [
        { kind: "p", text: "Aqui o vxc virou ferramenta de verdade, daquelas que tu bota em um projeto e usa: `vxc lint`, `vxc fmt` e `vxc migrate`. Também é a primeira release com binários prontos para a GitHub Action baixar." },
        { kind: "code", lang: "sh", code: install },
        { kind: "p", text: "A parte que mais me importa é que tu não precisa reescrever a tua configuração, o `vxc lint` lê o `.golangci.yml` que tu já tem e reporta o que o golangci-lint 2.15.0 reporta. Se a configuração ativa um linter que o vxc não tem, ele chama o golangci-lint apenas para esse linter e reúne os resultados." },
      ],
    },
    {
      id: "how",
      title: "Para onde o tempo ia",
      blocks: [
        { kind: "p", text: "Bah, um monte de regra nem precisa saber de tipo, só do arquivo já lido e deu. Daí o vxlint roda essas regras assim que cada arquivo sai do parser, sem carregar pacote. O que precisa de tipos roda um pacote por vez, com cache por pacote." },
        { kind: "p", text: "O formatter segue a mesma ideia. gofmt, gofumpt, goimports, gci e golines viraram uma única passada em cada arquivo, e a saída é igual, byte a byte, à de rodar cada um na ordem do golangci-lint." },
      ],
    },
    {
      id: "numbers",
      title: "Os números, com as condições",
      blocks: [
        { kind: "p", text: "A gente rodou as duas ferramentas em 100 repositórios Go públicos, cada um com a própria configuração, no mesmo job, em runners de 4 vCPUs do GitHub. O tempo só conta onde as duas encontraram os mesmos problemas, porque comparar velocidade com resultado diferente é comparar nada. Sobraram 67." },
        { kind: "chart", title: "Lint do kubernetes, cache vazio", bars: [{ label: "golangci-lint 2.15.0", value: 865.2, display: "865,2 s" }, { label: "vxc v0.4.0", value: 45.3, display: "45,3 s", hot: true }], caption: "Mesmo repositório, mesma configuração, mesmo runner de 4 vCPUs. Quanto menor, melhor." },
        { kind: "table", head: ["Cenário", "Mediana", "Faixa ou tempo"], rows: [
          ["Cache vazio", "6,80x mais rápido", "de 1,32x a 41,46x"],
          ["Depois de editar um arquivo", "2,57x mais rápido", "menor 1,27x"],
          ["kubernetes, cache vazio", "19,0x mais rápido", "de 865,2 s para 45,3 s"],
          ["kubernetes, depois de editar", "3,66x mais rápido", "de 40,9 s para 10,7 s"],
        ] },
        { kind: "p", text: "O vxc ganhou em 52 dos 67 por uma diferença maior que o ruído da própria máquina e não perdeu em nenhum, os outros 15 rodaram em uma versão do Go sem faixa de ruído medida e, por isso, ficam sem veredito." },
        { kind: "p", text: "Quanto aos resultados, 90 repositórios foram idênticos e 10 tinham uma diferença conhecida, explicada pela configuração deles." },
      ],
    },
    {
      id: "jump",
      title: "Por que pular da 0.1 para a 0.4",
      blocks: [
        { kind: "p", text: "Por causa de tag antiga. O repositório teve uma história anterior com v0.2.0 e v0.3.0, e o `go install @latest` continuava instalando essas versões. O proxy do Go não esquece uma tag, então apagar não adianta. A saída foi marcar as duas como retiradas e publicar um número maior." },
        { kind: "p", text: "Aprendi do jeito chato, em Go tag é para sempre. Pensa bem antes de publicar uma." },
      ],
    },
  ],
};

export default post;
