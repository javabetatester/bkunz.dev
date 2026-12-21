export type Token = { type: "plain" | "comment" | "string" | "keyword" | "number" | "name" | "flag" | "good" | "bad"; text: string };

const KEYWORDS =
  "await|async|break|case|class|const|continue|default|def|do|elif|else|enum|export|extends|for|from|func|function|go|if|import|in|interface|let|new|not|package|range|return|select|struct|switch|try|type|var|while|with|SELECT|FROM|WHERE|INSERT|INTO|UPDATE|SET|AND|OR|ORDER|BY|LIMIT|FOR|SKIP|LOCKED|CREATE|TABLE|INDEX|ON|VALUES|true|false|null|nil|None|True|False";

const STRING = `"(?:[^"\\\\\\n]|\\\\.)*"|'(?:[^'\\\\\\n]|\\\\.)*'`;
const NUMBER = "\\b\\d+(?:\\.\\d+)?\\b";
type Rule = [Token["type"], string];

const SHELL: Rule[] = [
  ["comment", "(?:^|(?<=\\s))#[^\\n]*"],
  ["string", STRING],
  ["flag", "(?<=\\s)--?[A-Za-z][\\w-]*"],
  ["name", "(?:^|(?<=\\n)|(?<=[|;&] ))[ \\t]*(?:\\$ )?[A-Za-z_][\\w./-]*(?=\\s|$)"],
];
const YAML: Rule[] = [
  ["comment", "(?:^|(?<=\\s))#[^\\n]*"],
  ["name", "(?:^|(?<=\\n))[ \\t-]*[\\w.-]+(?=:(?:\\s|$))"],
  ["string", STRING],
  ["number", NUMBER],
];
const CODE: Rule[] = [
  ["comment", "/\\*[\\s\\S]*?\\*/|(?<!:)//[^\\n]*"],
  ["string", `${STRING}|\`[^\`]*\``],
  ["keyword", `\\b(?:${KEYWORDS})\\b`],
  ["number", NUMBER],
  ["name", "\\b[A-Za-z_$][\\w$]*(?=\\()"],
];
const RULES: Record<string, Rule[]> = {
  sh: SHELL,
  bash: SHELL,
  yaml: YAML,
  toml: [["comment", "#[^\\n]*"], ["name", "(?:^|(?<=\\n))[ \\t]*(?:\\[[^\\]\\n]*\\]|[\\w.\"/:-]+(?=\\s*=))"], ["string", STRING], ["number", NUMBER]],
  python: [["comment", "#[^\\n]*"], ...CODE.slice(1)],
  sql: [["comment", "--[^\\n]*"], ...CODE.slice(1)],
  css: [["comment", "/\\*[\\s\\S]*?\\*/"], ["string", STRING], ["name", "[\\w-]+(?=\\s*:)"], ["number", "\\b\\d+(?:\\.\\d+)?[a-z%]*"]],
  text: [["name", "(?:^|(?<=\\n))\\$ [^\\n]*"], ["good", "\\b(?:SAME|PASS|ok)\\b"], ["bad", "\\b(?:DIFF|FAIL|error)\\b"]],
};

/** Splits code into coloured tokens; joining the texts gives back the input. */
export function highlight(code: string, lang: string): Token[] {
  const rules = RULES[lang] ?? CODE;
  const pattern = new RegExp(rules.map(([, source]) => `(${source})`).join("|"), "g");
  const tokens: Token[] = [];
  let end = 0;
  for (const match of code.matchAll(pattern)) {
    if (!match[0]) continue;
    if (match.index > end) tokens.push({ type: "plain", text: code.slice(end, match.index) });
    const rule = match.slice(1).findIndex((group) => group !== undefined);
    tokens.push({ type: rules[rule]?.[0] ?? "plain", text: match[0] });
    end = match.index + match[0].length;
  }
  if (end < code.length) tokens.push({ type: "plain", text: code.slice(end) });
  return tokens;
}
