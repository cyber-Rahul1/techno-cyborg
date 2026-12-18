import React, { Suspense } from "react";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import ContactInformation from "@/components/ContactInformation";
import { SplitLineReveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us | Discuss Your Project",
  description:
    "Connect with Techno Cyborg Private Limited for software project onboarding and technology consultancy inquiries.",
};

export default function ContactPage() {
  return (
    <div className="bg-white text-black pt-24 sm:pt-36 pb-12 sm:pb-24">
      <div className="w-full px-5 sm:px-8 lg:px-12 space-y-14 sm:space-y-20">
        {/* Page Top Heading */}
        <div className="space-y-8 border-b border-[#E9E9E9] pb-12 sm:pb-16">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
            <span>Inquiry &amp; Onboarding</span>
            <span>(Contact)</span>
          </div>

          <SplitLineReveal
            as="h1"
            immediate
            className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[0.98] max-w-5xl"
            lines={[
              "Let's Discuss Your",
              "Next Project.",
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-sm sm:text-base text-[#595959] leading-relaxed font-normal">
            <p className="lg:col-span-5 text-black font-medium">
              Have a software project in mind? Looking for guidance to get
              started?
            </p>
            <div className="lg:col-span-7 space-y-2">
              <p>
                Techno Cyborg Private Limited is ready to hear about your
                requirements and discuss how our consultancy and project
                onboarding services may support your goals.
              </p>
              <p className="text-black">
                Share your project details with us, and let&apos;s explore the
                next steps together.
              </p>
            </div>
          </div>
        </div>

        {/* Dual Grid: Contact Form (Left) & Official Information (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="text-[#595959] text-sm">
                  Loading inquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
          <div className="lg:col-span-5">
            <ContactInformation />
          </div>
        </div>
      </div>
    </div>
  );
}
