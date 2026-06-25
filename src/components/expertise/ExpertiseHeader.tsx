"use client";

import { motion } from "framer-motion";
import { badgeClass, bodyText, headingGradient } from "@/lib/section-theme";
import { headerVariants, scrollViewport } from "@/lib/motion";

export function ExpertiseHeader() {
  return (
    <header className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
      <motion.span
        className={`mb-5 ${badgeClass}`}
        variants={headerVariants}
        initial={false}
        whileInView="visible"
        viewport={scrollViewport}
        custom={0}
      >
        💻 Engineering Toolkit
      </motion.span>

      <motion.h2
        id="expertise-heading"
        className="mb-5 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-white"
        variants={headerVariants}
        initial={false}
        whileInView="visible"
        viewport={scrollViewport}
        custom={0.05}
      >
        Technologies I Use to{" "}
        <span className={headingGradient}>Build Modern Products</span>
      </motion.h2>

      <motion.p
        className={`mx-auto max-w-2xl ${bodyText}`}
        variants={headerVariants}
        initial={false}
        whileInView="visible"
        viewport={scrollViewport}
        custom={0.1}
      >
        I build scalable SaaS products, AI-powered applications, cloud
        infrastructure, and high-performance web experiences using modern
        technologies.
      </motion.p>
    </header>
  );
}
