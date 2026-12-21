import { usePage } from "~/content/useCopy";

export function Hero() {
  const { copy: { hero } } = usePage();
  const { first, before, under, between, word, after } = hero.line;
  return <header className="hero">
    <h1 className="headline">
      <span className="sr-only">{hero.name} </span>
      {first} <span className="headline-end">{before}<span className="underlined">{under}</span>{between}<span className="bubble-word">{word}</span>{after}</span>
    </h1>
    <p className="roles">{hero.roles.join(" · ")}</p>
    <p>{hero.lead}</p>
  </header>;
}
