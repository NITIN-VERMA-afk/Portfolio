"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  scrollRevealAnimate,
  scrollRevealTransition,
  scrollViewport,
} from "@/lib/motion";
import { cardBase, cardGlow, cardHover, iconBox } from "@/lib/section-theme";
import type { PrimaryStackItem } from "./expertise-data";

interface PrimaryStackCardProps {
  item: PrimaryStackItem;
  index: number;
}

export function PrimaryStackCard({ item, index }: PrimaryStackCardProps) {
  const Icon = item.icon;

  return (
    <motion.div
      initial={false}
      whileInView={scrollRevealAnimate}
      viewport={scrollViewport}
      transition={scrollRevealTransition(index)}
      whileHover={{ scale: 1.03, y: -8 }}
      className="group relative"
    >
      <div aria-hidden className={cardGlow} />

      <div
        className={cn(cardBase, cardHover, "relative flex h-full flex-col p-4 sm:p-5")}
        tabIndex={0}
        role="group"
        aria-label={`${item.name}: ${item.description}`}
      >
        <div className={cn(iconBox, "mb-4 h-11 w-11 group-hover:rotate-6")}>
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </div>

        <h4 className="mb-1.5 text-sm font-semibold text-white break-words">{item.name}</h4>
        <p className="text-xs leading-relaxed text-blue-100/75 break-words">{item.description}</p>

        {item.details && item.details.length > 0 && (
          <div
            className={cn(
              "overflow-hidden rounded-xl border border-blue-400/20 bg-blue-900/60",
              "max-h-0 opacity-0 transition-all duration-300 ease-out",
              "group-hover:max-h-48 group-hover:opacity-100 group-hover:mt-4",
              "group-focus-within:max-h-48 group-focus-within:opacity-100 group-focus-within:mt-4"
            )}
            aria-hidden
          >
            <ul className="space-y-1.5 p-3">
              {item.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-center gap-2 text-xs text-blue-100/90"
                >
                  <Check
                    className="h-3 w-3 shrink-0 text-blue-300"
                    strokeWidth={2.5}
                    aria-hidden
                  />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}
