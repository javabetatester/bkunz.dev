import type { Role } from "~/content/experience";

export function WorkTimeline({ roles, more }: { roles: Role[]; more: string }) {
  return (
    <ol className="timeline">
      {roles.map((role) => (
        <li key={role.id} id={role.id}>
          <span className="period">{role.period}</span>
          <h2>{role.org}</h2>
          <p className="text-fg">{role.title}</p>
          <p className="text-meta">{role.stack.join(" · ")}</p>
          <dl className="mt-8 grid gap-6">
            {role.specs.map((spec) => (
              <div key={spec.value}>
                <dt className="spec">{spec.value}</dt>
                <dd>{spec.text}</dd>
              </div>
            ))}
          </dl>
          <details className="mt-6">
            <summary>{more}</summary>
            <ul className="mt-3 grid gap-3 text-muted">
              {[...role.projects, ...role.experience].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ol>
  );
}
