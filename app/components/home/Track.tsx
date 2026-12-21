import { Fragment, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Link } from "react-router";
import { IconArrowUpRight } from "@tabler/icons-react";
import { EXPERIENCE } from "~/content/experience";
import { ORGS } from "~/content/orgs";
import { pagePath } from "~/content/pages";
import { usePage } from "~/content/useCopy";
import { YearActivity, hasYear } from "./Activity";
import "./Track.css";

const DWELL = 160;

/** The career list: resting on a role shows its summary beside the list and a click pins it.
 * On a phone a tap opens it under the role. */
export function Track() {
  const { lang, copy: { track } } = usePage();
  const [open, setOpen] = useState<string>();
  const [pinned, setPinned] = useState(false);
  const timer = useRef<number>(undefined);
  const roles = EXPERIENCE[lang];
  const shown = open ?? roles[0]?.id;
  const work = pagePath(lang, "work");

  useEffect(() => () => clearTimeout(timer.current), []);

  function rest(event: PointerEvent, id: string) {
    if (event.pointerType !== "mouse" || pinned) return;
    if (event.type === "pointermove" && event.movementX <= Math.abs(event.movementY)) return;
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(id), DWELL);
  }

  function toggle(event: MouseEvent, id: string) {
    if (event.button || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    clearTimeout(timer.current);
    if (matchMedia("(width >= 56rem)").matches) {
      setPinned(!(pinned && open === id));
      setOpen(id);
    } else setOpen(open === id ? undefined : id);
  }

  return <section className="track">
    <h2 className="section-title">{track.title}</h2>
    <div className="track-grid">
      {roles.map(role => <Fragment key={role.id}>
        <Link className="role" to={`${work}#${role.id}`} data-shown={shown === role.id || undefined}
          onPointerEnter={event => rest(event, role.id)} onPointerMove={event => rest(event, role.id)} onPointerLeave={() => clearTimeout(timer.current)}
          onFocus={event => { if (event.currentTarget.matches(":focus-visible")) setOpen(role.id); }}
          onClick={event => toggle(event, role.id)}>
          <span className="period">{role.period}</span>
          <span>{role.org}</span>
          <span className="role-title">{role.title}</span>
        </Link>
        <article className="role-card" data-open={open === role.id || undefined} data-shown={shown === role.id || undefined}>
          <header>
            <OrgLogo id={role.id} name={role.org} />
            <div>
              <h3>{role.org}</h3>
              <p className="role-meta">{role.title}</p>
              <p className="role-meta">{role.period}</p>
            </div>
          </header>
          <ul className="bubble-list">{role.specs.slice(0, role.id === "versatile" ? 5 : 3).map(({ text }) => <li key={text}>{text}</li>)}</ul>
          {hasYear(role.id) && <YearActivity id={role.id} />}
          <p className="role-stack">{role.stack.join(" · ")}</p>
          <div className="role-links">{ORGS[role.id]?.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
            {link.image && <img src={link.image} alt="" width={480} height={252} loading="lazy" />}
            <span>{link.name}<IconArrowUpRight size={15} aria-hidden="true" /></span>
          </a>)}</div>
          <Link className="all" to={`${work}#${role.id}`}>{track.more}</Link>
        </article>
      </Fragment>)}
    </div>
    <Link className="all" to={work}>{track.all}</Link>
  </section>;
}

function OrgLogo({ id, name }: { id: string; name: string }) {
  const logo = ORGS[id]?.logo;
  return <span className="org-logo" aria-hidden="true">{logo ? <img src={logo} alt="" /> : name[0]}</span>;
}
