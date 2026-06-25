"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { bodyText, ctaPanel, outlineButton, primaryButton } from "@/lib/section-theme";
import {
  scrollRevealAnimate,
  scrollRevealTransition,
  scrollViewport,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

export function ServicesCta() {
  return (
    <motion.div
      initial={false}
      whileInView={scrollRevealAnimate}
      viewport={scrollViewport}
      transition={scrollRevealTransition(0)}
      className={cn(ctaPanel, "mt-20")}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 via-blue-600/5 to-blue-800/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-blue-400/15 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-blue-700/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <h3 className="mb-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Ready to build something exceptional?
        </h3>
        <p className={cn("mb-8", bodyText)}>
          Whether you&apos;re launching an MVP, scaling an existing product, or
          integrating AI into your business, I&apos;d love to help.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center w-full">
          <Button
            asChild
            className={cn("group w-full px-6 sm:w-auto", primaryButton)}
          >
            <Link href="#contact">
              Start Your Project
              <ArrowRight
                className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className={cn("w-full sm:w-auto", outlineButton)}
          >
            <Link href="#portfolio">View My Work</Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
