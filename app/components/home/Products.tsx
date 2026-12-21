import { Link } from "react-router";
import { PRODUCTS } from "~/content/products";
import { postPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";
import { NODES } from "~/content/graph";
import { ProjectLogo } from "./ProjectLogo";

export function Products() {
  const { lang, copy: { products } } = usePage();
  return <div className="pair products">
    {PRODUCTS.map(p => {
      const to = postPath(lang, p.post);
      const node = NODES.find(node => node.id === p.slug)!;
      return <article key={p.slug}>
        <div className="frame"><ProjectLogo node={node} /></div>
        <div className="caption"><h3>{p.name}</h3><span>{p.tagline[lang]}</span></div>
        <p>{p.body[lang]}</p>
        <div className="links">
          <Link to={to}>{products.read}</Link>
          <a href={p.href}>{products.code}</a>
          {p.site && <a href={p.site}>{products.site}</a>}
        </div>
      </article>;
    })}
  </div>;
}
