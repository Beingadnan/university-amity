import type { Metadata } from "next";
import TextPage from "@/components/site/TextPage";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Terms of use", description: "Terms for using the Success Mentorix website and counselling service.", alternates: { canonical: "/terms" } };

export default function Page() {
  return (
    <TextPage
      slug="terms"
      title="Terms of use"
      updated="16 December 2026"
      sections={[
        { h: "Our service", p: ["Success Mentorix gives free information and counselling about online degree programmes. We are an independent company and not the official website of any university. Admissions, fees, eligibility and results are decided by the university."] },
        { h: "No fees from students", p: ["We never charge students for counselling or application help, and we never collect programme fees. You pay the university directly through its official admission channel."] },
        { h: "Information on this site", p: ["We take care to publish accurate figures from each university's published information, but they can change. Check them on the university's official website before applying or paying."] },
        { h: "No guarantee", p: ["We do not guarantee admission, scholarships, placements or salaries."] },
        { h: "Contact by us", p: ["When you send an enquiry you agree that we may call, WhatsApp or email you about it. You can ask us to stop at any time."] },
        { h: "Your responsibilities", list: ["Give accurate information about yourself and your qualifications.", "Use the site lawfully and do not disrupt it."] },
        { h: "Liability", p: ["The site is provided as it is. We are not liable for indirect or consequential loss arising from its use."] },
        { h: "Changes and law", p: ["We may update these terms; the date above shows the latest version. These terms are governed by the laws of India."] },
        { h: "Contact", p: [`${SITE.legalName}, ${SITE.registeredOffice}. ${SITE.email}.`] },
      ]}
    />
  );
}
