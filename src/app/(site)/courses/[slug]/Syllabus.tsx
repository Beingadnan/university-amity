import type { Term } from "@/content/site";

export default function Syllabus({ terms }: { terms: Term[] }) {
  return (
    <div className="terms">
      {terms.map((t) => (
        <div key={t.term}>
          <h3>{t.term}</h3>
          <ul>
            {t.subjects.map((s) => (
              <li key={s.name}><span>{s.name}</span>{s.credits != null && <span className="card__meta num">{s.credits} credits</span>}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
