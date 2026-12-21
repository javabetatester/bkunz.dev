import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { IconBrandGithub } from "@tabler/icons-react";
import { NODES, type GraphNode, type NodeId } from "~/content/graph";
import stats from "~/content/repo-stats.json";
import { usePage } from "~/content/useCopy";
import { thousands } from "~/lib/format";
import { ProjectLogo } from "./ProjectLogo";
import { ProjectPanels } from "./ProjectPanel";
import "./ProjectGraph.css";

type Id = NodeId | "me";
const homes: Record<Id, [number, number, number, number]> = {
  me: [50, 42, 50, 34],
  versatile: [50, 64, 50, 51],
  vxc: [31, 76, 30, 64],
  vtc: [15, 89, 20, 81],
  shinsoku: [43, 89, 58, 84],
  mitoshi: [13, 28, 14, 27],
  "go-lint": [11, 58, 18, 46],
  "connector-engine": [64, 84, 77, 67],
  "live-platform": [88, 58, 84, 46],
  "agents-vault": [87, 28, 85, 27],
  "hydra-ensemble": [33, 11, 23, 7],
  "omarchy-omakase": [67, 11, 77, 7],
};

const edges = NODES.map(({ parent, id }) => ({ from: parent, to: id }));

function placement(id: Id) {
  const [x, y, phoneX, phoneY] = homes[id];
  return {
    "--x": x + "%", "--y": y + "%",
    "--phone-x": phoneX + "%", "--phone-y": phoneY + "%",
  } as CSSProperties;
}

const route = (x: number, y: number, endX: number, endY: number) => `M${x} ${y}L${endX} ${endY}`;

export function ProjectGraph() {
  const { lang, copy: { hero, graph } } = usePage();
  const stage = useRef<HTMLElement>(null);

  useLayoutEffect(() => connectGraph(stage.current!), [lang]);

  return <>
    <nav className="project-graph" aria-label={hero.graph} ref={stage}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[0, 2].map(offset => <g key={offset}>
          {edges.map(({ from, to }) => <g key={from + to}>
            <path vectorEffect="non-scaling-stroke" d={route(homes[from][offset]!, homes[from][offset + 1]!,
              homes[to][offset]!, homes[to][offset + 1]!)} />
          </g>)}
        </g>)}
      </svg>
      <span className="graph-pulse" hidden aria-hidden="true" />
      <a className="graph-node graph-owner" style={placement("me")} href="#about" draggable={false}>
        <img src="/avatar.webp" alt={hero.name} draggable={false} />
      </a>
      {NODES.map(node => <a key={node.id} className={`graph-node graph-${node.rank}`}
        style={placement(node.id)} href={node.repo} data-project={node.id} aria-label={`${node.name}, ${node.mini[lang]}`} draggable={false} aria-haspopup="dialog">
        <ProjectLogo node={node} />
        <span className="graph-label">
          <span className={node.logo?.wide ? "sr-only" : undefined}>{node.name}</span>
          <span className="graph-mini">{node.mini[lang]}</span>
        </span>
      </a>)}
      {NODES.map(node => <GraphTip key={node.id} node={node} />)}
    </nav>
    <p className="graph-hint">{graph.hint}</p>
    <ProjectPanels stage={stage} />
  </>;
}

const REPOS: Record<string, { commits: number; last: string } | undefined> = stats;
const slug = (node: GraphNode) => node.repo && new URL(node.repo).pathname.slice(1);

function activity(node: GraphNode) {
  const own = REPOS[slug(node) ?? ""];
  if (own || node.rank !== "hub") return own;
  const all = NODES.filter(other => other.rank !== "personal").flatMap(other => REPOS[slug(other) ?? ""] ?? []);
  if (!all.length) return undefined;
  return { commits: all.reduce((sum, repo) => sum + repo.commits, 0), last: all.map(repo => repo.last).sort().at(-1)! };
}

