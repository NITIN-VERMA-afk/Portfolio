"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  scrollRevealAnimate,
  scrollRevealTransition,
  scrollViewport,
} from "@/lib/motion";
import { cardBase, cardHover } from "@/lib/section-theme";
import type { TechCategory } from "./expertise-data";

interface CategoryCardProps {
  category: TechCategory;
  index: number;
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <motion.div
      initial={false}
      whileInView={scrollRevealAnimate}
      viewport={scrollViewport}
      transition={scrollRevealTransition(index)}
      whileHover={{ scale: 1.02, y: -4 }}
      className="group relative h-full"
    >
      <div className={cn(cardBase, cardHover, "relative flex h-full flex-col p-6")}>
        <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-200">
          {category.title}
        </h4>

        <ul className="flex flex-wrap gap-2" role="list">
          {category.technologies.map((tech) => (
            <li key={tech}>
              <span
                className={cn(
                  "inline-block rounded-lg border border-blue-400/20 bg-blue-700/30 px-3 py-1.5",
                  "text-xs font-medium text-blue-100 transition-colors duration-200",
                  "hover:border-blue-300/40 hover:bg-blue-600/40 hover:text-white"
                )}
              >
                {tech}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
