import { WorkTimeline } from "~/components/docs/WorkTimeline";
import { PAGES_COPY } from "~/content/pages-copy";
import { usePage } from "~/content/useCopy";
import { EXPERIENCE } from "~/content/experience";

export default function Page() {
  const { lang, copy } = usePage();
  const t = PAGES_COPY[lang].work;
  return <div className="page column">
    <header><h1>{t.h1}</h1><p>{t.lede}</p></header>
    <WorkTimeline roles={EXPERIENCE[lang]} more={PAGES_COPY[lang].work.more} />
    <section id="background"><h2 className="section-title">{copy.background.title}</h2><p>{copy.background.body}</p></section>
    <section id="focus"><h2 className="section-title">{copy.focus.title}</h2>
      <dl className="pair">{copy.focus.items.map(item =>
        <div key={item.id}><dt>{item.title}</dt><dd>{item.body}</dd></div>
      )}</dl>
    </section>
  </div>;
}
