import type { GraphNode } from "~/content/graph";

export function ProjectLogo({ node: { logo } }: { node: GraphNode }) {
  return <span className="project-logo" data-wide={logo?.wide || undefined} aria-hidden="true">
    {logo && <img className={logo.dark ? "to-dark" : undefined} src={logo.light} alt="" draggable={false} />}
    {logo?.dark && <img className="to-light" src={logo.dark} alt="" draggable={false} />}
  </span>;
}
