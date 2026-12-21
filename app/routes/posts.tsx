import { useState } from "react";
import { Link } from "react-router";
import { pagePath, postPath } from "~/content/pages";
import { POSTS } from "~/content/posts";
import { PAGES_COPY } from "~/content/pages-copy";
import { usePage } from "~/content/useCopy";

export default function Page() {
  const { lang, copy } = usePage();
  const t = PAGES_COPY[lang].posts;
  const [category, setCategory] = useState("");
  const posts = POSTS[lang].filter(p => !category || p.category === category);
  return <div className="page column texts">
    <header><h1>{t.h1}</h1><p>{t.lede}</p></header>
    <div className="links filters">
      {[{id:"",title:copy.recent.all}, ...t.categories].map(c =>
        <button type="button" key={c.id} aria-pressed={category === c.id} onClick={() => setCategory(c.id)}>{c.title}</button>
      )}
    </div>
    {posts.map(p =>
      <Link key={p.slug} to={postPath(lang,p.slug)} className="row">{p.title}<time>{p.date}</time></Link>
    )}
    {!posts.length && <p>{t.empty}</p>}
    <p className="mt-12">{t.backLead} <Link className="underline" to={pagePath(lang,"work")}>{t.workLink}</Link> {t.and} <Link className="underline" to={pagePath(lang,"whoami")}>{t.whoamiLink}</Link>.</p>
  </div>;
}
