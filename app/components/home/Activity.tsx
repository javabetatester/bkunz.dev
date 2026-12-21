import { useState, type PointerEvent } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import open from "~/content/contributions.json";
import orgs from "~/content/org-activity.json";
import { usePage } from "~/content/useCopy";
import { thousands } from "~/lib/format";
import "./Activity.css";

const DAY = 86_400_000;
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);
const openDays: Record<string, number[] | undefined> = open.days;
const openSums = [0, 1, 2].map(kind => Object.values(open.days).reduce((sum, day) => sum + (day[kind] ?? 0), 0));

function calendar({ from, counts }: { from: string; counts: number[] }) {
  const first = Date.parse(from);
  const lead = (new Date(first).getUTCDay() + 6) % 7;
  const max = Math.max(...counts);
  const days = counts.map((count, i) => ({ date: iso(first + i * DAY), count, level: count ? Math.min(4, Math.ceil(Math.sqrt(count / max) * 4)) : 0 }));
  const cells = [...Array<undefined>(lead).fill(undefined), ...days];
  return {
    total: counts.reduce((sum, count) => sum + count, 0),
    best: days.reduce((a, b) => (b.count > a.count ? b : a)),
    days,
    lead,
    weeks: Array.from({ length: Math.ceil(cells.length / 7) }, (_, week) => cells.slice(week * 7, week * 7 + 7)),
  };
}

const versatile = calendar(orgs.versatile);
const meucontrole = calendar(orgs.meucontrole);

/** The owner's contributions in versatile-sh as GitHub counts them, one numbered cell per day. */
export function Activity() {
  const { lang, copy: { activity } } = usePage();
  const [day, setDay] = useState(versatile.best);
  const kinds = [activity.commits, activity.prs, activity.issues];
  const own = openDays[day.date];
  const search = `https://github.com/search?q=${encodeURIComponent(`org:${open.org} author:${open.login} is:public`)}&type=pullrequests`;
  return <section className="activity">
    <h3>{activity.title}</h3>
    <p className="activity-total"><strong>{thousands(versatile.total, lang)}</strong> {activity.total}</p>
    <div className="activity-grid">
      <span />
      {activity.week.map((name, i) => <span key={i} aria-hidden="true">{name}</span>)}
      {versatile.weeks.map((week, row) => [
        <time key="week">{week.find(Boolean)?.date.slice(5)}</time>,
        ...week.map((cell, i) => cell
          ? <button type="button" key={cell.date} data-level={cell.level} aria-pressed={cell.date === day.date}
            aria-label={`${cell.date}: ${thousands(cell.count, lang)} ${activity.total}`}
            onPointerEnter={() => setDay(cell)} onFocus={() => setDay(cell)} onClick={() => setDay(cell)}>{cell.count}</button>
          : <span key={`${row}-${i}`} />),
      ])}
    </div>
    <p className="activity-day"><time dateTime={day.date}>{day.date}</time><strong>{thousands(day.count, lang)} {activity.total}</strong></p>
    <div className="activity-open">
      <p>{activity.public}{own && ` · ${day.date}: ${kinds.map((kind, i) => `${own[i]} ${kind}`).join(", ")}`}</p>
      <dl>{kinds.map((kind, i) => <div key={kind}><dt>{kind}</dt><dd>{thousands(openSums[i]!, lang)}</dd></div>)}</dl>
    </div>
    <p className="activity-note">
      {activity.note} {orgs.updated}. <a href={search} target="_blank" rel="noreferrer">{activity.check}<IconArrowUpRight size={14} aria-hidden="true" /></a>
    </p>
  </section>;
}

/** The owner's last year in meucontrole-ai as a heat map; pointing at a day shows its number. */
export function YearActivity() {
  const { lang, copy: { activity } } = usePage();
  const [day, setDay] = useState(meucontrole.best);
  const point = (event: PointerEvent) => {
    const index = event.target instanceof HTMLElement ? event.target.dataset.day : undefined;
    if (index) setDay(meucontrole.days[Number(index)]!);
  };
  return <section className="activity activity-year">
    <p className="activity-total"><strong>{thousands(meucontrole.total, lang)}</strong> {activity.total}</p>
    <div className="year-grid" role="img" aria-label={`${activity.year}: ${thousands(meucontrole.total, lang)} ${activity.total}`} onPointerOver={point} onPointerDown={point}>
      {meucontrole.days.map((cell, i) => <i key={cell.date} data-day={i} data-level={cell.level} data-on={cell.date === day.date || undefined}
        style={i ? undefined : { gridRowStart: meucontrole.lead + 1 }} />)}
    </div>
    <p className="activity-day"><time dateTime={day.date}>{day.date}</time><strong>{thousands(day.count, lang)} {activity.total}</strong></p>
    <p className="activity-note">{activity.note} {orgs.updated}.</p>
  </section>;
}
