import React from "react";
import { COMPANY_INFO } from "@/lib/data";

export default function ContactInformation() {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
          (Advisory Contact)
        </p>
        <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-black">
          Connect With Our Advisory Team
        </h2>
        <p className="text-sm text-[#595959] leading-relaxed font-normal">
          Techno Cyborg Private Limited is ready to hear about your requirements
          and discuss how our consultancy and project onboarding services may
          support your goals.
        </p>
      </div>

      <div className="border-t border-[#E9E9E9] divide-y divide-[#E9E9E9]">
        <div className="py-5 space-y-1">
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#595959]">
            Official Business Email
          </p>
          <p className="text-base font-medium text-black">
            {COMPANY_INFO.email}
          </p>
          <p className="text-xs text-[#595959]">
            For initial requests, scoping briefs, and corporate inquiries
          </p>
        </div>

        <div className="py-5 space-y-1">
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#595959]">
            Business Contact Number
          </p>
          <p className="text-base font-medium text-black">
            {COMPANY_INFO.phone}
          </p>
          <p className="text-xs text-[#595959]">
            Direct discussions with onboarding specialists
          </p>
        </div>

        <div className="py-5 space-y-1">
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#595959]">
            Registered or Office Address
          </p>
          <p className="text-base font-medium text-black">
            {COMPANY_INFO.address}
          </p>
          <p className="text-xs text-[#595959]">
            Registered corporate entity
          </p>
        </div>
      </div>

      <div className="p-6 sm:p-8 bg-[#F5F5F5] border border-[#E9E9E9] space-y-4">
        <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
          What Happens Next?
        </p>
        <ul className="space-y-2.5 text-xs sm:text-sm text-black">
          <li className="flex items-start gap-3">
            <span className="font-mono text-[11px] text-[#595959] mt-0.5">01</span>
            <span>Structured requirement review by senior technology consultants</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-mono text-[11px] text-[#595959] mt-0.5">02</span>
            <span>Feasibility and preliminary scope alignment session</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="font-mono text-[11px] text-[#595959] mt-0.5">03</span>
            <span>Recommended roadmap, engagement model, and next steps</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
