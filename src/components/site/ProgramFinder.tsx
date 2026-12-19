import Link from "next/link";
import { DEGREES, inr, programmesFor, SHORT, type DegreeKey } from "@/content/site";

/** CollegeSathi-style finder: level picker on the left, degree cards on the right. Radio inputs and CSS, so it works without JavaScript. */
export default function ProgramFinder() {
  const levels = [
    { id: "pg", level: "PG" as const, title: "After graduation", note: "Master's degrees" },
    { id: "ug", level: "UG" as const, title: "After 12th", note: "Bachelor's degrees" },
  ];
  return (
    <div className="finder">
      <div className="finder__side">
        <h3>Programme finder</h3>
        <div className="finder__levels" role="radiogroup" aria-label="Level">
          {levels.map((l, i) => (
            <label key={l.id} className="finder__level">
              <input type="radio" name="finder-level" value={l.id} defaultChecked={i === 0} className={`finder__radio finder__radio--${l.id}`} />
              <span>
                <strong>{l.title}</strong>
                <small>{l.note}</small>
              </span>
            </label>
          ))}
        </div>
        <Link className="btn btn--primary finder__cta" href="/career-counselling">Talk to a counsellor</Link>
      </div>
      {levels.map((l) => (
        <div key={l.id} className={`finder__grid finder__grid--${l.id}`} aria-label={l.title}>
          {DEGREES.filter((d) => d.level === l.level).map((d) => {
            const ps = programmesFor(d.key as DegreeKey);
            const low = ps.find((p) => p.total != null);
            return (
              <article key={d.key} className="fcard">
                <div className="fcard__top">
                  <span className="fcard__tile" aria-hidden="true">{d.short}</span>
                  <div>
                    <h4>Online {d.short}</h4>
                    <p>{ps[0]?.duration ?? ""}</p>
                  </div>
                </div>
                <dl className="fcard__rows">
                  <div><dt>Universities</dt><dd className="num">{ps.length}</dd></div>
                  <div><dt>Lowest total fee</dt><dd className="num">{low ? inr(low.total) : "On request"}</dd></div>
                  <div><dt>Lowest at</dt><dd>{low ? SHORT[low.university] : "–"}</dd></div>
                </dl>
                <Link className="btn btn--small fcard__btn" href={`/courses/${d.key}-online`}>Compare fees<span className="vh"> for Online {d.short}</span></Link>
              </article>
            );
          })}
        </div>
      ))}
    </div>
  );
}
