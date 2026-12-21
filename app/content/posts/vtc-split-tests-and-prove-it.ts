import type { Post } from "./types";

const base = { slug: "vtc-split-tests-and-prove-it", category: "releases", date: "2026-12-21", published: "2026-12-21", tags: ["vtc", "Go", "tests", "CI", "Playwright"] } as const;

const commands = "vtc init --from mise:check\nvtc run --serial --label reference\nvtc run\nvtc compare";
const output = "SAME  go-build\nSAME  go-vet\nSAME  go-test-race-count-1";

const post: Post = {
  ...base,
  tags: [...base.tags],
  title: "vtc: split the tests, then prove none got lost",
  summary: "A test coordinator that cuts the suite into balanced shards, runs what the change reaches and compares the fast run with the serial one, test by test.",
  sections: [
    {
      id: "problem",
      title: "The problem nobody notices",
      blocks: [
        { kind: "p", text: "Your suite is slow, so you split it across four machines by hand. On that day it's balanced. Two months later one shard takes three times longer than the others, and you're paying for four machines to wait for one." },
        { kind: "p", text: "There's a worse version. Someone adds a package and forgets to put it in a shard. Everything goes green, because a test that doesn't run doesn't fail." },
        { kind: "p", text: "vtc takes care of both." },
      ],
    },
    {
      id: "how",
      title: "How it works",
      blocks: [
        { kind: "steps", items: [
          { title: "Cut", text: "It uses the recorded times of earlier runs to build shards that end together, for go test and for Playwright. Jest and Vitest have their own commands." },
          { title: "Check", text: "At the end it lists the packages and tests again. If one ran in no shard, or in two, the step fails." },
          { title: "Compare", text: "`vtc compare` puts the parallel run beside the serial one: same tree, same command, same tests, same results. SAME or DIFF." },
        ] },
        { kind: "code", lang: "sh", code: commands },
        { kind: "code", lang: "text", code: output, caption: "What you want to see at the end." },
      ],
    },
    {
      id: "trust",
      title: "Running less without lying",
      blocks: [
        { kind: "p", text: "Running only what the change touches is where the big gain is, and also where it's easiest to fool yourself. So the selection doesn't start out trusted. It runs in the shadow of the full run, over and over, and only earns the right to cut something after agreeing enough times in a row." },
        { kind: "p", text: "When it can't prove it's safe, it runs everything and tells you why." },
      ],
    },
    {
      id: "numbers",
      title: "Where it wins and where it doesn't",
      blocks: [
        { kind: "table", head: ["Scenario", "vtc run --affected", "go test ./..."], rows: [
          ["One commit changed, empty build cache", "27.9 s", "65.1 s"],
          ["One commit changed, build cache restored", "3.74 s", "3.66 s"],
        ] },
        { kind: "p", text: "That's a generated corpus of 200 packages, 5 repetitions, on a 4 CPU GitHub runner. With a cold cache it takes less than half the time. With a warm cache it doesn't win, and it used a bit more memory: 392 MB against 364 MB." },
        { kind: "p", text: "I'd rather put the row where it loses in the same table. If I hid it, you'd find out in your own CI." },
      ],
    },
    {
      id: "status",
      title: "Where it stands",
      blocks: [
        { kind: "p", text: "It's new. No large project has run it in parallel yet, and there's no release with binaries. It's open, MIT, and if you have a slow suite and want to try to break it, that's exactly what I need." },
        { kind: "p", text: "[github.com/versatile-sh/vtc](https://github.com/versatile-sh/vtc)" },
      ],
    },
  ],
};

export const es: Post = {
  ...base,
  tags: [...base.tags],
  title: "vtc: divide los tests y después prueba que ninguno desapareció",
  summary: "Un coordinador de tests que corta la suite en shards equilibrados, corre lo que el cambio alcanza y compara la ejecución rápida con la serial, test por test.",
  sections: [
    {
      id: "problem",
      title: "El problema que nadie nota",
      blocks: [
        { kind: "p", text: "Tu suite está lenta, así que la divides en cuatro máquinas a mano. Ese día queda equilibrada. Dos meses después un shard tarda tres veces más que los otros, y estás pagando cuatro máquinas para esperar una." },
        { kind: "p", text: "Hay una versión peor. Alguien crea un paquete y olvida ponerlo en un shard. Todo queda verde, porque un test que no corre no falla." },
        { kind: "p", text: "vtc se ocupa de los dos." },
      ],
    },
    {
      id: "how",
      title: "Cómo funciona",
      blocks: [
        { kind: "steps", items: [
          { title: "Corta", text: "Usa el tiempo registrado de las ejecuciones anteriores para armar shards que terminan juntos, para go test y para Playwright. Jest y Vitest tienen su propio comando." },
          { title: "Verifica", text: "Al final vuelve a listar los paquetes y los tests. Si alguno no corrió en ningún shard, o corrió en dos, el step falla." },
          { title: "Compara", text: "`vtc compare` pone la ejecución paralela al lado de la serial: mismo árbol, mismo comando, mismos tests, mismos resultados. SAME o DIFF." },
        ] },
        { kind: "code", lang: "sh", code: commands },
        { kind: "code", lang: "text", code: output, caption: "Lo que quieres ver al final." },
      ],
    },
    {
      id: "trust",
      title: "Correr menos sin mentir",
      blocks: [
        { kind: "p", text: "Correr solo lo que el cambio toca es donde está la ganancia grande, y también donde es más fácil engañarse. Por eso la selección no empieza siendo confiable. Corre a la sombra de la ejecución completa, varias veces, y solo gana el derecho de cortar algo después de coincidir lo suficiente en secuencia." },
        { kind: "p", text: "Cuando no logra probar que es seguro, corre todo y te dice el motivo." },
      ],
    },
    {
      id: "numbers",
      title: "Dónde gana y dónde no",
      blocks: [
        { kind: "table", head: ["Escenario", "vtc run --affected", "go test ./..."], rows: [
          ["Un commit cambiado, caché de build vacío", "27,9 s", "65,1 s"],
          ["Un commit cambiado, caché de build restaurado", "3,74 s", "3,66 s"],
        ] },
        { kind: "p", text: "Esto es un corpus generado de 200 paquetes, 5 repeticiones, en un runner de 4 CPUs de GitHub. Con caché frío tarda menos de la mitad. Con caché caliente no gana, y además usó un poco más de memoria: 392 MB contra 364 MB." },
        { kind: "p", text: "Prefiero poner la fila en la que pierde en la misma tabla. Si la escondiera, lo descubrirías en tu CI." },
      ],
    },
    {
      id: "status",
      title: "En qué punto está",
      blocks: [
        { kind: "p", text: "Es nuevo. Ningún proyecto grande lo ha corrido en paralelo todavía, y no hay release con binario. Está abierto, es MIT, y si tienes una suite lenta y quieres intentar romperlo, es exactamente lo que necesito." },
        { kind: "p", text: "[github.com/versatile-sh/vtc](https://github.com/versatile-sh/vtc)" },
      ],
    },
  ],
};

