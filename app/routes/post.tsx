import { Link, useParams } from "react-router";
import { DocBlock } from "~/components/docs/DocBlocks";
import { pagePath, postPath, projectPath } from "~/content/pages";
import { POSTS, postFor } from "~/content/posts";
import { usePage } from "~/content/useCopy";
import { langFromPath } from "~/content/copy";
import { ORIGIN, PERSON_ID, pageMeta } from "~/content/seo";
import type { Route } from "./+types/post";

export function meta({ params, location }: Route.MetaArgs) {
  const lang = langFromPath(location.pathname);
  const post = postFor(params.slug ?? "", lang);
  if (!post) return [{ title: "not found · bkunz.dev" }];
  return pageMeta({
    lang,
    pathFor: (l) => postPath(l, post.slug),
    title: `${post.title} · Bernardo Kunz`,
    description: post.summary,
    type: "article",
    published: post.published,
    crumbs: [
      { name: "bkunz.dev", path: pagePath(lang, "whoami") },
      { name: "posts", path: pagePath(lang, "posts") },
      { name: post.title, path: postPath(lang, post.slug) },
    ],
    extra: [
      {
        "@type": "TechArticle",
        headline: post.title,
        description: post.summary,
        url: `${ORIGIN}${postPath(lang, post.slug)}`,
        datePublished: post.published,
        dateCreated: post.date,
        inLanguage: lang === "pt-br" ? "pt-BR" : lang,
        keywords: post.tags.join(", "),
        articleSection: post.category,
        author: { "@id": PERSON_ID },
        ...(post.project === "versatile-sh" ? { about: { "@id": "https://versatile.sh/#organization" } } : {}),
      },
    ],
  });
}

export default function PostPage() {
  const { slug = "" } = useParams();
  const { lang } = usePage();
  const post = postFor(slug, lang);
  if (!post) throw new Response(null,{status:404});
  const list = POSTS[lang];
  const index = list.findIndex(p => p.slug === slug);
  const previous = list[index+1];
  const next = list[index-1];
  return <article className="page column">
    <time>{post.date}</time>
    <h1>{post.title}</h1>
    <p className="text-lead">{post.summary}</p>
    <p className="mt-5 text-meta">{post.tags.join(" · ")} {post.project && <Link className="underline" to={projectPath(lang,post.project)}>{post.project}</Link>}</p>
    {post.sections.map(s => <section key={s.id} id={s.id} className="mt-14 flex flex-col gap-5">
      <h2>{s.title}</h2>
      {s.blocks.map((block,i) => <DocBlock key={i} block={block} />)}
    </section>)}
    <nav className="mt-16 grid grid-cols-2 gap-6 border-t border-line pt-6">
      {previous && <Link rel="prev" to={postPath(lang,previous.slug)}>← {previous.title}</Link>}
      {next && <Link className="col-start-2 text-right" rel="next" to={postPath(lang,next.slug)}>{next.title} →</Link>}
    </nav>
  </article>;
}
