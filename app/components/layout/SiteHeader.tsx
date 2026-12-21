import { useState } from "react";
import { Link } from "react-router";
import { TABS } from "~/content/copy";
import { pagePath } from "~/content/pages";
import { usePage } from "~/content/useCopy";
import { CommandPalette, usePaletteShortcut } from "./CommandPalette";
import { Preferences } from "./Preferences";

export function Navigation() {
  const { lang, copy, tab } = usePage();
  return <nav className="links">
    {TABS.map(t => <Link key={t} aria-current={t === tab ? "page" : undefined} to={pagePath(lang,t)}>{copy.nav[t]}</Link>)}
  </nav>;
}

export function SiteHeader() {
  const { lang, copy } = usePage();
  const [open, setOpen] = useState(false);
  usePaletteShortcut(setOpen);
  return <>
    <header className="column mast">
      <Link className="identity" to={pagePath(lang,"whoami")}>
        <img src="/avatar.webp" alt="" width="36" height="36" className="rounded-full" />
        {copy.hero.name}
      </Link>
      <Navigation />
      <button type="button" className="palette-key" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k" onClick={() => setOpen(true)}>Ctrl K</button>
      <div className="foot-bar"><Preferences /></div>
    </header>
    <CommandPalette open={open} onClose={() => setOpen(false)} />
  </>;
}
