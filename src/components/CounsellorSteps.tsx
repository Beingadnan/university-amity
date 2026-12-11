import { counsellor, inr, programmes } from "@/content/programmes";
import Icon from "./Icon";

/**
 * How the counsellor helps: four steps on one line, each with a small drawing of that step.
 * Drawings use real programmes and fees from programmes.ts; nothing shows a real student.
 */
export default function CounsellorSteps() {
  const mba = programmes.find((p) => p.slug === "online-mba");
  const mca = programmes.find((p) => p.slug === "online-mca");

  return (
    <section className="container sec howto" aria-labelledby="hw-h" data-reveal>
      <div className="howto__head">
        <h2 id="hw-h" className="sec__h">How your counsellor helps, step by step</h2>
        <p className="muted">
          Counselling from {counsellor.company} is free. You apply on Amity&rsquo;s official portal and pay your fees to Amity directly.
        </p>
      </div>

      <ol className="howto__steps">
        <li className="hstep">
          <span className="hstep__n" aria-hidden="true">1</span>
          <h3 className="hstep__h">Compare honestly</h3>
          <p>Programmes, fees and payment plans side by side, so you pick on facts.</p>
          <div className="hart" aria-hidden="true">
            {[mba, mca].map((p) =>
              p ? (
                <span key={p.slug} className="hart__row">
                  <b>{p.short}</b>
                  <span>{inr(p.emi.instalment)}/mo</span>
                </span>
              ) : null,
            )}
          </div>
        </li>

        <li className="hstep">
          <span className="hstep__n" aria-hidden="true">2</span>
          <h3 className="hstep__h">Check eligibility</h3>
          <p>We confirm you qualify and check your documents before you apply.</p>
          <div className="hart" aria-hidden="true">
            <span className="hart__check"><Icon name="check" size={14} /> Marksheets</span>
            <span className="hart__check"><Icon name="check" size={14} /> ID proof</span>
            <span className="hart__check"><Icon name="check" size={14} /> Photograph</span>
          </div>
        </li>

        <li className="hstep">
          <span className="hstep__n" aria-hidden="true">3</span>
          <h3 className="hstep__h">Apply on the official portal</h3>
          <p>You apply and pay on Amity&rsquo;s own portal. We guide you through each screen.</p>
          <div className="hart hart--portal" aria-hidden="true">
            <span className="hart__url">amityonline.com</span>
            <span className="hart__done"><Icon name="check" size={14} /> Application submitted</span>
          </div>
        </li>

        <li className="hstep">
          <span className="hstep__n" aria-hidden="true">4</span>
          <h3 className="hstep__h">Stay with you</h3>
          <p>We follow up on your admission until your classes begin.</p>
          <div className="hart hart--msg" aria-hidden="true">
            <span className="hart__bubble">Your login details are ready. Orientation is next.</span>
            <span className="hart__from">Your counsellor</span>
          </div>
        </li>
      </ol>

      <div className="howto__cta">
        <a className="pillbtn pillbtn--gold pillbtn--lg" href="#enquire">
          Talk to a counsellor, free <Icon name="arrow" size={18} />
        </a>
      </div>
    </section>
  );
}
