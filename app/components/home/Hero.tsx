import { usePage } from "~/content/useCopy";

const critical = "M16 94C112 94 112 130 208 130S336 130 432 130S528 94 624 94";

export function Hero() {
  const { copy: { hero } } = usePage();
  const [start, word, end] = hero.line;
  return <>
    <header className="hero">
    <h1 className="headline"><span className="sr-only">{hero.name} </span>{start}<span className="bubble-word">{word}</span>{end}</h1>
    <p className="roles">{hero.roles.join(" · ")}</p>
    <p>{hero.lead}</p>
    </header>
    <svg className="graph" viewBox="0 0 640 208" role="img" aria-label={hero.graph}>
      <g fill="none" stroke="var(--color-line-strong)">
        <path d="M16 94C112 94 112 22 208 22C472 22 536 22 624 94" />
        <path d="M208 130C320 130 320 72 432 72C528 72 528 94 624 94" />
        <path d="M208 130C320 130 320 188 432 188C528 188 528 94 624 94" />
        <path d={critical} stroke="currentColor" strokeWidth="1.5" />
      </g>
      <circle className="runner" r="3" fill="currentColor">
        <animateMotion path={critical} dur="5s" repeatCount="indefinite" calcMode="spline"
          keyPoints="0;1" keyTimes="0;1" keySplines=".42 0 .58 1" />
      </circle>
      <g stroke="currentColor" strokeWidth="1.25" fill="var(--color-canvas)">
        <circle cx="208" cy="22" r="4" />
        <circle cx="432" cy="72" r="4" />
        <circle cx="432" cy="188" r="4" />
        <circle cx="16" cy="94" r="4" fill="currentColor" />
        <circle cx="208" cy="130" r="4" fill="currentColor" />
        <circle cx="432" cy="130" r="4" fill="currentColor" />
        <circle cx="624" cy="94" r="4" fill="var(--color-bubble)" />
      </g>
    </svg>
  </>;
}
