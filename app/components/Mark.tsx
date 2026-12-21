import type { Product } from "~/content/products";

const paths = {
  vxc: "M0 0h5l3 3.2L11 0h5L8 7.4zM0 16h5l3-3.2 3 3.2h5L8 8.6z",
  vtc: "M0 0h16v4H0zM0 6h4v10H0zM6 6h4v10H6zM12 6h4v10h-4z",
  shinsoku: "M5.5 0H16l-1.5 4H4zM3.3 6h10.4l-1.5 4H1.8zM1.5 12H7l-1.5 4H0z",
  mitoshi: "M0 16V9.6h4V16zM6 16V4.8h4V16zM12 16V0h4V16z",
};

export function Mark({ slug, size }: { slug: Product["slug"]; size: number }) {
  return <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d={paths[slug]} />
  </svg>;
}
