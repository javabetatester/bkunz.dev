import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { Link, useParams } from "react-router";
import { IconBrandGithub, IconBrandLinkedin, IconBrandX, IconMoon, IconSun, IconWorld } from "@tabler/icons-react";
import { LANGS, LANG_LABEL, LINKS } from "~/content/copy";
import { pagePath, postPath, projectPath } from "~/content/pages";
import { usePage } from "~/content/useCopy";

const ICONS: Record<string, typeof IconWorld> = { github: IconBrandGithub, linkedin: IconBrandLinkedin, x: IconBrandX };

function applyTheme() {
  const root = document.documentElement;
  const theme = getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try { localStorage.setItem("theme", theme); } catch { return; }
}

function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return applyTheme();
  const box = event.currentTarget.getBoundingClientRect();
  const x = event.detail ? event.clientX : box.left + box.width / 2;
  const y = event.detail ? event.clientY : box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const iris = [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`];
  void document.startViewTransition(() => flushSync(applyTheme)).ready.then(
    () => document.documentElement.animate({ clipPath: iris }, { duration: 450, easing: "cubic-bezier(.4,0,.2,1)", pseudoElement: "::view-transition-new(root)" }),
    () => undefined,
  );
}

export function SocialLinks() {
  return <div className="pill-bar">{LINKS.map(link => {
    const Icon = ICONS[link.id] ?? IconWorld;
    return <a key={link.id} href={link.href} aria-label={link.short} title={link.short}><Icon size={22} stroke={1.6} aria-hidden="true" /></a>;
  })}</div>;
}

export function SiteFooter() {
  const { lang, copy, tab } = usePage();
  const { slug } = useParams();
  return <footer className="column">
    <div className="foot-bar">
      <SocialLinks />
      <div className="pill-slider">
        <span className="pill-thumb" style={{ translate: `${LANGS.indexOf(lang) * 100}% 0` }} />
        {LANGS.map(l => <Link key={l} lang={l} aria-current={l === lang ? "true" : undefined} preventScrollReset
          to={slug && tab === "posts" ? postPath(l,slug) : slug && tab === "projects" ? projectPath(l,slug) : pagePath(l,tab)}>
          {LANG_LABEL[l]}
        </Link>)}
      </div>
      <button type="button" className="pill-slider theme-slider" onClick={toggleTheme} aria-label={copy.theme.label} title={copy.theme.label}>
        <span className="pill-thumb" />
        <span><IconSun size={20} stroke={1.6} aria-hidden="true" /></span>
        <span><IconMoon size={20} stroke={1.6} aria-hidden="true" /></span>
      </button>
    </div>
    <p>{copy.footer}</p>
  </footer>;
}
