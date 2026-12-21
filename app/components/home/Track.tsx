import { Fragment, useState, type MouseEvent } from "react";
import { Link } from "react-router";
import { EXPERIENCE } from "~/content/experience";
import { pagePath } from "~/content/pages";
import { usePage } from "~/content/useCopy";
import "./Track.css";

/** The career list; a role opens its summary beside the list, or under it on a phone. */
export function Track() {
  const { lang, copy: { track } } = usePage();
  const [open, setOpen] = useState<string>();
  const work = pagePath(lang, "work");

  function toggle(event: MouseEvent, id: string) {
    if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    setOpen(open === id ? undefined : id);
  }

  return <section className="track" data-open={open ? "" : undefined}>
    <h2 className="section-title">{track.title}</h2>
    <div className="track-grid">
      {EXPERIENCE[lang].map(role => <Fragment key={role.id}>
        <Link className="role" to={`${work}#${role.id}`} aria-expanded={open === role.id} onClick={event => toggle(event, role.id)}>
          <span className="period">{role.period}</span>
          <span>{role.org}</span>
          <span className="role-title">{role.title}</span>
        </Link>
        {open === role.id && <article className="role-card">
          <h3>{role.org}</h3>
          <p className="role-meta">{role.title}</p>
          <p className="role-meta">{role.period}</p>
          <ul className="bubble-list">{role.specs.slice(0, 3).map(({ text }) => <li key={text}>{text}</li>)}</ul>
          <p className="role-stack">{role.stack.join(" · ")}</p>
          <Link className="all" to={`${work}#${role.id}`}>{track.more}</Link>
        </article>}
      </Fragment>)}
    </div>
    <Link className="all" to={work}>{track.all}</Link>
  </section>;
}
