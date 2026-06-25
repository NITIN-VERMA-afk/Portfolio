"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  scrollRevealAnimate,
  scrollRevealTransition,
  scrollViewport,
} from "@/lib/motion";
import { cardBase, cardHover, iconBox } from "@/lib/section-theme";
import type { FeatureItem } from "./expertise-data";

interface FeatureCardProps {
  feature: FeatureItem;
  index: number;
}

export function FeatureCard({ feature, index }: FeatureCardProps) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={false}
      whileInView={scrollRevealAnimate}
      viewport={scrollViewport}
      transition={scrollRevealTransition(index)}
      whileHover={{ scale: 1.03, y: -8 }}
      className="group relative"
    >
      <div className={cn(cardBase, cardHover, "relative flex h-full flex-col p-5")}>
        <div className={cn(iconBox, "mb-3 h-10 w-10 group-hover:rotate-6")}>
          <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
        </div>

        <h4 className="mb-1 text-sm font-semibold text-white">{feature.title}</h4>
        <p className="text-xs leading-relaxed text-blue-100/75">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}
