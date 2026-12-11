import { amityFacts, FACTS_CHECKED_ON, longDate } from "@/content/programmes";
import Image from "next/image";
import CountUp from "./CountUp";
import Icon from "./Icon";

/**
 * "Why Amity" bento. Every figure is Amity's own published claim (see amityFacts); the small
 * interface drawings are illustrations of the feature, not screenshots or real student data.
 */
export default function WhyAmity({ degree }: { degree?: string } = {}) {
  const f = amityFacts;
  return (
    <section className="why" aria-labelledby="why-h" data-reveal>
      <div className="container">
        <div className="why__head">
          <h2 id="why-h" className="sec__h sec__h--light">Why students choose Amity University Online</h2>
          <p>A recognised degree, a full online campus and career help, backed by Amity&rsquo;s {f.years}+ years in education.</p>
        </div>

        <ul className="bento">
          <li className="tile tile--stat">
            <p className="tile__big"><CountUp to={f.learners} suffix="+" /></p>
            <p className="tile__lead">learners study with Amity Online</p>
            <dl className="tile__mini">
              <div><dt>Countries</dt><dd><CountUp to={f.countries} suffix="+" /></dd></div>
              <div><dt>Hiring partners</dt><dd><CountUp to={f.hiringPartners} suffix="+" /></dd></div>
              <div><dt>Years in education</dt><dd><CountUp to={f.years} suffix="+" /></dd></div>
            </dl>
          </li>

          <li className="tile">
            <div className="art art--cert">
              <Image src="/brand/amity-university-online.svg" alt="Amity University Online" width={122} height={40} unoptimized className="cert__amity" />
              <span className="cert__deg" aria-hidden="true">{degree ?? "Online degree programmes"}</span>
              <span className="cert__line" aria-hidden="true" />
              <span className="cert__by">Entitled by</span>
              <Image src="/brand/ugc-logo.png" alt="University Grants Commission" width={364} height={80} unoptimized className="cert__ugc" />
            </div>
            <h3 className="tile__h">A UGC-entitled degree</h3>
            <p>Amity states its online degrees are equivalent to its on-campus degrees.</p>
          </li>

          <li className="tile">
            <div className="art art--chips" aria-hidden="true">
              <span><Icon name="check" size={14} /> WASC, USA</span>
              <span><Icon name="check" size={14} /> QAA, UK</span>
              <span><Icon name="check" size={14} /> WES, Canada and USA</span>
            </div>
            <h3 className="tile__h">Recognised abroad</h3>
            <p>Accredited by WASC and QAA, and recognised by WES for study or work overseas.</p>
          </li>

          <li className="tile">
            <div className="art art--chat" aria-hidden="true">
              <span className="chat__me">Explain working capital simply</span>
              <span className="chat__ai"><b>Prof. AMI</b>It is the money a business has for day-to-day costs…</span>
            </div>
            <h3 className="tile__h">An AI tutor, day and night</h3>
            <p>Ask doubts any time on Prof. AMI, Amity&rsquo;s AI professor.</p>
          </li>

          <li className="tile">
            <div className="art art--sched" aria-hidden="true">
              <span className="sched__row"><b className="sched__live">Live</b> Marketing Management <i>7:00 pm</i></span>
              <span className="sched__row"><b className="sched__rec">Recorded</b> Business Statistics <i>Watch any time</i></span>
            </div>
            <h3 className="tile__h">Live classes, or watch later</h3>
            <p>Lectures, quizzes and proctored exams on one student portal.</p>
          </li>

          <li className="tile tile--wide">
            <div className="tile__split">
              <div>
                <h3 className="tile__h">Career help built in</h3>
                <p>Placement assistance from Amity&rsquo;s career team: an AI resume builder, mock interviews and job matching with {f.hiringPartners}+ hiring partners. Assistance, not a guaranteed job.</p>
              </div>
              <div className="art art--career" aria-hidden="true">
                <span>Resume builder</span>
                <span>Mock interviews</span>
                <span>Job matching</span>
                <span>Career coach</span>
              </div>
            </div>
          </li>

          <li className="tile tile--rank">
            <p className="tile__rank"><span>#</span>{f.qsOnlineMba.rank}</p>
            <h3 className="tile__h">in {f.qsOnlineMba.region} for its online MBA</h3>
            <p>{f.qsOnlineMba.edition}, as stated by Amity.</p>
          </li>
        </ul>

        <p className="why__src">
          Figures as published by Amity on <a href={f.source} rel="noopener" target="_blank">amityonline.com</a>, checked {longDate(FACTS_CHECKED_ON)}. Illustrations show features, not real student data.
        </p>
      </div>
    </section>
  );
}
