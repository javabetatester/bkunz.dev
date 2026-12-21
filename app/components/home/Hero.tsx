import { usePage } from "~/content/useCopy";
import { ProjectGraph } from "./ProjectGraph";

export function Hero() {
  const { copy: { hero } } = usePage();
  const [start, word, end] = hero.line;
  return <>
    <header className="hero">
    <h1 className="headline"><span className="sr-only">{hero.name} </span>{start}<span className="bubble-word">{word}</span>{end}</h1>
    <p className="roles">{hero.roles.join(" · ")}</p>
    <p>{hero.lead}</p>
    </header>
    <ProjectGraph />
  </>;
}
