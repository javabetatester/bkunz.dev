import { SESSIONS, type Role } from "~/content/experience";

export function WorkTimeline({ roles }: { roles: Role[] }) {
  return <ol className="timeline">{roles.map(role =>
    <li key={role.id} id={role.id}>
      <span className="period">{role.period}</span>
      <h2>{role.org}</h2>
      <p className="text-fg">{role.title}</p>
      <p className="my-4 text-meta">{role.stack.join(" · ")}</p>
      {SESSIONS.map(s => s === "specs" ?
        role.specs.map(spec => <p key={spec.value}><span className="font-mono text-fg">{spec.value}</span> {spec.text}</p>) :
        role[s].map(item => <p key={item}>{item}</p>)
      )}
    </li>
  )}</ol>;
}
