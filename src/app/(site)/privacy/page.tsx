import type { Metadata } from "next";
import TextPage from "@/components/site/TextPage";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Privacy policy", description: "What Success Mentorix collects when you enquire, how it is used and your rights.", alternates: { canonical: "/privacy" } };

export default function Page() {
  return (
    <TextPage
      slug="privacy"
      title="Privacy policy"
      updated="16 December 2026"
      sections={[
        { h: "What we collect", list: ["Your name and mobile number, and an email address if you give one.", "The programme and university you are interested in, and anything you write in a message.", "Where you came from (for example an advert or search), the page you used and basic technical details your browser sends."] },
        { h: "How we use it", list: ["To call, WhatsApp or email you about your enquiry.", "To send your enquiry to our education partner and, when you decide to apply, to the university you choose, so they can process your application.", "To measure which pages and adverts lead to enquiries.", "To meet legal obligations."] },
        { h: "Who we share it with", p: ["We share your details only with our education partner and the university you are applying to, for your enquiry and admission. We do not sell or rent your information. We may disclose it where the law requires."] },
        { h: "How long we keep it", p: ["We keep enquiry details while we are helping you and for a reasonable period afterwards for our records, then delete them."] },
        { h: "Cookies and measurement", p: ["The site uses a few cookies and similar storage to remember your compare list and to measure enquiries from adverts. You can block cookies in your browser; the site still works."] },
        { h: "Your rights", list: ["Ask what we hold about you.", "Ask us to correct or delete it.", "Withdraw consent and stop calls or messages at any time."] },
        { h: "Contact", p: [`Write to ${SITE.email} or call +${SITE.phone}. ${SITE.legalName}, ${SITE.registeredOffice}.`] },
      ]}
    />
  );
}
