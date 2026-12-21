import { Link, useParams } from "react-router";
import { LANGS, LANG_LABEL, LINKS } from "~/content/copy";
import { pagePath, postPath, projectPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";
import { Navigation } from "./SiteHeader";

function toggleTheme() {
  const root = document.documentElement;
  const theme = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch { return; }
}

export function SocialLinks() {
  return <div className="links">{LINKS.map(link => <a key={link.id} href={link.href}>{link.short}</a>)}</div>;
}

export function SiteFooter() {
  const { lang, copy, tab } = usePage();
  const { slug } = useParams();
  return <footer className="column">
    <Navigation />
    <SocialLinks />
    <div className="links">
      {LANGS.map(l => <Link key={l} lang={l} aria-current={l === lang ? "true" : undefined}
        to={slug && tab === "posts" ? postPath(l,slug) : slug && tab === "projects" ? projectPath(l,slug) : pagePath(l,tab)}>
        {LANG_LABEL[l]}
      </Link>)}
      <button type="button" onClick={toggleTheme}>{copy.theme.label} · <span className="to-light">{copy.theme.light}</span><span className="to-dark">{copy.theme.dark}</span></button>
    </div>
    <p>{copy.footer}</p>
  </footer>;
}
