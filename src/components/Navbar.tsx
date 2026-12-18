"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { NAV_LINKS, COMPANY_INFO } from "@/lib/data";
import { Magnetic } from "@/components/MotionPrimitives";

const FLOW_BEZIER: [number, number, number, number] = [0.62, 0.05, 0.01, 0.99];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const pathname = usePathname();
  const menuOpen = openForPath === pathname;
  const setMenuOpen = (open: boolean) => setOpenForPath(open ? pathname : null);

  useEffect(() => {
    const handleScroll = () => {
      const threshold =
        window.innerWidth >= 1024
          ? window.innerHeight * 1.12
          : window.innerHeight * 0.65;
      setIsScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const showTopLeftBrand = pathname !== "/" || isScrolled;
  const desktopLinks = NAV_LINKS.filter(
    (l) => l.href !== "/" && l.href !== "/contact"
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 mix-blend-difference text-white pointer-events-none">
        <div className="w-full px-5 sm:px-8 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
          {/* Left 50%: Brand Wordmark (hidden at y=0 on Home like Flow, docks on scroll) */}
          <div className="lg:w-1/2 flex items-center">
            <Link
              href="/"
              className={`pointer-events-auto group inline-flex items-baseline gap-3 focus:outline-none transition-all duration-500 ${showTopLeftBrand
                ? "opacity-100 translate-y-0"
                : "opacity-100 lg:opacity-0 lg:-translate-y-2 lg:pointer-events-none"
                }`}
              aria-label={`${COMPANY_INFO.name} Homepage`}
            >
              <span className="font-heading font-bold text-base sm:text-lg tracking-[-0.03em] uppercase">
                TECHNO CYBORG
              </span>
              <span className="hidden sm:inline-block text-xs tracking-normal font-normal opacity-75">
                (Technology Consultancy)
              </span>
            </Link>
          </div>

          {/* Right 50%: Comma-separated links on left edge + CTA/Menu on far right */}
          <div className="pointer-events-auto lg:w-1/2 lg:pl-10 xl:pl-12 flex items-center justify-end lg:justify-between gap-5">
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-6 xl:gap-7 text-[15px] font-medium"
            >
              {desktopLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`whitespace-nowrap transition-opacity duration-300 ${
                      isActive
                        ? "opacity-100 underline underline-offset-4"
                        : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-5 sm:gap-6">
              <div className="hidden sm:block">
                <Magnetic strength={0.22}>
                  <Link
                    href="/contact"
                    className="link-underline text-[15px] font-medium tracking-[-0.01em]"
                  >
                    <span>Discuss Your Project</span>
                  </Link>
                </Magnetic>
              </div>

              <div className="lg:hidden">
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={menuOpen}
                  className="link-underline text-[15px] font-medium cursor-pointer focus:outline-none"
                >
                  Menu
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Full-Screen Monochromatic Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="tc-menu-overlay"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.75, ease: FLOW_BEZIER }}
            className="fixed inset-0 z-[100] bg-black text-white flex flex-col justify-between overflow-y-auto"
          >
            {/* Top Bar */}
            <div className="w-full px-5 sm:px-8 lg:px-10 h-16 sm:h-20 flex items-center justify-between border-b border-white/15 shrink-0">
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="font-heading font-bold text-base sm:text-lg tracking-[-0.03em] uppercase"
              >
                TECHNO CYBORG
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="link-underline text-[15px] font-medium cursor-pointer text-white"
              >
                Close
              </button>
            </div>

            {/* Center Navigation Stack */}
            <div className="w-full px-5 sm:px-8 lg:px-10 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end my-auto">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                  (Navigate)
                </p>
                <ul className="space-y-1 sm:space-y-2">
                  {NAV_LINKS.map((link, idx) => {
                    const isActive = pathname === link.href;
                    return (
                      <li key={link.href} className="overflow-hidden">
                        <motion.div
                          initial={{ y: "100%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "100%" }}
                          transition={{
                            duration: 0.7,
                            delay: 0.12 + idx * 0.05,
                            ease: FLOW_BEZIER,
                          }}
                        >
                          <Link
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="group inline-flex items-baseline gap-4 py-1"
                          >
                            <span className="font-mono text-xs text-neutral-500 group-hover:text-white transition-colors">
                              0{idx + 1}
                            </span>
                            <span
                              className={`font-heading text-3xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] transition-transform duration-500 group-hover:translate-x-3 ${isActive ? "underline underline-offset-8 decoration-2" : ""
                                }`}
                            >
                              {link.name}
                            </span>
                          </Link>
                        </motion.div>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease: FLOW_BEZIER }}
                className="lg:col-span-4 space-y-6 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-10"
              >
                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                    (Entity)
                  </p>
                  <p className="text-sm text-neutral-200 leading-relaxed">
                    {COMPANY_INFO.name}
                  </p>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {COMPANY_INFO.supportingHeadline}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-neutral-400">
                    (Direct Inquiry)
                  </p>
                  <p className="text-sm text-neutral-300">{COMPANY_INFO.email}</p>
                  <p className="text-sm text-neutral-300">{COMPANY_INFO.phone}</p>
                </div>
              </motion.div>
            </div>

            {/* Bottom Bar */}
            <div className="w-full px-5 sm:px-8 lg:px-10 py-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400 shrink-0">
              <span>{COMPANY_INFO.credibilityBadge}</span>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="link-underline text-white text-sm font-medium"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
