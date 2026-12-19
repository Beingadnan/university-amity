import Link from "next/link";
import { SITE } from "@/content/site";

export default function CtaBand({ title = "Not sure which degree fits?", text = "Talk it through with a counsellor: eligibility, fees and the next intake. Free, with no obligation to apply." }: { title?: string; text?: string }) {
  return (
    <section className="sec" aria-labelledby="cta-title">
      <div className="wrap">
        <div className="cta">
          <div>
            <h2 id="cta-title">{title}</h2>
            <p>{text}</p>
          </div>
          <div className="cta__actions">
            <Link className="btn btn--primary" href="/career-counselling">Book free counselling</Link>
            <a className="btn btn--on-band" href={`https://wa.me/${SITE.phone}`}>WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
