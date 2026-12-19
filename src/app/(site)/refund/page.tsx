import type { Metadata } from "next";
import TextPage from "@/components/site/TextPage";
import { SITE } from "@/content/site";

export const metadata: Metadata = { title: "Refund policy", description: "Success Mentorix charges students nothing; programme fee refunds follow each university's own policy.", alternates: { canonical: "/refund" } };

export default function Page() {
  return (
    <TextPage
      slug="refund"
      title="Refund policy"
      updated="16 December 2026"
      sections={[
        { h: "We charge students nothing", p: ["Counselling and application help from Success Mentorix are free, so there is nothing to refund from us. If anyone asks you to pay Success Mentorix, do not pay and tell us."] },
        { h: "Programme fee refunds", p: ["Programme, registration and examination fees are paid to the university, and refunds follow that university's own refund policy and the UGC's rules. Read the policy on the university's official website before you pay."] },
        { h: "Help with a refund request", p: [`If you need help understanding a university's refund process, write to ${SITE.email} with your name, mobile number, university and programme, and we will point you to the right contact.`] },
      ]}
    />
  );
}
