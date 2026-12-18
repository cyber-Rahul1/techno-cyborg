import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitLineReveal } from "@/components/MotionPrimitives";
import { ScrollReveal, StaggerContainer } from "@/components/ScrollAnimations";
import { PROCESS_STAGES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Process",
  description:
    "Explore the five-stage structured methodology used by Techno Cyborg Private Limited: Discover, Analyze, Strategize, Plan, and Support.",
};

export default function ProcessPage() {
  return (
    <div className="bg-white text-black pt-28 sm:pt-36">
      {/* Header */}
      <section className="pb-16 sm:pb-24 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
            <span>Structured Execution</span>
            <span>(01 — 05)</span>
          </div>

          <SplitLineReveal
            as="h1"
            immediate
            className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[0.98] max-w-5xl"
            lines={[
              "A Clear Path From Idea",
              "to Implementation.",
            ]}
          />

          <p className="text-base sm:text-lg text-[#595959] max-w-2xl leading-relaxed font-normal">
            Every project deserves a structured beginning. We guide
            organizations through a disciplined five-stage onboarding framework:
            Discover, Analyze, Strategize, Plan, and Support.
          </p>
        </div>
      </section>

      {/* Five Stage Detailed Sequence */}
      <section className="bg-black text-white">
        <StaggerContainer
          className="w-full divide-y divide-white/20"
          stagger={0.1}
        >
          {PROCESS_STAGES.map((step) => (
            <div
              key={step.stage}
              className="stagger-item px-5 sm:px-8 lg:px-12 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4 space-y-3">
                <span className="inline-block font-mono text-xs uppercase tracking-[0.14em] text-neutral-400">
                  STAGE {step.stage}
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-white">
                  {step.name}
                </h2>
                <p className="text-sm text-neutral-300 leading-relaxed font-normal">
                  &ldquo;{step.description}&rdquo;
                </p>
              </div>

              <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
                <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                  Key Stage Activities
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-200">
                  {step.activities.map((act, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-[11px] text-neutral-500 mt-0.5">
                        —
                      </span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 space-y-3 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
                <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                  Expected Stage Outcome
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed bg-white/[0.04] p-5 border border-white/15 font-normal">
                  {step.expectedOutcome}
                </p>
              </div>
            </div>
          ))}
        </StaggerContainer>
      </section>

      {/* Final CTA */}
      <section className="bg-white text-black py-20 sm:py-28 border-t border-[#E9E9E9]">
        <ScrollReveal className="w-full px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
              Phase 01
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              Ready to Begin Phase 01: Discover?
            </h2>
            <p className="text-sm text-[#595959] font-normal">
              Let us structure your software project journey with clarity,
              rigor, and technical foresight.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-black text-white text-sm font-medium hover:bg-neutral-800 transition-colors shrink-0"
          >
            <span>Initiate Project Discussions</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
