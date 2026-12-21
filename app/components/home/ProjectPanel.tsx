import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import { IconArrowUpRight, IconMaximize, IconX } from "@tabler/icons-react";
import { Link, useLocation, useNavigate } from "react-router";
import { Chart, CodeBlock } from "~/components/docs/DocBlocks";
import { LINKS_BETWEEN, NODES, type GraphNode, type NodeId, type NodeMedia } from "~/content/graph";
import { postPath, projectPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";
import { Activity } from "./Activity";
import { ProjectLogo } from "./ProjectLogo";
import "./ProjectPanel.css";

export function ProjectPanels({ stage }: { stage: RefObject<HTMLElement | null> }) {
  const { hash, search, state } = useLocation();
  const navigate = useNavigate();
  const panels = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLAnchorElement | null>(null);
  const selected = NODES.find(node => hash === `#${node.id}`);

  useLayoutEffect(() => {
    const graph = stage.current!;
    function open(event: MouseEvent) {
      if (event.defaultPrevented || event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>("a[data-project]");
      if (!link) return;
      event.preventDefault();
      trigger.current = link;
      void navigate({ search, hash: `#${link.dataset.project}` }, { preventScrollReset: true, state: { fromGraph: true } });
    }
    graph.addEventListener("click", open);
    return () => graph.removeEventListener("click", open);
  }, [navigate, search, stage]);

  useLayoutEffect(() => {
    if (!selected) {
      trigger.current?.focus({ preventScroll: true });
      trigger.current = null;
      return;
    }
    const dialog = panels.current!.querySelector<HTMLDialogElement>(`[data-panel="${selected.id}"]`)!;
    trigger.current ??= stage.current!.querySelector<HTMLAnchorElement>(`a[data-project="${selected.id}"]`);
    const rect = trigger.current?.getBoundingClientRect();
    if (rect) {
      const x = rect.left + rect.width / 2 - window.innerWidth / 2;
      const y = rect.top + rect.height / 2 - window.innerHeight / 2;
      dialog.style.transformOrigin = `calc(50% + ${x}px) calc(50% + ${y}px)`;
    }
    dialog.showModal();
    dialog.focus({ preventScroll: true });
    dialog.querySelector(".panel-scroll")!.scrollTop = 0;
    return () => dialog.close();
  }, [selected, stage]);

  function close() {
    if (state?.fromGraph) void navigate(-1);
    else void navigate({ search, hash: "" }, { replace: true, preventScrollReset: true });
  }

  function switchProject(id: NodeId) {
    void navigate({ search, hash: `#${id}` }, { replace: true, preventScrollReset: true, state });
  }

  return <div ref={panels}>
    {NODES.map(node => <ProjectPanel key={node.id} node={node} close={close} switchProject={switchProject} />)}
  </div>;
}

type PanelProps = { node: GraphNode; close: () => void; switchProject: (id: NodeId) => void };
type Shot = Extract<NodeMedia, { kind: "image" }>;

const isShot = (media: NodeMedia): media is Shot => media.kind === "image";

function ProjectPanel({ node, close, switchProject }: PanelProps) {
  const { lang, copy: { graph } } = usePage();
  const related = LINKS_BETWEEN.filter(link => link.from === node.id || link.to === node.id);
  const shots = node.media.filter(isShot);
  const proofs = node.media.filter(media => !isShot(media));
  return <dialog className="project-panel" data-panel={node.id} tabIndex={-1} aria-labelledby={`panel-title-${node.id}`}
    onCancel={event => { event.preventDefault(); close(); }}
    onClick={event => { if (event.target === event.currentTarget) close(); }}>
    <div className="panel-shell">
      <header>
        <h2 id={`panel-title-${node.id}`}>
          <ProjectLogo node={node} />
          <span className={node.logo?.wide ? "sr-only" : undefined}>{node.name}</span>
        </h2>
        <span className="panel-stack">{node.stack}</span>
        <button type="button" aria-label={graph.close} onClick={close}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M4 4l12 12M16 4 4 16" />
          </svg>
        </button>
      </header>
      <div className="panel-scroll thin-scroll">
        <div className="panel-intro">
          {shots.length > 0 && <Gallery shots={shots} />}
          <div className="panel-text">
            <p>{node.body[lang]}</p>
            <h3>{graph.has}</h3>
            <ul className="bubble-list">{node.has[lang].map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
        {node.id === "versatile" && <Activity />}
        {proofs.length > 0 && <div className="panel-proofs">
          {proofs.map((media, i) => media.kind === "chart"
            ? <Chart key={i} kind="chart" title={media.title[lang]} caption={media.caption[lang]}
                bars={media.bars.map(bar => ({ ...bar, display: lang === "en" ? bar.display : bar.display.replace(".", ",") }))} />
            : media.kind === "terminal" && <CodeBlock key={i} code={media.code} lang={media.lang} caption={media.caption[lang]} />)}
        </div>}
        {related.length > 0 && <section>
          <h3>{graph.links}</h3>
          <div className="panel-related">
            {related.map(({ from, to, label }) => {
              const other = NODES.find(({ id }) => id === (from === node.id ? to : from))!;
              return <button type="button" key={other.id} onClick={() => switchProject(other.id)}>
                <ProjectLogo node={other} />{label[lang]}
              </button>;
            })}
          </div>
        </section>}
      </div>
      <nav>
        {node.repo && <a href={node.repo}>{graph.repo}</a>}
        {node.site && <a href={node.site}>{graph.site}</a>}
        {node.post && <Link to={postPath(lang, node.post)}>{graph.post}</Link>}
        {node.doc && <Link to={projectPath(lang, node.doc)}>{graph.doc}</Link>}
      </nav>
    </div>
  </dialog>;
}

function Gallery({ shots }: { shots: Shot[] }) {
  const { lang, copy: { graph } } = usePage();
  const [index, setIndex] = useState(0);
  const zoom = useRef<HTMLDialogElement>(null);
  const shot = shots[index]!;
  const alt = shot.alt[lang];
  const closeZoom = () => zoom.current?.close();
  return <figure className="panel-gallery">
    {shot.href
      ? <a className="panel-shot" href={shot.href} target="_blank" rel="noreferrer">
        <Picture shot={shot} alt={alt} /><span><IconArrowUpRight size={16} aria-hidden="true" />{new URL(shot.href).host}</span>
      </a>
      : <button type="button" className="panel-shot" onClick={() => zoom.current?.showModal()}>
        <Picture shot={shot} alt={alt} /><span><IconMaximize size={16} aria-hidden="true" /></span>
      </button>}
    <figcaption>{alt}</figcaption>
    {shots.length > 1 && <div className="panel-thumbs">
      {shots.map((item, i) => <button type="button" key={item.src} aria-pressed={i === index} aria-label={item.alt[lang]}
        onClick={() => setIndex(i)}><Picture shot={item} alt="" /></button>)}
    </div>}
    <dialog className="shot-zoom" ref={zoom} aria-label={alt} onClick={closeZoom}>
      <Picture shot={shot} alt={alt} />
      <button type="button" aria-label={graph.close} onClick={closeZoom}><IconX size={20} aria-hidden="true" /></button>
    </dialog>
  </figure>;
}

function Picture({ shot, alt }: { shot: Shot; alt: string }) {
  const size = { width: shot.width, height: shot.height, loading: "lazy" as const };
  return <>
    <img className={shot.dark ? "to-dark" : undefined} src={shot.src} alt={alt} {...size} />
    {shot.dark && <img className="to-light" src={shot.dark} alt={alt} {...size} />}
  </>;
}
