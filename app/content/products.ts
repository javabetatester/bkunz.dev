import type { Lang } from "./copy";

/** `post` is the slug of the post that introduces the product. */
export type Product = {
  slug: "vxc" | "vtc" | "shinsoku" | "mitoshi";
  name: string;
  href: string;
  site?: string;
  post: string;
  lang: string;
  command: string;
  tagline: Record<Lang, string>;
  body: Record<Lang, string>;
  fact: { value: Record<Lang, string>; label: Record<Lang, string> };
  status: Record<Lang, string>;
};

export const PRODUCTS: Product[] = [
  {
    slug: "vxc",
    name: "vxc",
    href: "https://github.com/versatile-sh/vxc",
    site: "https://vxc.versatile.sh",
    post: "vxc-v0-5-0",
    lang: "Go",
    command: "vxc lint",
    tagline: { "pt-br": "Lint e formatação para Go", en: "Lint and format for Go", es: "Lint y format para Go" },
    body: {
      "pt-br": "Lê o teu .golangci.yml como ele está, encontra o mesmo que o golangci-lint e termina antes.",
      en: "Reads your .golangci.yml as it is, finds what golangci-lint finds, and finishes first.",
      es: "Lee tu .golangci.yml tal como está, encuentra lo mismo que golangci-lint y termina antes.",
    },
    fact: {
      value: { "pt-br": "6,80x", en: "6.80x", es: "6,80x" },
      label: {
        "pt-br": "mediana sobre o golangci-lint 2.15.0 com cache vazio, 67 repositórios públicos, vxc v0.4.0",
        en: "median over golangci-lint 2.15.0 with empty caches, 67 public repositories, vxc v0.4.0",
        es: "mediana sobre golangci-lint 2.15.0 con caché vacío, 67 repositorios públicos, vxc v0.4.0",
      },
    },
    status: { "pt-br": "v0.5.1", en: "v0.5.1", es: "v0.5.1" },
  },
  {
    slug: "vtc",
    name: "vtc",
    href: "https://github.com/versatile-sh/vtc",
    post: "vtc-split-tests-and-prove-it",
    lang: "Go",
    command: "vtc run --affected",
    tagline: { "pt-br": "Coordenador de testes", en: "Test coordinator", es: "Coordinador de tests" },
    body: {
      "pt-br": "Divide a suíte em shards que terminam juntos e confere se nenhum teste se perdeu no caminho.",
      en: "Cuts the suite into shards that finish together and checks that no test got lost on the way.",
      es: "Corta la suite en shards que terminan juntos y comprueba que ningún test se perdió en el camino.",
    },
    fact: {
      value: { "pt-br": "27,9 s", en: "27.9 s", es: "27,9 s" },
      label: {
        "pt-br": "contra 65,1 s do go test, com um commit alterado e cache vazio, em um corpus gerado de 200 pacotes",
        en: "against 65.1 s for go test, with one commit changed and an empty cache, on a generated corpus of 200 packages",
        es: "contra 65,1 s de go test, con un commit cambiado y caché vacío, en un corpus generado de 200 paquetes",
      },
    },
    status: { "pt-br": "Novo", en: "New", es: "Nuevo" },
  },
  {
    slug: "shinsoku",
    name: "shinsoku",
    href: "https://github.com/versatile-sh/shinsoku",
    post: "shinsoku-a-cache-that-earns-trust",
    lang: "Go",
    command: "shinsoku run",
    tagline: { "pt-br": "Executor de tarefas", en: "Task runner", es: "Task runner" },
    body: {
      "pt-br": "Roda as tarefas do repositório em paralelo e só usa o cache depois que ele coincide com a execução real.",
      en: "Runs the repository's tasks in parallel and uses the cache only after it has agreed with a real run.",
      es: "Corre las tareas del repositorio en paralelo y usa el caché solo después de que coincidió con una ejecución real.",
    },
    fact: {
      value: { "pt-br": "神速", en: "神速", es: "神速" },
      label: {
        "pt-br": "shinsoku, “velocidade divina” em japonês",
        en: "shinsoku, Japanese for “godlike speed”",
        es: "shinsoku, “velocidad divina” en japonés",
      },
    },
    status: { "pt-br": "Novo", en: "New", es: "Nuevo" },
  },
  {
    slug: "mitoshi",
    name: "mitoshi",
    href: "https://github.com/versatile-sh/mitoshi",
    site: "https://mitoshi.versatile.sh",
    post: "mitoshi-see-the-run-before-it-ends",
    lang: "Go · TypeScript",
    command: "mitoshi serve --open",
    tagline: { "pt-br": "Raio-x do GitHub Actions", en: "X-ray for GitHub Actions", es: "Radiografía de GitHub Actions" },
    body: {
      "pt-br": "Mostra cada run ao vivo: qual step consome tempo, CPU e memória, e o que é possível corrigir.",
      en: "Shows every run live: which step is eating time, CPU and memory, and what you can fix.",
      es: "Muestra cada run en vivo: qué step se come el tiempo, la CPU y la memoria, y qué se puede arreglar.",
    },
    fact: {
      value: { "pt-br": "2,70x", en: "2.70x", es: "2,70x" },
      label: {
        "pt-br": "foi quanto o pior shard passou da média do grupo em um run público de 28 jobs",
        en: "is how far the worst shard ran past its group's mean in a public run of 28 jobs",
        es: "fue cuánto superó el peor shard la media de su grupo en un run público de 28 jobs",
      },
    },
    status: { "pt-br": "Novo", en: "New", es: "Nuevo" },
  },
];
