import { Link } from "react-router";
import { Hero } from "~/components/home/Hero";
import { ProjectGraph } from "~/components/home/ProjectGraph";
import { Track } from "~/components/home/Track";
import { POSTS } from "~/content/posts";
import { pagePath, postPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";

export default function Page() {
  const { lang, copy } = usePage();
  return <div className="page home">
    <Hero />
    <ProjectGraph />
    <section id="about" className="column">
      <h2 className="section-title">{copy.about.title}</h2>
      <p>{copy.about.body}</p>
    </section>
    <Track />
    <section id="recent" className="column texts">
      <h2 className="section-title">{copy.recent.title}</h2>
      {POSTS[lang].slice(0,5).map(p => <Link className="row" key={p.slug} to={postPath(lang,p.slug)}>
        {p.title}<time>{p.date}</time>
      </Link>)}
      <Link className="all" to={pagePath(lang,"posts")}>{copy.recent.all}</Link>
    </section>
  </div>;
}
