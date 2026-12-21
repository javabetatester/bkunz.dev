import { Products } from "~/components/home/Products";
import { ProjectGrid } from "~/components/docs/ProjectGrid";
import { PAGES_COPY } from "~/content/pages-copy";
import { usePage } from "~/content/useCopy";

export default function Page() {
  const { lang, copy } = usePage();
  const t = PAGES_COPY[lang].projects;
  return <div className="page wide">
    <header className="column"><h1>{t.h1}</h1><p>{t.lede}</p></header>
    <h2 className="section-title mt-16">{copy.products.title}</h2>
    <Products detailed />
    <ProjectGrid lang={lang} />
  </div>;
}
