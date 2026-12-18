"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const FLOW_EASE = "cubic-bezier(0.62, 0.05, 0.01, 0.99)";

interface SplitLineRevealProps {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  immediate?: boolean;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}

export function SplitLineReveal({
  lines,
  className = "",
  lineClassName = "",
  delay = 0,
  duration = 1.15,
  stagger = 0.07,
  immediate = false,
  as: Tag = "div",
}: SplitLineRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const inners = el.querySelectorAll<HTMLElement>(".tc-line-inner");
    if (!inners.length) return;

    if (prefersReducedMotion) {
      gsap.set(inners, { yPercent: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        duration,
        delay,
        stagger,
        ease: "power4.out",
      };

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
          once: true,
        };
      }

      gsap.fromTo(inners, { yPercent: 105 }, animConfig);
    }, el);

    return () => ctx.revert();
  }, [delay, duration, stagger, immediate]);

  return (
    <Tag ref={rootRef as React.RefObject<never>} className={className}>
      {lines.map((line, i) => (
        <span key={i} className={`line-mask ${lineClassName}`}>
          <span className="line-inner tc-line-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}

interface CurtainRevealProps {
  children: React.ReactNode;
  className?: string;
  curtainColor?: "black" | "white";
  delay?: number;
  immediate?: boolean;
}

export function CurtainReveal({
  children,
  className = "",
  curtainColor = "black",
  delay = 0,
  immediate = false,
}: CurtainRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const curtain = el.querySelector<HTMLElement>(".tc-curtain");
    const inner = el.querySelector<HTMLElement>(".tc-curtain-inner");
    if (!curtain || !inner) return;

    if (prefersReducedMotion) {
      gsap.set(curtain, { scaleY: 0 });
      gsap.set(inner, { scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        delay,
        ...(immediate
          ? {}
          : {
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                toggleActions: "play none none none",
                once: true,
              },
            }),
      });

      tl.fromTo(
        curtain,
        { scaleY: 1, transformOrigin: "top center" },
        { scaleY: 0, duration: 1.25, ease: "power4.inOut" }
      ).fromTo(
        inner,
        { scale: 1.12 },
        { scale: 1, duration: 1.35, ease: "power3.out" },
        0
      );
    }, el);

    return () => ctx.revert();
  }, [delay, immediate]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`}>
      <div className="tc-curtain-inner w-full h-full">{children}</div>
      <div
        aria-hidden="true"
        className={`tc-curtain absolute inset-0 z-10 pointer-events-none ${
          curtainColor === "black" ? "bg-black" : "bg-white"
        }`}
      />
    </div>
  );
}

interface MagneticProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({
  children,
  className = "",
  strength = 0.28,
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || window.innerWidth <= 1024) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - rect.left - rect.width / 2;
      const relY = e.clientY - rect.top - rect.height / 2;
      gsap.to(el, {
        x: relX * strength,
        y: relY * strength,
        duration: 0.45,
        ease: "power3.out",
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 1.1,
        ease: "expo.out",
      });
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={`inline-block ${className}`}>
      {children}
    </div>
  );
}
