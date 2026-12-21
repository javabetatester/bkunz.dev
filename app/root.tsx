import { Link, Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useLocation } from "react-router";
import type { Route } from "./+types/root";
import { COPY, LANG_PATH, langFromPath } from "./content/copy";
import { CollisionProbe } from "./components/dev/CollisionProbe";
import "./app.css";

export function Layout({ children }: { children: React.ReactNode }) {
  const lang = langFromPath(useLocation().pathname);
  return (
    <html suppressHydrationWarning lang={lang === "pt-br" ? "pt-BR" : lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" media="(prefers-color-scheme: light)" content="#f5f5f2" />
        <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0e1116" />
        <script dangerouslySetInnerHTML={{ __html: 'try{const t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}' }} />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <Meta />
        <Links />
      </head>
      <body className="bg-canvas text-fg">
        {children}
        {import.meta.env.DEV ? <CollisionProbe /> : null}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const lang = langFromPath(useLocation().pathname);
  const t = COPY[lang].notFound;
  return <main className="column page">
    <title>{`${t.title} · bkunz.dev`}</title>
    <span className="font-mono">{isRouteErrorResponse(error) ? error.status : 500}</span>
    <h1>{t.title}</h1>
    <svg className="my-8 max-w-full font-mono text-[11px]" width="270" viewBox="0 0 270 62" aria-hidden="true">
      <g fill="currentColor"><text y="17">SDA</text><text y="49">SCL</text></g>
      <g fill="none" stroke="currentColor">
        <path d="M36 6H44V20H68V6H92V20H140V6H164V20H188V6H212V20H236V6H260" />
        <path d={`M36 52H44${"h6v-14h12v14h6".repeat(9)}`} />
      </g>
    </svg>
    <p>{t.body}</p>
    <Link className="inline-flex items-center underline" to={LANG_PATH[lang]}>{t.back}</Link>
  </main>;
}
