import type { Metadata } from "next";
import Link from "next/link";
import { counsellor, AMITY_BASE } from "@/content/programmes";

export const metadata: Metadata = { title: "Privacy policy", robots: { index: false, follow: true } };

export default function Privacy() {
  return (
    <main id="main" className="legal container">
      <h1 className="sec-h">Privacy policy</h1>
      <p>This policy covers the admission counselling pages run by {counsellor.company}.</p>
      <h2>What we collect</h2>
      <p>Your name, mobile number, the programme and specialisation you choose, your highest qualification and when you want to start. We also record which advertisement or search brought you here, so we know which advertising works.</p>
      <h2>Why we collect it</h2>
      <p>To call or WhatsApp you about admission counselling for the programme you asked about, and to help you apply. We do not sell your details.</p>
      <h2>Who sees it</h2>
      <p>Our counselling team. When you choose to apply, we share the details needed for your application with the university you apply to. Advertising platforms receive a scrambled (hashed) version of your number only to measure which ads lead to enquiries.</p>
      <h2>How long we keep it</h2>
      <p>Up to 24 months after your last contact with us, unless you ask us to delete it sooner.</p>
      <h2>Your choices</h2>
      <p>Ask us at any time to stop contacting you, to see the details we hold, or to delete them. Reply STOP on WhatsApp or tell your counsellor on the call.</p>
      <p><Link href={AMITY_BASE}>Back to the programme page</Link></p>
    </main>
  );
}
