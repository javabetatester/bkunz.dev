import { Link } from "react-router";
import type { Lang } from "~/content/copy";
import { projectPath } from "~/content/pages";
import { PROJECTS } from "~/content/projects";

export function ProjectGrid({lang}: {lang:Lang}) {
  return <ul className="column mt-24">{PROJECTS.map(p => <li key={p.slug}>
    <Link className="block border-t border-line py-6" to={projectPath(lang,p.slug)}>
      <div className="flex items-baseline justify-between gap-4"><h2 className="text-title">{p.name}</h2><span className="text-meta">{p.lang}</span></div>
      <p>{p.summary[lang]}</p>
    </Link>
  </li>)}</ul>;
}
