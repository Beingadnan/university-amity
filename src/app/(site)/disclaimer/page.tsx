import type { Metadata } from "next";
import TextPage from "@/components/site/TextPage";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Disclaimer", description: "Who Success Mentorix is, what we do and do not do, and how to check university information.", alternates: { canonical: "/disclaimer" } };

export default function Page() {
  return (
    <TextPage
      slug="disclaimer"
      title="Disclaimer"
      updated="16 December 2026"
      sections={[
        { h: "Who we are", p: [SITE.statement] },
        { h: "What we are not", p: ["Success Mentorix is not a university, college, admission authority, examination body or accreditation agency. We do not grant degrees, admissions or approvals, and we do not decide eligibility, fees, scholarships or results. Those decisions belong to each university."] },
        { h: "Fees and payments", p: ["We do not charge students for counselling or application help. Programme fees are paid directly to the university through its official admission channel. Never pay a programme fee to any individual or account that claims to act for Success Mentorix; report it to us at once.", SITE.howPaid] },
        { h: "Accuracy of information", p: [`Fees, accreditation and programme details on this website are taken from each university's published information and were last checked on ${SITE.feesCheckedOn}. Universities change fees, programmes and rules each session, so confirm every detail on the university's official website before you apply or pay.`] },
        { h: "Names and trademarks", p: ["University names are used only to identify the programmes we give information about. They belong to their owners. Use of a name does not mean that the university endorses or is affiliated with Success Mentorix."] },
        { h: "No guarantee", p: ["We do not guarantee admission, scholarships, placements, salaries or any other outcome."] },
        { h: "Contact", p: [`${SITE.legalName}, ${SITE.registeredOffice}. Email ${SITE.email}. CIN ${SITE.cin}. GSTIN ${SITE.gstin}.`] },
      ]}
    />
  );
}
