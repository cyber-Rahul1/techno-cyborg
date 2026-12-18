import React from "react";
import type { Metadata } from "next";
import { COMPANY_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and conditions for consulting engagements and website usage at ${COMPANY_INFO.name}.`,
};

export default function TermsPage() {
  const currentYear = "2026";

  return (
    <div className="bg-white text-black pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <div className="border-b border-[#E9E9E9] pb-8 space-y-3">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
            Legal &amp; Compliance
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-black">
            Terms and Conditions
          </h1>
          <p className="text-xs font-mono text-[#595959]">
            Effective Date: January {currentYear} | Applicable to {COMPANY_INFO.name}
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-[#333333] font-normal">
          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-black">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using this website, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you should discontinue use of this site immediately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-black">
              2. Nature of Services
            </h2>
            <p>
              {COMPANY_INFO.name} specializes in software project onboarding, requirement gathering, development team coordination, and technology consultancy. The materials and information provided on this website are for general informational purposes and do not constitute a formal binding service contract. Formal engagements are governed by separate, mutually executed Master Services Agreements or Statements of Work.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-black">
              3. Intellectual Property
            </h2>
            <p>
              All content on this website, including texts, visual designs, icons, logos, brand elements, and underlying code, is the property of {COMPANY_INFO.name} and protected by applicable copyright and intellectual property laws. Unauthorized reproduction or distribution is strictly prohibited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-black">
              4. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p>
              While we strive to keep all information on this site accurate and up to date, {COMPANY_INFO.name} provides the site &ldquo;as is&rdquo; without warranties of any kind. Under no circumstances shall {COMPANY_INFO.name} be liable for any direct, indirect, or consequential damages resulting from the use or inability to use this website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-black">
              5. Governing Law
            </h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the applicable laws of the jurisdiction where {COMPANY_INFO.name} is incorporated.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading text-xl font-bold text-black">
              6. Inquiries
            </h2>
            <div className="p-5 bg-[#F5F5F5] border border-[#E9E9E9] text-xs font-mono text-black space-y-1.5">
              <p>Corporate: {COMPANY_INFO.name}</p>
              <p>Email: {COMPANY_INFO.email}</p>
              <p>Address: {COMPANY_INFO.address}</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