export const ptBr: Post = {
  ...base,
  tags: [...base.tags],
  title: "vtc: divide os testes e depois prova que nenhum sumiu",
  summary: "Um coordenador de testes que corta a suíte em shards equilibrados, roda o que a mudança alcança e compara a execução rápida com a serial, teste por teste.",
  sections: [
    {
      id: "problem",
      title: "O problema que ninguém percebe",
      blocks: [
        { kind: "p", text: "A sua suíte está lenta, e você a divide manualmente em quatro máquinas. No dia, fica equilibrado. Dois meses depois, um shard demora três vezes mais que os outros, e você paga quatro máquinas para esperar por uma." },
        { kind: "p", text: "Existe uma versão pior. Alguém cria um pacote e esquece de incluí-lo em um shard. Tudo continua verde, porque um teste que não roda não falha." },
        { kind: "p", text: "O vtc resolve os dois casos." },
      ],
    },
    {
      id: "how",
      title: "Como funciona",
      blocks: [
        { kind: "steps", items: [
          { title: "Corta", text: "Usa o tempo registrado das execuções anteriores para montar shards que terminam juntos, tanto para o go test quanto para o Playwright. Jest e Vitest têm um comando próprio." },
          { title: "Confere", text: "No fim ele lista os pacotes e os testes de novo. Se algum não rodou em nenhum shard, ou rodou em dois, o step falha." },
          { title: "Compara", text: "O `vtc compare` coloca a execução paralela ao lado da serial: mesma árvore, mesmo comando, mesmos testes, mesmos resultados. SAME ou DIFF." },
        ] },
        { kind: "code", lang: "sh", code: commands },
        { kind: "code", lang: "text", code: output, caption: "O que você quer ver no final." },
      ],
    },
    {
      id: "trust",
      title: "Rodar menos sem mentir",
      blocks: [
        { kind: "p", text: "Rodar só o que a mudança alcança é onde está o maior ganho, e também onde é mais fácil se enganar. Por isso a seleção não começa confiável. Ela roda à sombra da execução completa, várias vezes, e só ganha o direito de cortar algo depois de acertar o suficiente em sequência." },
        { kind: "p", text: "Quando não consegue provar que é seguro, ele roda tudo e informa o motivo." },
      ],
    },
    {
      id: "numbers",
      title: "Onde ganha e onde não ganha",
      blocks: [
        { kind: "table", head: ["Cenário", "vtc run --affected", "go test ./..."], rows: [
          ["Um commit alterado, cache de build vazio", "27,9 s", "65,1 s"],
          ["Um commit alterado, cache de build restaurado", "3,74 s", "3,66 s"],
        ] },
        { kind: "p", text: "Os dados são de um corpus gerado de 200 pacotes, 5 repetições, em um runner de 4 CPUs do GitHub. Com cache frio, o vtc leva menos da metade do tempo. Com cache quente, não ganha e ainda usa um pouco mais de memória: 392 MB contra 364 MB." },
        { kind: "p", text: "Prefiro mostrar na mesma tabela a linha em que ele perde. Se eu a escondesse, você descobriria no seu CI." },
      ],
    },
    {
      id: "status",
      title: "Situação atual",
      blocks: [
        { kind: "p", text: "O projeto é novo. Nenhum projeto grande o rodou em paralelo ainda, e não há release com binário. O código é aberto, com licença MIT. Se você tem uma suíte lenta e quer tentar quebrá-lo, é exatamente disso que eu preciso." },
        { kind: "p", text: "[github.com/versatile-sh/vtc](https://github.com/versatile-sh/vtc)" },
      ],
    },
  ],
};

export default post;
