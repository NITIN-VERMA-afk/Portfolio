"use client";

import { motion } from "framer-motion";
import { headerVariants, scrollViewport } from "@/lib/motion";

interface SectionTitleProps {
  title: string;
  className?: string;
}

export function SectionTitle({ title, className }: SectionTitleProps) {
  return (
    <motion.h3
      className={className ?? "mb-6 text-lg font-semibold text-white sm:mb-8 sm:text-xl"}
      variants={headerVariants}
      initial={false}
      whileInView="visible"
      viewport={scrollViewport}
      custom={0}
    >
      {title}
    </motion.h3>
  );
}
