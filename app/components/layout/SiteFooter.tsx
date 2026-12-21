import { IconBrandGithub, IconBrandLinkedin, IconBrandX, IconWorld } from "@tabler/icons-react";
import { LINKS } from "~/content/copy";
import { usePage } from "~/content/useCopy";
import { Preferences } from "./Preferences";

const ICONS: Record<string, typeof IconWorld> = { github: IconBrandGithub, linkedin: IconBrandLinkedin, x: IconBrandX };

export function SocialLinks() {
  return <div className="pill-bar">{LINKS.map(link => {
    const Icon = ICONS[link.id] ?? IconWorld;
    return <a key={link.id} href={link.href} aria-label={link.short} title={link.short}><Icon size={22} stroke={1.6} aria-hidden="true" /></a>;
  })}</div>;
}

export function SiteFooter() {
  const { copy } = usePage();
  return <footer className="column">
    <div className="foot-bar">
      <SocialLinks />
      <Preferences />
    </div>
    <p>{copy.footer}</p>
  </footer>;
}
