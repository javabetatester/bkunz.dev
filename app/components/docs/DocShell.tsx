import type { ReactNode } from "react";
import { Link } from "react-router";

type ShellLink = { key: string; label: string; href: string; meta?: string; current?: boolean };
type ShellSection = { id: string; title: string };

export function DocShell({back, siblings, sections, children}: {
  back: {label:string; href:string};
  siblings: ShellLink[];
  sections: ShellSection[];
  children: ReactNode;
}) {
  return <div className="wide docs">
    <aside>
      <Link className="inline-flex items-center" to={back.href}>← {back.label}</Link>
      <nav>{sections.map(s => <a key={s.id} href={"#"+s.id}>{s.title}</a>)}</nav>
      <nav className="mt-6 border-t border-line pt-4">{siblings.map(s =>
        <Link key={s.key} to={s.href} aria-current={s.current ? "page" : undefined}>{s.label}</Link>
      )}</nav>
    </aside>
    <article className="min-w-0">{children}</article>
  </div>;
}
