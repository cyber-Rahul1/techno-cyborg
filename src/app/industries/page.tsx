import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SplitLineReveal } from "@/components/MotionPrimitives";
import { ScrollReveal, StaggerContainer } from "@/components/ScrollAnimations";
import { AUDIENCE_CATEGORIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Who We Work With",
  description:
    "Discover how Techno Cyborg Private Limited supports startups, small & medium businesses, corporate organizations, and product teams.",
};

export default function IndustriesPage() {
  return (
    <div className="bg-white text-black pt-28 sm:pt-36">
      {/* Header */}
      <section className="pb-16 sm:pb-24 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-10">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
            <span>Client Segments</span>
            <span>(01 — 04)</span>
          </div>

          <SplitLineReveal
            as="h1"
            immediate
            className="font-heading text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.035em] leading-[0.98] max-w-5xl"
            lines={[
              "Supporting Businesses at",
              "Every Stage of Their",
              "Technology Journey.",
            ]}
          />

          <p className="text-base sm:text-lg text-[#595959] max-w-2xl leading-relaxed font-normal">
            Whether organizing an initial software product vision or structuring
            planning support for enterprise software initiatives, we provide
            targeted consultancy tailored to your organizational maturity.
          </p>
        </div>
      </section>

      {/* 4 Audience Hairline Grid */}
      <section className="border-b border-[#E9E9E9]">
        <div className="w-full">
          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 border-l border-[#E9E9E9]"
            stagger={0.1}
          >
            {AUDIENCE_CATEGORIES.map((cat, index) => (
              <div
                key={cat.id}
                className="stagger-item group p-8 sm:p-12 lg:p-14 border-r border-b border-[#E9E9E9] flex flex-col justify-between gap-8 hover:bg-black hover:text-white transition-colors duration-500"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959] group-hover:text-neutral-400">
                    <span>{cat.badge}</span>
                    <span>(0{index + 1})</span>
                  </div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em]">
                    {cat.title}
                  </h2>

                  <p className="text-sm sm:text-base text-[#595959] group-hover:text-neutral-300 leading-relaxed font-normal">
                    &ldquo;{cat.description}&rdquo;
                  </p>

                  <div className="space-y-2.5 pt-5 border-t border-[#E9E9E9] group-hover:border-white/20">
                    <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#595959] group-hover:text-neutral-400">
                      Consultancy Focus Areas
                    </p>
                    <ul className="space-y-2 text-xs sm:text-sm">
                      {cat.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono text-[11px] opacity-60 mt-0.5">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E9E9E9] group-hover:border-white/20">
                  <Link
                    href={`/contact?segment=${encodeURIComponent(cat.title)}`}
                    className="link-underline text-xs sm:text-sm font-medium"
                  >
                    <span>Discuss Support for {cat.title}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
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
              Start Today
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em]">
              Find Clarity for Your Software Initiative
            </h2>
            <p className="text-sm text-neutral-400 font-normal">
              Connect with our consultants to examine feasibility, roadmap
              requirements, and team coordination models.
            </p>
          </div>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-7 py-4 bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors shrink-0"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
