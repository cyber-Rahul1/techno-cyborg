import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  id: string;
  number: string;
  title: string;
  description: string;
  activities?: string[];
  icon?: string;
  isDetailed?: boolean;
}

export default function ServiceCard({
  id,
  number,
  title,
  description,
  activities,
  isDetailed = false,
}: ServiceCardProps) {
  return (
    <div
      id={id}
      className={cn(
        "group relative bg-white text-black p-7 sm:p-10 border-r border-b border-[#E9E9E9] transition-colors duration-500 hover:bg-black hover:text-white flex flex-col justify-between gap-8",
        isDetailed ? "scroll-mt-24" : ""
      )}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between text-xs font-mono uppercase tracking-[0.14em] text-[#595959] group-hover:text-neutral-400">
          <span>SERVICE</span>
          <span>({number})</span>
        </div>

        <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-[-0.025em]">
          {title}
        </h3>

        <p className="text-sm text-[#595959] group-hover:text-neutral-300 leading-relaxed font-normal">
          {description}
        </p>

        {activities && activities.length > 0 && (
          <div className="pt-5 border-t border-[#E9E9E9] group-hover:border-white/20 space-y-2.5">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#595959] group-hover:text-neutral-400">
              Key Activities
            </p>
            <ul className="space-y-1.5">
              {activities.map((act, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <span className="font-mono text-[11px] opacity-50 mt-0.5">—</span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-[#E9E9E9] group-hover:border-white/20 flex items-center justify-between">
        {isDetailed ? (
          <Link
            href={`/contact?service=${encodeURIComponent(title)}`}
            className="link-underline text-xs sm:text-sm font-medium"
          >
            <span>Discuss This Service</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            href={`/services#${id}`}
            className="link-underline text-xs sm:text-sm font-medium"
          >
            <span>Learn More</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
