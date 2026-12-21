import { usePage } from "~/content/useCopy";

export function Hero() {
  const { copy: { hero } } = usePage();
  const { first, before, under, between, word, after } = hero.line;
  return <header className="hero">
    <h1 className="headline">
      <span className="sr-only">{hero.name} </span>
      {first} <span className="headline-end">{before}<span className="underlined">{under}
        <svg viewBox="0 0 320 20" preserveAspectRatio="none" aria-hidden="true">
          <path d="M3 15C70 5 190 1 317 9C318 10 317 11.500 315 11.500C200 5.500 85 9 5 17C2 17.500 1 16 3 15Z" />
        </svg>
      </span>{between}<span className="bubble-word">{word}</span>{after}</span>
    </h1>
    <p className="roles">{hero.roles.join(" · ")}</p>
    <p>{hero.lead}</p>
  </header>;
}
