import { Link } from "react-router";
import { PRODUCTS } from "~/content/products";
import { postPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";

const drawings = {
  vxc: "M2 6H44L70 24H118 M2 18H36 M2 30H40 M2 42H44L70 24 M106 16L118 24L106 32",
  vtc: "M2 4H38V10H2Z M2 21H18V27H2Z M2 38H48V44H2Z M52 24H70L64 18 M70 24L64 30 M80 4H116V10H80Z M80 21H116V27H80Z M80 38H116V44H80Z",
  shinsoku: "M2 8H96 M100 7L105 12L116 1 M2 24H54V30H2Z M2 40H78V46H2Z M64 27H116 M88 43H116",
  mitoshi: "M2 7H36V14H2Z M36 18H65V25H36Z M65 29H108V36H65Z M36 39H89V46H36Z M75 1V48 M70 1H80",
};

export function Products() {
  const { lang, copy: { products } } = usePage();
  return <div className="pair products">
    {PRODUCTS.map(p => <article key={p.slug}>
      <div className="flex items-center justify-between">
        <h3>{p.name}</h3>
        <svg width="120" height="48" aria-hidden="true" className="text-muted" fill="none" stroke="currentColor">
          <path d={drawings[p.slug]} />
        </svg>
      </div>
      <p className="text-fg">{p.tagline[lang]}</p>
      <p>{p.body[lang]}</p>
      <div className="fact"><span>{p.fact.value[lang]}</span>{p.fact.label[lang]}</div>
      <code>{p.command}</code>
      <div className="links">
        <Link to={postPath(lang,p.post)}>{products.read}</Link>
        <a href={p.href}>{products.code}</a>
        {p.site && <a href={p.site}>{products.site}</a>}
      </div>
    </article>)}
  </div>;
}
