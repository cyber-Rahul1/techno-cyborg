"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import AbstractEcosystemVisual from "@/components/AbstractEcosystemVisual";
import {
  SplitLineReveal,
  Magnetic,
} from "@/components/MotionPrimitives";
import { ScrollReveal, StaggerContainer } from "@/components/ScrollAnimations";
import {
  COMPANY_INFO,
  SERVICES_LIST,
  WHY_CHOOSE_US,
  PROCESS_STAGES,
  AUDIENCE_CATEGORIES,
} from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const servicePanelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const stairMidRef = useRef<HTMLDivElement>(null);
  const stairBotRef = useRef<HTMLDivElement>(null);
  const mobileStairMidRef = useRef<HTMLDivElement>(null);
  const mobileStairBotRef = useRef<HTMLDivElement>(null);
  const [heroVideoStage, setHeroVideoStage] = useState(0);
  const desktopStepRef = useRef<HTMLDivElement>(null);
  const mobileStepRef = useRef<HTMLDivElement>(null);
  const mobileDescBlackRef = useRef<HTMLDivElement>(null);
  const heroRightRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const wordmarkTextRef = useRef<HTMLParagraphElement>(null);

  // Sync sticky left panel with scrolling right-side service panels on desktop
  useEffect(() => {
    const panels = servicePanelRefs.current.filter(Boolean) as HTMLDivElement[];
    if (!panels.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-service-idx"));
            if (!Number.isNaN(idx)) {
              setActiveServiceIdx(idx);
            }
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    panels.forEach((p) => observer.observe(p));
    return () => observer.disconnect();
  }, []);

  // Flow-style scroll choreography: bottom two stairs expand to 50% width,
  // wordmark scales down into the right column, and right copy settles into 100vh
  useEffect(() => {
    const wrap = heroWrapRef.current;
    const stairMid = stairMidRef.current;
    const stairBot = stairBotRef.current;
    const heroRight = heroRightRef.current;
    const wordmark = marqueeRef.current;
    const wordmarkText = wordmarkTextRef.current;
    if (!wrap || !stairMid || !stairBot || !heroRight || !wordmark || !wordmarkText) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      // On-enter / reload staircase carve-in (uses scaleX so ScrollTrigger xPercent/left never conflicts)
      if (window.scrollY < 40) {
        gsap.fromTo(
          [stairMid, stairBot],
          { scaleX: 0, transformOrigin: "right center" },
          {
            scaleX: 1,
            duration: 1.15,
            stagger: 0.12,
            delay: 0.2,
            ease: "power4.out",
          }
        );
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });

      // Middle & bottom stairs expand from 35% / 16% to match the top 50% stair
      tl.fromTo(stairMid, { xPercent: 0 }, { xPercent: 105, ease: "none" }, 0)
        .fromTo(stairBot, { left: "16%" }, { left: "50%", ease: "none" }, 0)
        // Right-side copy settles downward to balance the full-height right 50% column
        .fromTo(heroRight, { y: 0 }, { y: 48, ease: "none" }, 0)
        // Wordmark shifts right into the 50% column and scales proportionally without jumping
        .fromTo(
          wordmark,
          { left: "16%", y: 0 },
          { left: "50%", y: -16, ease: "none" },
          0
        )
        .fromTo(
          wordmarkText,
          { scaleX: 1, scaleY: 1.72, transformOrigin: "left bottom" },
          {
            scaleX: 0.52,
            scaleY: 0.9,
            transformOrigin: "left bottom",
            ease: "none",
          },
          0
        );
    });

    mm.add("(max-width: 1023px)", () => {
      const mMid = mobileStairMidRef.current;
      const mBot = mobileStairBotRef.current;
      const mDescBlack = mobileDescBlackRef.current;
      if (!mMid || !mBot) return;

      // On-enter / reload staircase carve-in for mobile
      if (window.scrollY < 40) {
        gsap.fromTo(
          [mMid, mBot],
          { scaleX: 0, transformOrigin: "right center" },
          {
            scaleX: 1,
            duration: 1.05,
            stagger: 0.12,
            delay: 0.18,
            ease: "power4.out",
          }
        );
        if (mDescBlack) {
          gsap.fromTo(
            mDescBlack,
            { opacity: 0 },
            { opacity: 1, duration: 0.65, delay: 0.55, ease: "power2.out" }
          );
        }
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });

      tl.fromTo(mMid, { xPercent: 0 }, { xPercent: 100, ease: "none" }, 0)
        .fromTo(mBot, { xPercent: 0 }, { xPercent: 100, ease: "none" }, 0)
        .fromTo(
          wordmarkText,
          { scaleX: 1, scaleY: 1, transformOrigin: "left bottom" },
          {
            scaleX: () => {
              if (!wordmark.clientWidth || !wordmarkText.offsetWidth) return 1.25;
              const style = getComputedStyle(wordmark);
              const innerWidth =
                wordmark.clientWidth -
                parseFloat(style.paddingLeft) -
                parseFloat(style.paddingRight);
              return innerWidth / wordmarkText.offsetWidth;
            },
            scaleY: 1.95,
            transformOrigin: "left bottom",
            ease: "none",
          },
          0
        );

      if (mDescBlack) {
        tl.fromTo(
          mDescBlack,
          { clipPath: "inset(0px 0px 0px 0%)" },
          { clipPath: "inset(0px 0px 0px 100%)", ease: "none" },
          0
        );
      }
    });

    return () => mm.revert();
  }, []);

  // Smooth enter animation for stage number and label when the active hero video changes
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const targets = [desktopStepRef.current, mobileStepRef.current].filter(
      Boolean
    ) as HTMLDivElement[];

    targets.forEach((container) => {
      const items = container.children;
      if (!items.length) return;
      gsap.fromTo(
        items,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    });
  }, [heroVideoStage]);

  const activeService = SERVICES_LIST[activeServiceIdx] || SERVICES_LIST[0];

  return (
    <div className="bg-white text-black">
      {/* =================================================================== */}
      {/* SECTION 1: HERO (Flow-inspired Full-Height Inverted Stairs + Scroll) */}
      {/* =================================================================== */}
      <section
        ref={heroWrapRef}
        className="relative w-full h-[175vh] lg:h-[210vh] border-b border-[#E9E9E9] bg-white"
      >
        {/* Sticky 100svh Stage (pinned on both mobile & desktop until staircase closes) */}
        <div className="sticky top-0 w-full min-h-[100svh] lg:h-screen lg:min-h-[680px] flex flex-col justify-between lg:block overflow-hidden bg-white">
          <div className="flex flex-col lg:contents">
            {/* Left 50% Full-Height Dark Architectural Visual */}
            <div className="relative w-full h-[440px] sm:h-[520px] lg:absolute lg:inset-y-0 lg:left-0 lg:w-1/2 lg:h-full z-0 overflow-hidden">
              <div className="w-full h-full">
                <AbstractEcosystemVisual onStageChange={setHeroVideoStage} />
              </div>

              {/* Mobile Inverted Stairs White Cutout Steps (close on scroll) */}
              <div
                ref={mobileStairMidRef}
                aria-hidden="true"
                className="lg:hidden absolute bottom-[25%] right-0 w-[32%] h-[25%] bg-white z-20 pointer-events-none will-change-transform"
              >
                <div ref={mobileStepRef} className="overflow-hidden pt-2.5 pl-3 pr-2">
                  <span className="block font-mono text-[11px] text-black">
                    ({String(heroVideoStage + 1).padStart(2, "0")})
                  </span>
                  <span className="block mt-1 text-[10px] leading-tight font-medium text-neutral-500">
                    {PROCESS_STAGES[heroVideoStage]?.name}
                  </span>
                </div>
              </div>

              {/* Mobile Staircase Descriptor: White base layer (visible over expanding dark video) */}
              <div className="lg:hidden absolute bottom-0 right-0 w-[64%] h-[25%] z-10 flex flex-col justify-center px-4 sm:px-6 pointer-events-none">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-4 text-[11px] sm:text-xs font-medium text-white leading-snug">
                  <p>
                    Strategic
                    <br />
                    technology consultancy
                  </p>
                  <p>
                    + Software Project
                    <br />
                    Onboarding Partner
                  </p>
                </div>
              </div>

              {/* Sliding White Bottom Stair (extends 1px below to prevent subpixel video leakage) */}
              <div
                ref={mobileStairBotRef}
                aria-hidden="true"
                className="lg:hidden absolute -bottom-px right-0 w-[64%] h-[calc(25%+1px)] bg-white z-20 pointer-events-none will-change-transform"
              />

              {/* Mobile Staircase Descriptor: Black top layer (clipped in lockstep with white stair) */}
              <div
                ref={mobileDescBlackRef}
                aria-hidden="true"
                className="lg:hidden absolute bottom-0 right-0 w-[64%] h-[25%] z-30 flex flex-col justify-center px-4 sm:px-6 pointer-events-none"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-4 text-[11px] sm:text-xs font-medium text-black leading-snug">
                  <p>
                    Strategic
                    <br />
                    technology consultancy
                  </p>
                  <p>
                    + Software Project
                    <br />
                    Onboarding Partner
                  </p>
                </div>
              </div>
            </div>

            {/* Inverted Stairs White Cutout Steps (expand left dark stairs to 50% on scroll) */}
            <div
              ref={stairMidRef}
              aria-hidden="true"
              className="hidden lg:block absolute top-[34%] left-[35%] w-[15.2%] h-[35%] bg-white z-10 pointer-events-none will-change-transform"
            >
              <div ref={desktopStepRef} className="overflow-hidden pt-3 pl-4 pr-3">
                <span className="block font-mono text-xs text-black">
                  ({String(heroVideoStage + 1).padStart(2, "0")})
                </span>
                <span className="block mt-1.5 text-[11px] leading-snug font-medium text-neutral-500">
                  {PROCESS_STAGES[heroVideoStage]?.name}
                </span>
              </div>
            </div>
            <div
              ref={stairBotRef}
              aria-hidden="true"
              className="hidden lg:block absolute bottom-0 left-[16%] right-0 h-[31.2%] bg-white z-10 pointer-events-none"
            />

            {/* Right 50% Editorial Copy */}
            <div
              ref={heroRightRef}
              className="relative z-30 lg:z-20 lg:ml-[50%] lg:w-1/2 lg:h-[68.8%] bg-white pt-6 lg:pt-28 px-5 sm:px-8 lg:px-12 xl:px-14 pb-6 lg:pb-8 flex flex-col justify-between will-change-transform"
            >
              {/* Desktop Two-column Flow-style descriptor row */}
              <div className="hidden lg:grid grid-cols-2 gap-8 max-w-md text-sm font-medium text-black leading-snug">
                <p>
                  Strategic
                  <br />
                  technology consultancy
                </p>
                <p>
                  + Software Project
                  <br />
                  Onboarding Partner
                </p>
              </div>

              {/* Main Editorial Headline + CTAs */}
              <div className="mt-10 lg:mt-0 space-y-7 max-w-2xl">
                <SplitLineReveal
                  as="h1"
                  immediate
                  className="font-heading text-3xl sm:text-5xl xl:text-[3.5rem] font-medium tracking-[-0.03em] leading-[1.06] text-black"
                  lines={[
                    "Empowering Ideas.",
                    "Enabling Technology.",
                    "Delivering Possibilities.",
                  ]}
                />

                <div className="flex flex-wrap items-center gap-7">
                  <Magnetic strength={0.2}>
                    <Link
                      href="/contact"
                      className="group inline-flex items-center gap-3 px-6 py-3.5 bg-black text-white text-sm font-medium tracking-tight hover:bg-neutral-800 transition-colors"
                    >
                      <span>Get Started</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </Magnetic>

                  <Link
                    href="/services"
                    className="link-underline text-sm font-medium text-black"
                  >
                    <span>Explore Our Services</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Monumental Display Wordmark nested inside the bottom-right stair cutout */}
          <div
            ref={marqueeRef}
            className="relative z-20 lg:absolute lg:bottom-0 lg:left-[16%] lg:right-0 lg:h-[31.2%] px-3 sm:px-6 lg:px-8 pb-0 lg:pb-4 flex items-end pointer-events-none will-change-transform"
          >
            <p
              ref={wordmarkTextRef}
              className="inline-block font-heading font-bold uppercase tracking-[-0.045em] leading-[0.8] text-[clamp(1.85rem,9.8vw,5.2rem)] lg:text-[9.7vw] text-black select-none whitespace-nowrap will-change-transform"
            >
              TECHNO CYBORG
            </p>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 2: EDITORIAL INTRO & 3-COLUMN ABOUT SPLIT                   */}
      {/* =================================================================== */}
      <section className="py-20 sm:py-28 lg:py-36 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-16 sm:space-y-24">
          <SplitLineReveal
            as="h2"
            className="font-heading text-3xl sm:text-5xl lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.0] max-w-5xl"
            lines={[
              "Bridging the gap between",
              "business objectives and",
              "structured technology.",
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-[#E9E9E9]">
            <div className="lg:col-span-4 space-y-2">
              <p className="text-sm font-medium text-black">
                {COMPANY_INFO.name}
              </p>
              <p className="text-xs text-[#595959]">
                {COMPANY_INFO.businessType}
              </p>
            </div>

            <div className="lg:col-span-6 space-y-5 text-base sm:text-lg text-[#333333] leading-relaxed font-normal">
              <ScrollReveal yOffset={20}>
                <p>{COMPANY_INFO.heroDescription}</p>
              </ScrollReveal>
              <ScrollReveal yOffset={20} delay={0.1}>
                <p>{COMPANY_INFO.additionalHeroDescription}</p>
              </ScrollReveal>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="link-underline text-sm font-medium text-black"
                >
                  <span>More about our consultancy</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2 lg:text-right font-mono text-xs text-[#595959]">
              (02)
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 3: STICKY 50/50 SERVICES SHOWCASE                           */}
      {/* =================================================================== */}
      <section id="services" className="border-b border-[#E9E9E9]">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12">
          {/* Left Sticky Pinned White Panel (Desktop) */}
          <div className="lg:col-span-6 lg:sticky lg:top-20 lg:h-[calc(100vh-5rem)] p-6 sm:p-10 lg:p-14 flex flex-col justify-between bg-white border-b lg:border-b-0 lg:border-r border-[#E9E9E9]">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
              <span>Services Showcase</span>
              <span>
                ({activeService.number} / 0{SERVICES_LIST.length})
              </span>
            </div>

            <div className="my-10 lg:my-auto space-y-6">
              <div className="font-heading text-6xl sm:text-7xl lg:text-8xl font-bold tracking-[-0.04em] leading-none text-black">
                {activeService.number}
              </div>

              <h2 className="font-heading text-2xl sm:text-4xl font-semibold tracking-[-0.025em] text-black">
                {activeService.title}
              </h2>

              <p className="text-sm sm:text-base text-[#595959] leading-relaxed max-w-md font-normal">
                {activeService.description}
              </p>

              <ul className="space-y-2 pt-4 border-t border-[#E9E9E9] max-w-md">
                {activeService.activities.slice(0, 4).map((act, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 text-xs sm:text-sm text-black"
                  >
                    <span className="font-mono text-[11px] text-[#595959]">
                      0{i + 1}
                    </span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#E9E9E9]">
              <Link
                href={`/services#${activeService.id}`}
                className="link-underline text-sm font-medium text-black"
              >
                <span>View Service Details</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="text-xs font-mono uppercase tracking-[0.12em] text-[#595959] hover:text-black transition-colors"
              >
                All 0{SERVICES_LIST.length} Services →
              </Link>
            </div>
          </div>

          {/* Right Vertically Scrolling Dark Service Panels */}
          <div className="lg:col-span-6 bg-black text-white divide-y divide-white/15">
            {SERVICES_LIST.map((service, idx) => (
              <div
                key={service.id}
                ref={(el) => {
                  servicePanelRefs.current[idx] = el;
                }}
                data-service-idx={idx}
                className="group relative min-h-[380px] sm:min-h-[460px] lg:min-h-[68vh] p-6 sm:p-10 lg:p-14 flex flex-col justify-between bg-arch-grid-dark hover:bg-neutral-950 transition-colors duration-500"
              >
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400">
                  <span>SERVICE {service.number}</span>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-white opacity-70 group-hover:opacity-100 transition-opacity"
                  >
                    (View)
                  </Link>
                </div>

                <div className="my-auto py-8 space-y-4">
                  <span className="block font-heading text-6xl sm:text-7xl font-bold tracking-[-0.04em] text-white/15 group-hover:text-white/30 transition-colors duration-500">
                    {service.number}
                  </span>
                  <h3 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-white">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-400 max-w-md leading-relaxed font-normal">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/15 flex items-center justify-between">
                  <span className="text-xs text-neutral-400">
                    {service.activities[0]}
                  </span>
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="link-underline text-xs font-medium text-white"
                  >
                    <span>Discuss</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 4: MONUMENTAL CAPABILITY PILLARS                            */}
      {/* =================================================================== */}
      <section className="py-20 sm:py-28 lg:py-36 border-b border-[#E9E9E9] bg-white">
        <div className="w-full px-5 sm:px-8 lg:px-12 text-center space-y-6">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
            Core Focus Areas
          </p>
          <div className="space-y-1 sm:space-y-2">
            {[
              { label: "ONBOARDING", code: "(A)" },
              { label: "STRATEGY", code: "(B)" },
              { label: "COORDINATION", code: "(C)" },
            ].map((item) => (
              <div
                key={item.label}
                className="group flex items-start justify-center gap-2 sm:gap-4"
              >
                <span className="font-heading font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[10vw] sm:text-[8.5vw] lg:text-[7.5rem] text-black transition-opacity duration-500 group-hover:opacity-60">
                  {item.label}
                </span>
                <span className="font-mono text-xs sm:text-base text-[#595959] mt-2 sm:mt-4">
                  {item.code}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 5: OUR PROCESS (Pure Black Editorial Sequence)              */}
      {/* =================================================================== */}
      <section id="process" className="bg-black text-white py-20 sm:py-28 lg:py-36">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                (03) Our Process
              </p>
              <SplitLineReveal
                as="h2"
                className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.0]"
                lines={[
                  "Discover → Analyze → Strategize",
                  "→ Plan → Support.",
                ]}
              />
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/process"
                className="link-underline text-sm font-medium text-white"
              >
                <span>Explore Full Methodology</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <StaggerContainer
            className="border-t border-white/20 divide-y divide-white/20"
            stagger={0.08}
          >
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.stage}
                className="stagger-item group py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:bg-white/[0.03] transition-colors px-2 sm:px-4"
              >
                <div className="lg:col-span-2 font-mono text-xs sm:text-sm text-neutral-400">
                  STAGE {stage.stage}
                </div>

                <div className="lg:col-span-3">
                  <h3 className="font-heading text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white group-hover:translate-x-2 transition-transform duration-500">
                    {stage.name}
                  </h3>
                </div>

                <div className="lg:col-span-4 text-sm sm:text-base text-neutral-300 leading-relaxed font-normal">
                  {stage.description}
                </div>

                <div className="lg:col-span-3 text-xs text-neutral-400 leading-relaxed font-normal">
                  {stage.expectedOutcome}
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 6: WHO WE WORK WITH (2x2 Architectural Grid)                */}
      {/* =================================================================== */}
      <section id="industries" className="bg-white text-black py-20 sm:py-28 lg:py-36 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
                (04) Who We Work With
              </p>
              <SplitLineReveal
                as="h2"
                className="font-heading text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.02]"
                lines={[
                  "Supporting Businesses at Every",
                  "Stage of Their Technology Journey.",
                ]}
              />
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/industries"
                className="link-underline text-sm font-medium text-black"
              >
                <span>View Client Segments</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E9E9E9]"
            stagger={0.08}
          >
            {AUDIENCE_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="stagger-item group p-8 sm:p-10 lg:p-12 border-r border-b border-[#E9E9E9] flex flex-col justify-between gap-8 hover:bg-black hover:text-white transition-colors duration-500"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.12em] text-[#595959] group-hover:text-neutral-400">
                    <span>{cat.badge}</span>
                    <span>(0{idx + 1})</span>
                  </div>

                  <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
                    {cat.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#595959] group-hover:text-neutral-300 leading-relaxed font-normal">
                    {cat.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[#E9E9E9] group-hover:border-white/20 text-xs sm:text-sm">
                    {cat.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono text-[11px] opacity-60 mt-0.5">
                          —
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    href={`/contact?segment=${encodeURIComponent(cat.title)}`}
                    className="link-underline text-sm font-medium"
                  >
                    <span>Discuss Support</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 7: WHY CHOOSE US                                            */}
      {/* =================================================================== */}
      <section className="bg-white text-black py-20 sm:py-28 border-b border-[#E9E9E9]">
        <div className="w-full px-5 sm:px-8 lg:px-12 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#595959]">
                (05) Consultancy Standards
              </p>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                Why Choose Techno Cyborg
              </h2>
            </div>
          </div>

          <StaggerContainer
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E9E9E9]"
            stagger={0.06}
          >
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="stagger-item p-7 sm:p-9 border-r border-b border-[#E9E9E9] space-y-4"
              >
                <span className="block font-mono text-xs text-[#595959]">
                  {item.number}
                </span>
                <h3 className="font-heading text-xl font-semibold tracking-[-0.02em]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#595959] leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* =================================================================== */}
      {/* SECTION 8: CONTACT CULMINATION                                      */}
      {/* =================================================================== */}
      <section className="bg-black text-white py-24 sm:py-32 lg:py-40">
        <div className="w-full px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
              (06) Initiate Discussion
            </p>
            <SplitLineReveal
              as="h2"
              className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.035em] leading-[0.96]"
              lines={[
                "Have a software project",
                "in mind? Let's structure",
                "the next steps together.",
              ]}
            />
          </div>

          <div className="lg:col-span-4 lg:text-right space-y-4">
            <Magnetic strength={0.22}>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
              >
                <span>Start a Project Inquiry</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}
