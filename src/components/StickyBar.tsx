import { counsellor } from "@/content/programmes";
import Icon from "./Icon";

/** Floating call and WhatsApp buttons (shown once numbers are set) and a mobile enquiry bar. */
export default function StickyBar({ message }: { message: string }) {
  const tel = counsellor.phone ? `tel:+${counsellor.phone}` : "";
  const wa = counsellor.whatsapp ? `https://wa.me/${counsellor.whatsapp}?text=${encodeURIComponent(message)}` : "";
  return (
    <>
      {(tel || wa) && (
        <div className="float">
          {wa && <a className="float__btn float__btn--wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><Icon name="whatsapp" size={24} /></a>}
          {tel && <a className="float__btn float__btn--tel" href={tel} aria-label="Call a counsellor"><Icon name="phone" size={22} /></a>}
        </div>
      )}
      <div className="stickybar" role="region" aria-label="Quick actions">
        {tel && <a className="pillbtn pillbtn--line" href={tel}>Call</a>}
        {wa && <a className="pillbtn pillbtn--line" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
        <a className="pillbtn pillbtn--gold" href="#enquire">Get free counselling</a>
      </div>
    </>
  );
}
