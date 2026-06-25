"use client";

import { motion } from "framer-motion";
import { Telescope } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  scrollRevealAnimate,
  scrollRevealTransition,
  scrollViewport,
} from "@/lib/motion";
import { ctaPanel, iconBox } from "@/lib/section-theme";
import { exploringBadges } from "./expertise-data";

export function ExploringSection() {
  return (
    <motion.div
      initial={false}
      whileInView={scrollRevealAnimate}
      viewport={scrollViewport}
      transition={scrollRevealTransition(0)}
      className={cn(ctaPanel, "p-6 sm:p-8")}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-blue-700/10"
      />

      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
        <div className="flex shrink-0 items-center gap-3">
          <div className={cn(iconBox, "h-10 w-10")}>
            <Telescope className="h-5 w-5" strokeWidth={1.75} aria-hidden />
          </div>
          <h3 className="text-lg font-semibold text-white">Currently Exploring</h3>
        </div>

        <ul className="flex flex-wrap gap-2 flex-1" role="list" aria-label="Technologies currently exploring">
          {exploringBadges.map((badge) => (
            <li key={badge}>
              <motion.span
                whileHover={{ scale: 1.06, y: -2 }}
                className={cn(
                  "inline-block cursor-default rounded-full border border-blue-400/25 bg-blue-700/30 px-4 py-1.5",
                  "text-xs font-medium text-blue-100 transition-all duration-200",
                  "hover:border-blue-300/40 hover:bg-blue-600/40 hover:text-white",
                  "hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
                )}
              >
                {badge}
              </motion.span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
