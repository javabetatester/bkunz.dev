import { useLayoutEffect, useRef, type CSSProperties } from "react";
import { Link } from "react-router";
import { Mark } from "~/components/Mark";
import { postPath, projectPath } from "~/content/pages";
import { PRODUCTS } from "~/content/products";
import { PROJECTS } from "~/content/projects";
import { usePage } from "~/content/useCopy";

const owner = [50, 50, 50, 50] as const;
const children = [
  ...([
    ["vxc", 27, 26, 20, 24],
    ["vtc", 21, 72, 19, 74],
    ["shinsoku", 77, 72, 80, 77],
    ["mitoshi", 72, 22, 79, 20],
  ] as const).map(([slug, ...home]) => ({
    item: PRODUCTS.find(product => product.slug === slug)!, home,
  })),
  ...([
    ["connector-engine", 49, 10, 50, 6],
    ["live-platform", 91, 45, 86, 49],
    ["agents-vault", 50, 92, 50, 95],
    ["go-lint", 8, 46, 13, 49],
  ] as const).map(([slug, ...home]) => ({
    item: PROJECTS.find(project => project.slug === slug)!, home,
  })),
];

function placement([x, y, phoneX, phoneY]: readonly number[]) {
  return {
    "--x": x + "%", "--y": y + "%",
    "--phone-x": phoneX + "%", "--phone-y": phoneY + "%",
  } as CSSProperties;
}

export function ProjectGraph() {
  const { lang, copy: { hero } } = usePage();
  const stage = useRef<HTMLElement>(null);

  useLayoutEffect(() => connectGraph(stage.current!), [lang]);

  return <nav className="project-graph" aria-label={hero.graph} ref={stage}>
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {[0, 2].map(offset => <g key={offset}>
        {children.map(({ item, home }) => <line key={item.slug}
          x1="50" y1="50" x2={home[offset]} y2={home[offset + 1]}
          vectorEffect="non-scaling-stroke" />)}
      </g>)}
    </svg>
    <span className="graph-pulse" hidden aria-hidden="true" />
    <img className="graph-node graph-owner" style={placement(owner)}
      src="/avatar.webp" alt={hero.name} draggable={false} />
    <ul>
      {children.map(({ item, home }) => <li key={item.slug}>
        <Link className={`graph-node ${"post" in item ? "graph-product" : "graph-project"}`}
          style={placement(home)} draggable={false}
          to={"post" in item ? postPath(lang, item.post) : projectPath(lang, item.slug)}>
          <span className="graph-symbol">{"post" in item && <Mark slug={item.slug} size={24} />}</span>
          <span className="graph-label">{item.name}</span>
        </Link>
      </li>)}
    </ul>
  </nav>;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function connectGraph(stage: HTMLElement) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(width < 40rem)");
  const pulse = stage.querySelector<HTMLElement>(".graph-pulse")!;
  const groups = [...stage.querySelectorAll("g")].map(group => [...group.querySelectorAll("line")]);
  const nodes = [...stage.querySelectorAll<HTMLElement>(".graph-node")].map((element, i) => ({
    element, home: i ? children[i - 1]!.home : owner,
    label: element.querySelector<HTMLElement>(".graph-label"),
    x: 0, y: 0, vx: 0, vy: 0, hx: 0, hy: 0, radius: 0, halfLabel: 0, labelTop: 0,
    delay: i ? (i - 1) * .04 : 0,
  }));
  const parent = nodes[0]!;
  const leaves = nodes.slice(1);
  type Node = typeof parent;
  let width = 0, height = 0, time = reduced.matches ? 2 : 0;
  let frame = 0, last = 0, visible = true;
  let lines = groups[0]!;
  let hovered: Node | undefined, focused: Node | undefined;
  let drag: { node: Node; id: number; x: number; y: number; startX: number; startY: number } | undefined;
  let moved = false;
  let target: Node | undefined, sent = -1, next = 2.5;

  function highlight() {
    const active = hovered ?? focused;
    nodes.forEach((node, i) => {
      node.element.toggleAttribute("data-active", node === active);
      for (const group of groups) group[i - 1]?.toggleAttribute("data-active", node === active);
    });
    stage.toggleAttribute("data-owner", active === parent);
    stage.toggleAttribute("data-child", !!active && active !== parent);
    target = active === parent ? undefined : active;
    sent = time;
    next = time + 2.5;
  }

  function measure() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    const offset = phone.matches ? 2 : 0;
    lines = groups[phone.matches ? 1 : 0]!;
    for (const node of nodes) {
      const x = node.home[offset] * width / 100;
      const y = node.home[offset + 1]! * height / 100;
      node.radius = node.element.offsetWidth / 2;
      node.halfLabel = (node.label?.offsetWidth ?? 0) / 2;
      node.labelTop = (node.label?.offsetTop ?? 0) - node.radius;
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
        const spring = j === 0 ? (rest - distance) * 10 : 0;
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
      const inset = Math.max(node.radius + 2, node.halfLabel - 14);
      node.x = clamp(node.x, inset, width - inset);
      node.y = clamp(node.y, node.radius, height - node.radius);
      node.element.style.transform = `translate3d(${node.x - node.hx}px,${node.y - node.hy}px,0)`;
    }
    leaves.forEach((node, i) => {
      const line = lines[i]!;
      line.x1.baseVal.value = parent.x * 100 / width;
      line.y1.baseVal.value = parent.y * 100 / height;
      line.x2.baseVal.value = node.x * 100 / width;
      line.y2.baseVal.value = node.y * 100 / height;
      const top = node.y + node.labelTop;
      const blocked = nodes.some(other => {
        if (node === other) return false;
        const dx = Math.abs(node.x - other.x);
        const radius = other.radius === 22 ? 6 : other.radius + 3;
        return (dx < node.halfLabel + radius && other.y + radius > top && other.y - radius < top + 18)
          || (other.label && dx < node.halfLabel + other.halfLabel && Math.abs(other.y + other.labelTop - top) < 18);
      });
      node.label!.style.visibility = blocked || time < node.delay + .25 ? "hidden" : "";
    });
    if (time >= next && !hovered && !focused) {
      target = leaves[Math.floor(Math.random() * leaves.length)];
      sent = time;
      next = time + 2.5;
    }
    const progress = (time - sent) * 2;
    pulse.hidden = reduced.matches || !target || (progress >= 1 && !hovered && !focused);
    if (target && !pulse.hidden) {
      const x = parent.x + (target.x - parent.x) * (progress % 1);
      const y = parent.y + (target.y - parent.y) * (progress % 1);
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
      el.removeAttribute("data-dragging");
      if (reduced.matches) measure();
    }, options);
    el.addEventListener("click", event => {
      if (moved && event.detail) event.preventDefault();
    }, options);
  }

  const resize = new ResizeObserver(measure);
  resize.observe(stage);
  for (const node of leaves) resize.observe(node.label!);
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    sync();
  });
  intersection.observe(stage);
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
