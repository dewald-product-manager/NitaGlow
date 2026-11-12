import Link from 'next/link';

/** The stage ladder: every Oribi project shown on the same six steps, so the reader sees a method, not a single farm. */
export const stages = [
  { name: 'Identified', note: 'An import gap has been sized.' },
  { name: 'Feasibility', note: 'Technical and financial case being built.' },
  { name: 'In development', note: 'Case complete; regulator, supply, offtake and funding being put in place.' },
  { name: 'Financial close', note: 'Funding and contracts signed.' },
  { name: 'Construction', note: 'Being built.' },
  { name: 'Operating', note: 'Supplying customers.' },
];

export const projects: { stage: number; name: string; note: string; href: string; card?: boolean }[] = [
  { stage: 2, name: 'Potato processing, Namibia', note: 'In development', href: '/projects#potato' },
  { stage: 5, name: 'The Okahandja farm', note: 'Operating since late 2023', href: '/flagship', card: false },
];

export function Pipeline() {
  return (
    <ol className="ladder reveal">
      {stages.map((s, i) => {
        const here = projects.filter((p) => p.stage === i);
        return (
          <li key={s.name} className={here.length ? 'has' : undefined} style={{ '--i': i } as React.CSSProperties}>
            <span className="ld-dot" aria-hidden="true" />
            <span className="ld-n">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.name}</h3>
            <p>{s.note}</p>
            {here.filter((p) => p.card !== false).map((p) => (
              <Link key={p.name} className="ld-proj" href={p.href}>
                <b>{p.name}</b>
                <small>{p.note}</small>
              </Link>
            ))}
          </li>
        );
      })}
    </ol>
  );
}
