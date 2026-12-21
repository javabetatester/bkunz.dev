export type Block =
  | { kind: "p"; text: string }
  | { kind: "code"; lang: string; code: string; caption?: string }
  | { kind: "list"; items: string[] }
  | { kind: "steps"; items: { title: string; text: string }[] }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "callout"; tone: "note" | "warn"; text: string }
  | { kind: "files"; items: { path: string; note: string }[] }
  | { kind: "scene"; id: string; caption: string }
  | { kind: "image"; src: string; width: number; height: number; alt: string; caption: string }
  | { kind: "chart"; title: string; bars: { label: string; value: number; display: string; hot?: boolean }[]; caption: string }
  | { kind: "flow"; nodes: { id: string; label: string; col: number; row: number; hot?: boolean }[]; edges: [string, string][]; caption: string };

export type DocSection = { id: string; title: string; group: "start" | "how" | "deep" | "decisions" | "reference"; blocks: Block[] };

export type ProjectDoc = {
  tagline: string;
  status: string;
  facts: { label: string; value: string }[];
  sections: DocSection[];
};
