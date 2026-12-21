import { Link } from "react-router";
import { PRODUCTS } from "~/content/products";
import { postPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";

import { Mark } from "~/components/Mark";

export function Products({ detailed = false }: { detailed?: boolean }) {
  const { lang, copy: { products } } = usePage();
  return <div className="pair products">
    {PRODUCTS.map(p => {
      const to = postPath(lang, p.post);
      const preview = <>
        <div className="frame"><Mark slug={p.slug} size={72} /></div>
        <div className="caption"><h3>{p.name}</h3><span>{p.tagline[lang]}</span></div>
      </>;
      return detailed ? <article key={p.slug}>
        {preview}
        <p>{p.body[lang]}</p>
        <div className="links">
          <Link to={to}>{products.read}</Link>
          <a href={p.href}>{products.code}</a>
          {p.site && <a href={p.site}>{products.site}</a>}
        </div>
      </article> : <Link key={p.slug} to={to}>{preview}</Link>;
    })}
  </div>;
}
