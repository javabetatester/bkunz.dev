import { useState } from "react";
import { IconArrowUpRight } from "@tabler/icons-react";
import data from "~/content/contributions.json";
import { usePage } from "~/content/useCopy";
import { thousands } from "~/lib/format";
import "./Activity.css";

const DAY = 86_400_000;
const days: Record<string, number[] | undefined> = data.days;
const total = (date: string) => (days[date] ?? []).reduce((sum, value) => sum + value, 0);
const iso = (time: number) => new Date(time).toISOString().slice(0, 10);

const dates = Object.keys(days);
const first = Date.parse(dates[0]!);
const last = dates.at(-1)!;
const monday = first - ((new Date(first).getUTCDay() + 6) % 7) * DAY;
const weeks = Array.from({ length: Math.floor((Date.parse(last) - monday) / DAY / 7) + 1 }, (_, week) =>
  Array.from({ length: 7 }, (_, day) => iso(monday + (week * 7 + day) * DAY)));
const best = dates.reduce((a, b) => (total(b) > total(a) ? b : a));
const sums = [0, 1, 2].map(kind => dates.reduce((sum, date) => sum + (days[date]?.[kind] ?? 0), 0));
const level = (count: number) => (count ? Math.min(4, Math.ceil((count / total(best)) * 4)) : 0);

/** The owner's public commits, pull requests and issues in the organisation, one numbered cell per day. */
export function Activity() {
  const { lang, copy: { activity } } = usePage();
  const [day, setDay] = useState(best);
  const kinds = [activity.commits, activity.prs, activity.issues];
  const describe = (date: string) => kinds.map((kind, i) => `${thousands(days[date]?.[i] ?? 0, lang)} ${kind}`).join(" · ");
  const search = `https://github.com/search?q=${encodeURIComponent(`org:${data.org} author:${data.login} is:public`)}&type=pullrequests`;
  return <section className="activity">
    <h3>{activity.title}</h3>
    <dl>{kinds.map((kind, i) => <div key={kind}><dt>{kind}</dt><dd>{thousands(sums[i]!, lang)}</dd></div>)}</dl>
    <div className="activity-grid">
      <span />
      {activity.week.map((name, i) => <span key={i} aria-hidden="true">{name}</span>)}
      {weeks.map(week => [
        <time key="week" dateTime={week[0]}>{week[0]!.slice(5)}</time>,
        ...week.map(date => {
          const inside = Date.parse(date) >= first && date <= last;
          return inside
            ? <button type="button" key={date} data-level={level(total(date))} aria-pressed={date === day}
              aria-label={`${date}: ${describe(date)}`} onPointerEnter={() => setDay(date)} onFocus={() => setDay(date)} onClick={() => setDay(date)}>{total(date)}</button>
            : <span key={date} />;
        }),
      ])}
    </div>
    <p className="activity-day"><time dateTime={day}>{day}</time>{describe(day)}</p>
    <p className="activity-note">
      {activity.note} {data.updated}. <a href={search} target="_blank" rel="noreferrer">{activity.check}<IconArrowUpRight size={14} aria-hidden="true" /></a>
    </p>
  </section>;
}
