import { spi, tracePath, uart } from "~/lib/bitbang";
import { usePage } from "~/content/useCopy";

const frame = spi("bkunz");

export function Divider({ id }: { id: string }) {
  const levels = uart(id);
  return <svg aria-hidden="true" className="divider" viewBox={`0 -1 ${levels.length} 8`} preserveAspectRatio="none">
    <path d={tracePath(levels,1,6)} />
  </svg>;
}

export function Hero() {
  const { copy: { hero } } = usePage();
  const [start, word, end] = hero.line;
  return <div className="column">
    <h1 className="headline"><span className="sr-only">{hero.name} </span>{start}<span className="bubble-word">{word}</span>{end}</h1>
    <p className="roles">{hero.roles.join(" · ")}</p>
    <p>{hero.lead}</p>
    <figure className="wave">
      <div aria-hidden="true">{(["cs","sck","mosi"] as const).map(key =>
        <div className="signal" key={key}>
          {key.toUpperCase()}
          <svg viewBox="0 -1 86 16" preserveAspectRatio="none">
            <path d={tracePath(frame[key],1,14)} />
          </svg>
        </div>
      )}</div>
      <div className="bytes">
        {frame.bytes.map(b => <span key={b.from} tabIndex={0} style={{gridColumn:`${b.from+1} / ${b.to+1}`}}>
          {b.hex} · {b.char}
        </span>)}
      </div>
      <figcaption>{hero.wave}</figcaption>
    </figure>
  </div>;
}
