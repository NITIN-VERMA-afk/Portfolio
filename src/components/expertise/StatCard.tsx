"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  scrollRevealAnimate,
  scrollRevealTransition,
  scrollViewport,
} from "@/lib/motion";
import { cardBase, cardGlow, cardHover, iconBox } from "@/lib/section-theme";
import { useCountUp } from "./useCountUp";
import type { StatItem } from "./expertise-data";

interface StatCardProps {
  stat: StatItem;
  index: number;
}

export function StatCard({ stat, index }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "80px" });
  const count = useCountUp(stat.value ?? 0, isInView && stat.value !== null);
  const Icon = stat.icon;

  return (
    <motion.div
      ref={ref}
      initial={false}
      whileInView={scrollRevealAnimate}
      viewport={scrollViewport}
      transition={scrollRevealTransition(index)}
      whileHover={{ scale: 1.03, y: -8 }}
      className="group relative w-full sm:w-[calc(50%-1rem)] lg:w-[calc(25%-1.5rem)] sm:max-w-xs lg:max-w-[280px]"
    >
      <div aria-hidden className={cardGlow} />

      <div
        className={cn(
          cardBase,
          cardHover,
          "relative flex flex-col items-center p-6 text-center"
        )}
      >
        <div className={cn(iconBox, "mb-4 h-11 w-11 group-hover:rotate-6")}>
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </div>

        <p
          className="mb-1 text-3xl font-semibold tracking-tight text-white"
          aria-label={
            stat.displayText
              ? stat.displayText
              : `${stat.value}${stat.suffix} ${stat.label}`
          }
        >
          {stat.displayText ?? (
            <>
              {count}
              <span className="text-blue-300">{stat.suffix}</span>
              {stat.unit && (
                <span className="ml-1 text-lg text-blue-100/80">{stat.unit}</span>
              )}
            </>
          )}
        </p>

        <p className="text-xs font-medium uppercase tracking-wider text-blue-200/60 sm:text-sm">
          {stat.label}
        </p>
      </div>
    </motion.div>
  );
}
