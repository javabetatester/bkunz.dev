import type { ReactNode } from "react";
import { Link } from "react-router";
import { Hero, Divider } from "~/components/home/Hero";
import { Products } from "~/components/home/Products";
import { SocialLinks } from "~/components/layout/SiteFooter";
import { EXPERIENCE } from "~/content/experience";
import { POSTS } from "~/content/posts";
import { pagePath, postPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";

function Section({id,title,children}: {id:string; title:string; children:ReactNode}) {
  return <section id={id} className={id === "products" ? "wide" : "column"}>
    <div className="column"><Divider id={id} /><h2>{title}</h2></div>
    {children}
  </section>;
}

export default function Page() {
  const { lang, copy } = usePage();
  return <div className="page home">
    <Hero />
    <Section id="products" title={copy.products.title}>
      <p className="column">{copy.products.lead}</p>
      <Products />
    </Section>
    <Section id="focus" title={copy.focus.title}>
      <dl className="pair">{copy.focus.items.map(item =>
        <div key={item.id}><dt>{item.title}</dt><dd>{item.body}</dd></div>
      )}</dl>
    </Section>
    <Section id="background" title={copy.background.title}><p>{copy.background.body}</p></Section>
    <Section id="recent" title={copy.recent.title}>
      {POSTS[lang].slice(0,5).map(p => <Link className="row" key={p.slug} to={postPath(lang,p.slug)}>
        {p.title}<time>{p.date}</time>
      </Link>)}
      <Link className="all" to={pagePath(lang,"posts")}>{copy.recent.all}</Link>
    </Section>
    <Section id="track" title={copy.track.title}>
      {EXPERIENCE[lang].map(r => <Link className="row track" key={r.id} to={pagePath(lang,"work")+"#"+r.id}>
        <span className="period">{r.period}</span><span>{r.org}</span><span className="text-muted">{r.title}</span>
      </Link>)}
      <Link className="all" to={pagePath(lang,"work")}>{copy.track.all}</Link>
    </Section>
    <Section id="elsewhere" title={copy.elsewhere.title}>
      <p>{copy.elsewhere.lead}</p><SocialLinks />
    </Section>
  </div>;
}
