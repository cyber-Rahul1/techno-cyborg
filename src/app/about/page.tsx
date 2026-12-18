import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SplitLineReveal } from "@/components/MotionPrimitives";
import { ScrollReveal, StaggerContainer } from "@/components/ScrollAnimations";
import { CORE_VALUES, COMPANY_INFO } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Techno Cyborg Private Limited, our mission, vision, and core values in software project onboarding and technology consultancy.",
};

export default function AboutPage() {
  return (
    <div className="bg-white text-black pt-28 sm:pt-36">
      {/* Header Introduction */}
      <section className="pb-20 sm:pb-28 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
            <span>Corporate Profile</span>
            <span>(01)</span>
          </div>

          <SplitLineReveal
            as="h1"
            immediate
            className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[0.98] max-w-5xl"
            lines={[
              "About Techno Cyborg",
              "Private Limited.",
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-[#E9E9E9]">
            <div className="lg:col-span-5">
              <p className="font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] leading-snug">
                &ldquo;Techno Cyborg Private Limited is a technology-focused
                consultancy firm committed to simplifying software project
                onboarding and helping clients navigate the evolving digital
                landscape.&rdquo;
              </p>
            </div>

            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-[#595959] leading-relaxed font-normal">
              <p>
                We work to understand our clients&apos; business objectives,
                technical requirements, and project expectations to establish a
                clear foundation for software initiatives. Our approach
                emphasizes structured planning, effective communication,
                requirement analysis, and suitable technology strategies.
              </p>
              <p>
                We believe that successful software projects begin with a
                strong understanding of business needs and a well-defined
                execution plan.
              </p>
              <p>
                By bringing together strategic thinking, technology insights,
                and a commitment to client satisfaction, we aim to help
                businesses make informed decisions and pursue their digital
                goals with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-black text-white py-20 sm:py-28">
        <div className="w-full px-5 sm:px-8 lg:px-12">
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-white/20"
            stagger={0.1}
          >
            <div className="stagger-item p-8 sm:p-12 lg:p-14 border-r border-b border-white/20 space-y-6">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                <span>Direction</span>
                <span>(01)</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                Our Mission
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
                &ldquo;To simplify software project initiation and provide
                practical technology consultancy that helps businesses turn
                their ideas into actionable project plans.&rdquo;
              </p>
            </div>

            <div className="stagger-item p-8 sm:p-12 lg:p-14 border-r border-b border-white/20 space-y-6">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                <span>Horizon</span>
                <span>(02)</span>
              </div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                Our Vision
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
                &ldquo;To become a trusted technology consultancy partner,
                recognized for helping businesses navigate software projects and
                embrace digital opportunities.&rdquo;
              </p>
            </div>
          </StaggerContainer>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 sm:py-28 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-14">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
                Ethos &amp; Standards
              </p>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
                Our Core Values
              </h2>
            </div>
            <p className="text-sm text-[#595959] max-w-md font-normal">
              The foundational principles that guide every client interaction
              and consultancy recommendation.
            </p>
          </ScrollReveal>

          <StaggerContainer
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E9E9E9]"
            stagger={0.08}
          >
            {CORE_VALUES.map((val, idx) => (
              <div
                key={val.title}
                className="stagger-item p-8 sm:p-10 border-r border-b border-[#E9E9E9] space-y-4 hover:bg-black hover:text-white transition-colors duration-500 group"
              >
                <span className="block font-mono text-xs text-[#595959] group-hover:text-neutral-400">
                  (0{idx + 1})
                </span>
                <h3 className="font-heading text-2xl font-semibold tracking-[-0.02em]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#595959] group-hover:text-neutral-300 leading-relaxed font-normal">
                  {val.description}
                </p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-black text-white py-20 sm:py-28">
        <div className="w-full px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
              {COMPANY_INFO.name}
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              Ready to plan your software initiative?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-7 py-4 bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="link-underline text-sm font-medium text-white"
            >
              <span>Explore Services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
