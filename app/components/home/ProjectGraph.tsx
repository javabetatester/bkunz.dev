import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { IconBrandGithub } from "@tabler/icons-react";
import { LINKS_BETWEEN, NODES, type NodeId } from "~/content/graph";
import { usePage } from "~/content/useCopy";
import { ProjectLogo } from "./ProjectLogo";
import { ProjectPanels } from "./ProjectPanel";
import "./ProjectGraph.css";

type Id = NodeId | "me";
const homes: Record<Id, [number, number, number, number]> = {
  me: [50, 47, 50, 40],
  versatile: [50, 20, 50, 14],
  vxc: [27, 33, 18, 25],
  vtc: [24, 62, 18, 47],
  shinsoku: [41, 80, 28, 64],
  mitoshi: [10, 47, 18, 82],
  "go-lint": [13, 16, 17, 5],
  "connector-engine": [74, 30, 82, 25],
  "live-platform": [90, 14, 83, 5],
  "agents-vault": [90, 48, 83, 44],
  "hydra-ensemble": [69, 71, 74, 66],
  "omarchy-omakase": [86, 84, 76, 84],
};

const edges = [
  ...NODES.map(({ parent, id }) => ({ from: parent, to: id, cross: false })),
  ...LINKS_BETWEEN.map(({ from, to }) => ({ from, to, cross: true })),
];

function placement(id: Id) {
  const [x, y, phoneX, phoneY] = homes[id];
  return {
    "--x": x + "%", "--y": y + "%",
    "--phone-x": phoneX + "%", "--phone-y": phoneY + "%",
  } as CSSProperties;
}

function route(x: number, y: number, endX: number, endY: number, cross: boolean) {
  const bend = cross
    ? `Q${(x + endX) / 2 - (endY - y) * .13} ${(y + endY) / 2 + (endX - x) * .13}`
    : "L";
  return `M${x} ${y}${bend}${endX} ${endY}`;
}

export function ProjectGraph() {
  const { lang, copy: { hero, graph } } = usePage();
  const stage = useRef<HTMLElement>(null);

  useLayoutEffect(() => connectGraph(stage.current!), [lang]);

  return <>
    <nav className="project-graph" aria-label={hero.graph} ref={stage}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[0, 2].map(offset => <g key={offset}>
          {edges.map(({ from, to, cross }) => <g key={from + to} className={cross ? "cross" : undefined}>
            <path vectorEffect="non-scaling-stroke" d={route(homes[from][offset]!, homes[from][offset + 1]!,
              homes[to][offset]!, homes[to][offset + 1]!, cross)} />
            {cross && <circle r="1.5" />}
          </g>)}
        </g>)}
      </svg>
      <span className="graph-pulse" hidden aria-hidden="true" />
      <a className="graph-node graph-owner" style={placement("me")} href="#about" draggable={false}>
        <img src="/avatar.webp" alt={hero.name} draggable={false} />
      </a>
      {NODES.map(node => <a key={node.id} className={`graph-node graph-${node.rank}`}
        style={placement(node.id)} href={node.repo} data-project={node.id} draggable={false} aria-haspopup="dialog">
        <ProjectLogo node={node} />
        <span className="graph-label">
          <span className={node.logo?.wide ? "sr-only" : undefined}>{node.name}</span>
          <span className="graph-mini">{node.mini[lang]}</span>
        </span>
      </a>)}
      {NODES.map(node => <div className="graph-tip" key={node.id} hidden aria-hidden="true">
        {node.repo && <strong><IconBrandGithub size={15} />{new URL(node.repo).pathname.slice(1)}</strong>}
        <span>{node.stack}</span>
        {LINKS_BETWEEN.filter(link => link.from === node.id || link.to === node.id).map(link =>
          <p key={link.from + link.to}>{link.label[lang]}</p>)}
      </div>)}
    </nav>
    <p className="graph-hint">{graph.hint}</p>
    <ProjectPanels stage={stage} />
  </>;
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
  const connections = edges.map(({ from, to, cross }, index) => ({
    a: byId.get(from)!, b: byId.get(to)!, cross,
    variants: groups.map(group => {
      const edge = group[index]!;
      return { edge, path: edge.querySelector("path")!, dot: edge.querySelector("circle") };
    }),
  }));
  let width = 0, height = 0, time = reduced.matches ? 2 : 0;
  let frame = 0, last = 0, visible = true;
  let hovered: Node | undefined, focused: Node | undefined;
  let drag: { node: Node; id: number; x: number; y: number; startX: number; startY: number } | undefined;
  let moved = false;
  let target: Node | undefined, sent = -1, next = 2.5;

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
    if (active) lit.add(active);
    for (const { a, b, cross, variants } of connections) {
      const selected = a === active || b === active || (!cross && b.id === active?.parent);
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
    next = time + 2.5;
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
    for (const { a, b, cross, variants } of connections) {
      const { path, dot } = variants[phone.matches ? 1 : 0]!;
      let x = b.x, y = b.y;
      if (dot) {
        const side = a.hx > b.hx ? 1 : -1;
        x += side * (b.halfWidth + 3);
        y += clamp((a.y - b.y) * .04, -9, 9);
        dot.setAttribute("cx", String(x));
        dot.setAttribute("cy", String(y));
      }
      path.setAttribute("d", route(a.x, a.y, x, y, cross));
    }
    if (time >= next && !hovered && !focused) {
      target = leaves[Math.floor(Math.random() * leaves.length)];
      sent = time;
      next = time + 2.5;
    }
    const hub = target?.parent === "versatile" ? byId.get("versatile") : undefined;
    const progress = (time - sent) * 2;
    const steps = hub ? 2 : 1;
    pulse.hidden = reduced.matches || !target || (progress >= steps && !hovered && !focused);
    if (target && !pulse.hidden) {
      const firstStop = hub && progress % steps < 1 ? hub : undefined;
      const from = firstStop ? parent : hub ?? parent;
      const to = firstStop ?? target;
      const x = from.x + (to.x - from.x) * (progress % 1);
      const y = from.y + (to.y - from.y) * (progress % 1);
      pulse.style.transform = `translate3d(${x}px,${y}px,0)`;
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