function GraphTip({ node }: { node: GraphNode }) {
  const { lang, copy: { graph } } = usePage();
  const repo = activity(node);
  return <div className="graph-tip" hidden aria-hidden="true">
    <div className="tip-head">
      <ProjectLogo node={node} />
      {!node.logo?.wide && <strong>{node.name}</strong>}
      <span><IconBrandGithub size={14} />{slug(node)}</span>
    </div>
    <p>{node.body[lang].split(/(?<=\.)\s/)[0]}</p>
    <dl>
      {repo && <div><dt>{graph.last}</dt><dd>{repo.last}</dd></div>}
      {repo && <div><dt>{graph.commits}</dt><dd>{thousands(repo.commits, lang)}</dd></div>}
      <div><dt>{graph.stack}</dt><dd>{node.stack}</dd></div>
    </dl>
  </div>;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function connectGraph(stage: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(width < 48rem)");
  const pulse = stage.querySelector<HTMLElement>(".graph-pulse")!;
  const svg = stage.querySelector("svg")!;
  const groups = [...svg.children].map(group => [...group.querySelectorAll("g")]);
  const tips = stage.querySelectorAll<HTMLElement>(".graph-tip");
  const nodes = [...stage.querySelectorAll<HTMLElement>(".graph-node")].map((element, i) => {
    const item = NODES[i - 1];
    const id: Id = item?.id ?? "me";
    return {
      id, element, home: homes[id], parent: item?.parent, tip: tips[i - 1],
      label: element.querySelector<HTMLElement>(".graph-label"),
      x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, radius: 0, halfWidth: 0, halfLabel: 0,
      delay: i ? (i - 1) * .04 : 0,
    };
  });
  const parent = nodes[0]!;
  const leaves = nodes.slice(1);
  type Node = typeof parent;
  const byId = new Map<Id, Node>(nodes.map(node => [node.id, node]));
  const connections = edges.map(({ from, to }, index) => ({
    a: byId.get(from)!, b: byId.get(to)!,
    variants: groups.map(group => {
      const edge = group[index]!;
      return { edge, path: edge.querySelector("path")! };
    }),
  }));
  let width = 0, height = 0, time = reduced.matches ? 2 : 0;
  let frame = 0, last = 0, visible = true;
  let hovered: Node | undefined, focused: Node | undefined;
  let drag: { node: Node; id: number; x: number; y: number; startX: number; startY: number } | undefined;
  let moved = false;
  let target: Node | undefined, sent = -1;

  function branch(node: Node | undefined) {
    const path: Node[] = [];
    for (let at = node; at; at = at.parent && byId.get(at.parent)) path.unshift(at);
    return path;
  }

  function positionTip() {
    const tip = hovered?.tip;
    if (!tip || tip.hidden || !hovered) return;
    const rect = hovered.element.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const gap = Math.max(hovered.halfWidth, hovered.halfLabel) + 12;
    const right = center + gap;
    const left = center - gap - tip.offsetWidth;
    const beside = right + tip.offsetWidth <= innerWidth - 8 || left >= 8;
    const x = !beside ? center - tip.offsetWidth / 2 : right + tip.offsetWidth <= innerWidth - 8 ? right : left;
    const above = rect.top - tip.offsetHeight - 12;
    const y = beside ? rect.top : above >= 8 ? above : rect.bottom + (hovered.label?.offsetHeight ?? 0) + 12;
    tip.style.left = clamp(x, 8, innerWidth - tip.offsetWidth - 8) + "px";
    tip.style.top = clamp(y, 8, innerHeight - tip.offsetHeight - 8) + "px";
  }

  function highlight() {
    const active = hovered ?? focused;
    const lit = new Set<Node>();
    const path = branch(active);
    if (active) lit.add(active);
    for (const { a, b, variants } of connections) {
      const selected = a === active || path.includes(b);
      if (selected) {
        lit.add(a);
        lit.add(b);
      }
      for (const { edge } of variants) edge.toggleAttribute("data-active", selected);
    }
    for (const node of nodes) {
      node.element.toggleAttribute("data-active", lit.has(node));
      if (node.tip) node.tip.hidden = node !== hovered || !!drag;
    }
    positionTip();
    stage.toggleAttribute("data-highlight", !!active);
    target = active === parent ? undefined : active;
    sent = time;
  }

  function measure() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    const offset = phone.matches ? 2 : 0;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    for (const node of nodes) {
      const x = node.home[offset] * width / 100;
      const y = node.home[offset + 1]! * height / 100;
      node.radius = node.element.offsetHeight / 2;
      node.halfWidth = node.element.offsetWidth / 2;
      node.halfLabel = (node.label?.offsetWidth ?? 0) / 2;
      if (!node.hx || reduced.matches) {
        node.x = time === 0 ? width / 2 : x;
        node.y = time === 0 ? height / 2 : y;
        node.vx = node.vy = 0;
      } else {
        node.x += x - node.hx;
        node.y += y - node.hy;
      }
      node.hx = x;
      node.hy = y;
    }
    if (width && height) draw();
  }

  function step(dt: number) {
    nodes.forEach((node, i) => {
      if (node === drag?.node) return;
      if (node === (hovered ?? focused) && Math.hypot(node.x - node.hx, node.y - node.hy) < 12) {
        node.vx = node.vy = 0;
        return;
      }
      if (time < node.delay) {
        node.x = parent.x;
        node.y = parent.y;
        return;
      }
      const phase = time * 2 * Math.PI;
      const dx = i ? 5 * Math.sin(phase / (7 + i * .7) + i) : 0;
      const dy = i ? 5 * Math.cos(phase / (13 - i * .6) + i * 2) : 0;
      node.vx += ((node.hx + dx - node.x) * 18 - node.vx * 5) * dt;
      node.vy += ((node.hy + dy - node.y) * 18 - node.vy * 5) * dt;
      for (let j = 0; j < i; j++) {
        const other = nodes[j]!;
        const x = node.x - other.x, y = node.y - other.y;
        const distance = Math.hypot(x, y);
        if (!distance) continue;
        const rest = Math.hypot(node.hx - other.hx, node.hy - other.hy);
        const spring = other.id === node.parent ? (rest - distance) * 10 : 0;
        const repel = time > .75 ? Math.max(0, 90 - distance) * 30 : 0;
        const impulse = (spring + repel) * dt / distance;
        node.vx += x * impulse;
        node.vy += y * impulse;
        if (other !== drag?.node && time > .75) {
          other.vx -= x * impulse;
          other.vy -= y * impulse;
        }
      }
    });
    for (const node of nodes) {
      if (node === (hovered ?? focused) && Math.hypot(node.x - node.hx, node.y - node.hy) < 12) node.vx = node.vy = 0;
      node.x += node.vx * dt;
      node.y += node.vy * dt;
    }
  }

  function draw() {
    for (const node of nodes) {
      const inset = Math.max(node.halfWidth + 2, node.halfLabel - 10);
      node.x = clamp(node.x, inset, width - inset);
      node.y = clamp(node.y, node.radius, height - node.radius);
      node.element.style.visibility = time < node.delay ? "hidden" : "";
      if (node.label) node.label.style.visibility = time < node.delay + .25 ? "hidden" : "";
      node.element.style.transform = `translate3d(${node.x - node.hx}px,${node.y - node.hy}px,0)`;
    }
    for (const { a, b, variants } of connections) {
      variants[phone.matches ? 1 : 0]!.path.setAttribute("d", route(a.x, a.y, b.x, b.y));
    }
    const path = branch(target);
    const progress = (time - sent) * 2;
    const stop = Math.floor(progress);
    const from = path[stop], to = path[stop + 1];
    pulse.hidden = reduced.matches || !from || !to;
    if (from && to) {
      const t = progress - stop;
      pulse.style.transform = `translate3d(${from.x + (to.x - from.x) * t}px,${from.y + (to.y - from.y) * t}px,0)`;
    }
  }

  function animate(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 0;
    last = now;
    time += dt;
    if (width && height) {
      step(dt);
      draw();
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (reduced.matches) {
      time = 2;
      measure();
    } else if (visible && !document.hidden) {
      frame = requestAnimationFrame(animate);
    }
  }

  const events = new AbortController();
  const options = { signal: events.signal };
  for (const node of nodes) {
    const el = node.element;
    el.addEventListener("pointerenter", event => {
      if (event.pointerType !== "touch") {
        hovered = node;
        highlight();
      }
    }, options);
    el.addEventListener("pointerleave", () => {
      if (hovered === node) {
        hovered = undefined;
        highlight();
      }
    }, options);
    el.addEventListener("focus", () => {
      if (el.matches(":focus-visible")) {
        hovered = undefined;
        focused = node;
        highlight();
      }
    }, options);
    el.addEventListener("blur", () => {
      focused = undefined;
      highlight();
    }, options);
    el.addEventListener("pointerdown", event => {
      if (event.button || drag) return;
      moved = false;
      el.setPointerCapture(event.pointerId);
      drag = { node, id: event.pointerId, x: node.x, y: node.y, startX: event.clientX, startY: event.clientY };
      node.vx = node.vy = 0;
      el.setAttribute("data-dragging", "");
      highlight();
    }, options);
    el.addEventListener("pointermove", event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.startX, dy = event.clientY - drag.startY;
      moved ||= Math.hypot(dx, dy) > 5;
      node.x = drag.x + dx;
      node.y = drag.y + dy;
      if (reduced.matches) draw();
    }, options);
    el.addEventListener("lostpointercapture", event => {
      if (drag?.id !== event.pointerId) return;
      drag = undefined;
      highlight();
      el.removeAttribute("data-dragging");
      if (reduced.matches) measure();
    }, options);
    el.addEventListener("click", event => {
      if (moved && event.detail) event.preventDefault();
    }, options);
  }

  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  for (const node of nodes) resize.observe(node.element);
  for (const node of leaves) resize.observe(node.label!);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    sync();
  });
  intersection.observe(stage);
  window.addEventListener("scroll", positionTip, options);
  window.addEventListener("resize", positionTip, options);
  document.addEventListener("visibilitychange", sync, options);
  reduced.addEventListener("change", sync, options);
  phone.addEventListener("change", measure, options);
  measure();
  sync();
  return () => {
    cancelAnimationFrame(frame);
    events.abort();
    intersection.disconnect();
    resize.disconnect();
  };
}
