import { Link } from "react-router";
import { Hero } from "~/components/home/Hero";
import { Products } from "~/components/home/Products";
import { POSTS } from "~/content/posts";
import { pagePath, postPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";

export default function Page() {
  const { lang, copy } = usePage();
  return <div className="page home">
    <Hero />
    <section id="products" className="wide">
      <h2 className="section-title">{copy.products.title}</h2>
      <Products />
    </section>
    <section id="recent" className="column texts">
      <h2 className="section-title">{copy.recent.title}</h2>
      {POSTS[lang].slice(0,5).map(p => <Link className="row" key={p.slug} to={postPath(lang,p.slug)}>
        {p.title}<time>{p.date}</time>
      </Link>)}
      <Link className="all" to={pagePath(lang,"posts")}>{copy.recent.all}</Link>
    </section>
  </div>;
}
