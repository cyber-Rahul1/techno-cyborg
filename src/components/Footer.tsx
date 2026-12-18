"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS, SERVICES_LIST } from "@/lib/data";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import { Magnetic } from "@/components/MotionPrimitives";

export default function Footer() {
  const currentYear = 2026;
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="bg-white text-black border-t border-[#E9E9E9]">
      <div className="w-full px-5 sm:px-8 lg:px-12 pt-16 sm:pt-24 pb-10">
        {/* Top Row: Oversized Wordmark + CTA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 sm:pb-20 border-b border-[#E9E9E9] items-end">
          <div className="lg:col-span-7">
            <Link
              href="/"
              className="inline-block font-heading font-bold text-3xl sm:text-5xl lg:text-6xl tracking-[-0.04em] uppercase leading-none"
            >
              TECHNO CYBORG
            </Link>
            <p className="text-xs sm:text-sm text-[#595959] mt-3 max-w-md">
              {COMPANY_INFO.supportingHeadline}
            </p>
          </div>

          <div className="lg:col-span-5 lg:text-right space-y-3">
            <p className="font-heading text-2xl sm:text-3xl font-medium tracking-[-0.025em]">
              Ready to structure your initiative?
            </p>
            <div>
              <Magnetic strength={0.2}>
                <Link
                  href="/contact"
                  className="link-underline text-base sm:text-lg font-medium"
                >
                  <span>Get in touch</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Middle 3-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 sm:py-16 border-b border-[#E9E9E9]">
          {/* Column 1: Navigate */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#595959]">
              (Navigate)
            </p>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:opacity-60 transition-opacity"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#595959]">
              (Services)
            </p>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="hover:opacity-60 transition-opacity"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Official Contact */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#595959]">
              (Official Contact)
            </p>
            <div className="space-y-2.5 text-sm text-black">
              <p>{COMPANY_INFO.name}</p>
              <p className="text-[#595959]">{COMPANY_INFO.email}</p>
              <p className="text-[#595959]">{COMPANY_INFO.phone}</p>
              <p className="text-[#595959]">{COMPANY_INFO.address}</p>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#595959]">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-black transition-colors"
            >
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-black transition-colors">
              Terms and Conditions
            </Link>
            <button
              type="button"
              onClick={() => scrollTo(0, { duration: 1.2 })}
              className="inline-flex items-center gap-1 text-black font-medium hover:opacity-60 transition-opacity cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
