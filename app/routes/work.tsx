import { WorkTimeline } from "~/components/docs/WorkTimeline";
import { PAGES_COPY } from "~/content/pages-copy";
import { usePage } from "~/content/useCopy";
import { EXPERIENCE } from "~/content/experience";

export default function Page() {
  const { lang } = usePage();
  const t = PAGES_COPY[lang].work;
  return <div className="page column">
    <h1>{t.h1}</h1><p>{t.lede}</p>
    <WorkTimeline roles={EXPERIENCE[lang]} more={PAGES_COPY[lang].work.more} />
  </div>;
}
