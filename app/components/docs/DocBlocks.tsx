import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Block } from "~/content/docs/types";
import { Linkified } from "~/components/docs/Linkified";
import { SectionScene } from "~/components/iso/sections";
import { highlight } from "~/lib/highlight";
import "./DocBlocks.css";

type Flow = Extract<Block, { kind: "flow" }>;

export function CodeBlock({ code, lang, caption }: Omit<Extract<Block, { kind: "code" }>, "kind">) {
  const [copied, setCopied] = useState(false);
  const source = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      if (source.current) window.getSelection()?.selectAllChildren(source.current);
    }
  }

  const Icon = copied ? IconCheck : IconCopy;
  return (
    <figure className="doc-code">
      <figcaption>
        <span>{caption}</span>
        <span>{lang}</span>
        <button type="button" title="copy" onClick={copy}><Icon size={16} aria-hidden="true" /></button>
      </figcaption>
      <pre tabIndex={0} className="thin-scroll"><code ref={source}>{highlight(code, lang).map((token, i) => (
        <span key={i} className={`tok-${token.type}`}>{token.text}</span>
      ))}</code></pre>
    </figure>
  );
}

export function Chart({ title, bars, caption }: Extract<Block, { kind: "chart" }>) {
  const figure = useRef<HTMLElement>(null);
  const max = Math.max(...bars.map(bar => bar.value), 0) || 1;

  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        figure.current?.setAttribute("data-visible", "");
        observer.disconnect();
      }
    });
    observer.observe(figure.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={figure} className="doc-chart">
      <strong className="font-medium">{title}</strong>
      <ul>
        {bars.map(bar => (
          <li key={bar.label}>
            <span>{bar.label}</span>
            <span className="bar-track" aria-hidden="true">
              <span data-hot={bar.hot && bar.value > 0 || undefined} style={{ width: `${100 * bar.value / max}%` }} />
            </span>
            <span className="font-mono">{bar.display}</span>
          </li>
        ))}
      </ul>
      <figcaption className="text-meta text-muted">{caption}</figcaption>
    </figure>
  );
}

function FlowGraph({ nodes, edges, caption }: Flow) {
  const cols = 1 + Math.max(...nodes.map(node => node.col));
  const rows = 1 + Math.max(...nodes.map(node => node.row));
  const byId = new Map(nodes.map(node => [node.id, node]));

  function connections(vertical: boolean) {
    return (
      <svg aria-hidden="true" className={vertical ? "flow-down" : "flow-across"}
        viewBox={vertical ? `0 0 ${rows * 100} ${cols * 100}` : `0 0 ${cols * 100} ${rows * 100}`}
        preserveAspectRatio="none">
        {edges.map(([from, to]) => {
          const start = byId.get(from)!;
          const end = byId.get(to)!;
          const a = start.col * 100 + (vertical ? 80 : 90);
          const b = end.col * 100 + (vertical ? 20 : 10);
          const y = start.row * 100 + 50;
          const z = end.row * 100 + 50;
          const mid = (a + b) / 2;
          return <path key={from + "-" + to} vectorEffect="non-scaling-stroke" d={vertical
            ? `M${y} ${a} C${y} ${mid} ${z} ${mid} ${z} ${b}`
            : `M${a} ${y} C${mid} ${y} ${mid} ${z} ${b} ${z}`} />;
        })}
      </svg>
    );
  }

  return (
    <figure className="grid gap-3">
      <div role="img" aria-label={caption} className="doc-flow" data-stack={cols > 3 || undefined}
        style={{ "--cols": cols, "--rows": rows } as CSSProperties}>
        {connections(false)}
        {cols > 3 && connections(true)}
        {nodes.map(node => (
          <span key={node.id} data-hot={node.hot || undefined} data-incoming={edges.some(([, to]) => to === node.id) || undefined}
            style={{ "--col": node.col + 1, "--row": node.row + 1 } as CSSProperties}>
            {node.label}
          </span>
        ))}
      </div>
      <figcaption className="text-meta text-muted">{caption}</figcaption>
    </figure>
  );
}

export function DocBlock({ block, repo }: { block: Block; repo?: string }) {
  switch (block.kind) {
    case "p":
      return <p className="max-w-[72ch] text-body text-fg"><Linkified text={block.text} /></p>;
    case "code":
      return <CodeBlock {...block} />;
    case "chart":
      return <Chart {...block} />;
    case "flow":
      return <FlowGraph {...block} />;
    case "image":
      return (
        <figure className="grid gap-3">
          <img className="w-full rounded-xl border border-line" src={block.src} alt={block.alt}
            loading="lazy" width={block.width} height={block.height} />
          <figcaption className="text-meta text-muted">{block.caption}</figcaption>
        </figure>
      );
    case "list":
      return (
        <ul className="flex max-w-[72ch] flex-col gap-2">
          {block.items.map((item) => (
            <li key={item} className="relative pl-5 text-body text-fg before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-muted">
              <Linkified text={item} />
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="flex flex-col border-l border-line">
          {block.items.map((step, i) => (
            <li key={step.title} className="relative flex flex-col gap-1 py-3 pl-6">
              <span className="absolute -left-[0.5rem] top-[0.95rem] grid size-4 place-items-center font-mono bg-canvas text-[0.6rem] text-muted tabular-nums">
                {i + 1}
              </span>
              <span className="text-body text-fg">{step.title}</span>
              <span className="max-w-[72ch] text-body text-muted"><Linkified text={step.text} /></span>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div className="thin-scroll overflow-x-auto ">
          <table className="w-full border-collapse text-left text-meta">
            <thead className="bg-sunken text-muted">
              <tr>
                {block.head.map((h) => (
                  <th key={h} className="border-b border-line px-4 py-2.5 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-b border-line last:border-0">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-4 py-2.5 align-top ${c === 0 ? "text-fg" : "text-muted"}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout":
      return (
        <p className={`max-w-[72ch] border-l px-4 py-3 text-body ${block.tone === "warn" ? "border-amber/40 text-amber" : "border-line-strong text-fg"}`}>
          <Linkified text={block.text} />
        </p>
      );
    case "scene":
      return (
        <figure className="flex flex-col gap-2">
          <div className="project-visual flex h-[clamp(14rem,34svh,22rem)] items-center justify-center ">
            <div className="relative z-10 h-full w-full max-w-3xl p-2">
              <SectionScene id={block.id} />
            </div>
          </div>
          <figcaption className="text-meta text-muted">{block.caption}</figcaption>
        </figure>
      );
    case "files":
      return (
        <ul className="flex flex-col border-t border-line">
          {block.items.map((file) => (
            <li key={file.path} className="grid gap-1 border-b border-line py-2.5 md:grid-cols-[minmax(0,22rem)_1fr] md:gap-6">
              {repo ? (
                <a href={`${repo}/blob/HEAD/${file.path}`} target="_blank" rel="noopener noreferrer" className="truncate text-meta text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                  {file.path}
                </a>
              ) : (
                <code className="truncate text-meta text-fg">{file.path}</code>
              )}
              <span className="text-meta text-muted">{file.note}</span>
            </li>
          ))}
        </ul>
      );
  }
}
