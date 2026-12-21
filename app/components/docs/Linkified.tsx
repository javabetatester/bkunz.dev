import type { ReactNode } from "react";

const TOKEN = /`([^`]+)`|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)<>"'`]+[^\s)<>"'`.,;:!?])|(?<![\w./-])(versatile\.sh)(?![\w/-])/g;

/** Text with inline code, markdown links, bare URLs and mentions of versatile.sh rendered. */
export function Linkified({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const [raw, code, label, href, url] = m;
    parts.push(text.slice(last, m.index));
    parts.push(
      code ? (
        <code key={m.index} className="font-mono text-[0.9em] text-fg">{code}</code>
      ) : (
        <a key={m.index} href={href ?? url ?? "https://versatile.sh"} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-accent">
          {label ?? raw}
        </a>
      ),
    );
    last = m.index + raw.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
