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
        <meta name="theme-color" content="#ffffff" />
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
  return <main className="column page text-center">
    <title>{`${t.title} · bkunz.dev`}</title>
    <span className="font-mono">{isRouteErrorResponse(error) ? error.status : 500}</span>
    <h1>{t.title}</h1>
    <svg className="mx-auto my-8 max-w-full" width="300" viewBox="0 0 300 80" aria-hidden="true">
      <path d="M8 48C52 48 52 22 96 22S140 56 184 56" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <g stroke="currentColor" strokeWidth="1.25" fill="currentColor">
        <circle cx="8" cy="48" r="4" />
        <circle cx="96" cy="22" r="4" />
        <circle cx="184" cy="56" r="4" />
        <circle cx="292" cy="24" r="4" fill="var(--color-bubble)" />
      </g>
    </svg>
    <p>{t.body}</p>
    <Link className="inline-flex items-center underline" to={LANG_PATH[lang]}>{t.back}</Link>
  </main>;
}
