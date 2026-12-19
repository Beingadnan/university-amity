import type { Metadata } from "next";
import { Suspense } from "react";
import ConversionPing from "@/components/ConversionPing";
import ThanksBody from "@/components/ThanksBody";

export const metadata: Metadata = { title: "Request received", robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <main id="main" className="thanks">
      <ConversionPing />
      <Suspense fallback={<div className="thanks__box"><div className="thanks__top"><h1 className="thanks__h">Request received</h1></div></div>}>
        <ThanksBody />
      </Suspense>
    </main>
  );
}
