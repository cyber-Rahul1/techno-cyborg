import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { SplitLineReveal } from "@/components/MotionPrimitives";
import { ScrollReveal, StaggerContainer } from "@/components/ScrollAnimations";
import { SERVICES_LIST } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive technology consultancy and software project onboarding services provided by Techno Cyborg Private Limited.",
};

export default function ServicesPage() {
  return (
    <div className="bg-white text-black pt-28 sm:pt-36">
      {/* Header */}
      <section className="pb-16 sm:pb-24 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
            <span>Consultancy Offerings</span>
            <span>(01 — 0{SERVICES_LIST.length})</span>
          </div>

          <SplitLineReveal
            as="h1"
            immediate
            className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[0.98] max-w-5xl"
            lines={[
              "Our Technology",
              "Consultancy Services.",
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 border-t border-[#E9E9E9] items-start">
            <p className="lg:col-span-6 text-base sm:text-lg text-[#333333] leading-relaxed font-normal">
              From initial project discussions to implementation planning, we
              provide structured guidance throughout your software project
              journey.
            </p>
            <p className="lg:col-span-6 text-xs sm:text-sm text-[#595959] bg-[#F5F5F5] border border-[#E9E9E9] p-4 font-normal">
              All services represent strategic consultancy, requirement
              gathering, and project coordination support.
            </p>
          </div>
        </div>
      </section>

      {/* Services Hairline Grid */}
      <section className="border-b border-[#E9E9E9]">
        <div className="w-full">
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-[#E9E9E9]"
            stagger={0.08}
          >
            {SERVICES_LIST.map((service) => (
              <div key={service.id} className="stagger-item flex">
                <ServiceCard
                  id={service.id}
                  number={service.number}
                  title={service.title}
                  description={service.description}
                  activities={service.activities}
                  isDetailed={true}
                />
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-black text-white py-20 sm:py-28">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
              Tailored Engagement
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              Need Guidance Tailored to Your Specific Initiative?
            </h2>
            <p className="text-sm text-neutral-400 font-normal">
              Contact us to discuss your project parameters, technology
              expectations, and onboarding requirements.
            </p>
          </div>

          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors shrink-0"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
