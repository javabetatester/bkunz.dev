export type OrgLink = { name: string; href: string; image?: string };

/** Logo and links of each organisation in the career, keyed by role id. */
export const ORGS: Record<string, { logo?: string; links: OrgLink[] } | undefined> = {
  versatile: {
    logo: "/logos/versatile.svg",
    links: [
      { name: "vxc", href: "https://vxc.versatile.sh", image: "/orgs/vxc-link.webp" },
      { name: "mitoshi", href: "https://mitoshi.versatile.sh", image: "/orgs/mitoshi-link.webp" },
    ],
  },
  meucontrole: { logo: "/orgs/meucontrole.webp", links: [{ name: "meucontrole.ai", href: "https://meucontrole.ai", image: "/orgs/meucontrole-link.webp" }] },
  lello: { logo: "/orgs/lello.webp", links: [{ name: "lellocondominios.com.br", href: "https://www.lellocondominios.com.br" }] },
  hypixel: { logo: "/orgs/hypixel.webp", links: [{ name: "Hytale", href: "https://hytale.com", image: "/orgs/hytale-link.webp" }] },
  craftlandia: { logo: "/orgs/craftlandia.webp", links: [{ name: "craftlandia.com.br", href: "https://craftlandia.com.br", image: "/orgs/craftlandia-link.webp" }] },
  splora: { logo: "/orgs/splora.webp", links: [{ name: "LinkedIn", href: "https://www.linkedin.com/company/71650200/" }] },
};
