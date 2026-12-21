import { usePage } from "~/content/useCopy";

export function Hero() {
  const { copy: { hero } } = usePage();
  const { first, before, under, between, word, after } = hero.line;
  return <header className="hero">
    <h1 className="headline">
      <span className="sr-only">{hero.name} </span>
      {first} <span className="headline-end">{before}<span className="underlined">{under}
        <svg viewBox="0 0 320 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M4 11C80 3 210 0 314 4C319 5 320 13 315 15C215 10 95 13 7 20C1 20 0 12 4 11Z" />
        </svg>
      </span>{between}<span className="bubble-word">{word}</span>{after}</span>
    </h1>
    <p className="roles">{hero.roles.join(" · ")}</p>
    <p>{hero.lead}</p>
  </header>;
}
