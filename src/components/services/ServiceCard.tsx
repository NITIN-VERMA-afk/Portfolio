"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  scrollRevealAnimate,
  scrollRevealTransition,
  scrollViewport,
} from "@/lib/motion";
import { cardBase, cardGlow, cardHover, iconBox } from "@/lib/section-theme";
import type { ServiceItem } from "./services-data";

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  onLearnMore: (service: ServiceItem) => void;
}

export function ServiceCard({ service, index, onLearnMore }: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={false}
      whileInView={scrollRevealAnimate}
      viewport={scrollViewport}
      transition={scrollRevealTransition(index)}
      whileHover={{ scale: 1.03, y: -8 }}
      className="group relative h-full"
    >
      <div aria-hidden className={cardGlow} />

      <div className={cn(cardBase, cardHover, "flex h-full flex-col p-6")}>
        <div className={cn(iconBox, "mb-5 h-12 w-12 group-hover:rotate-6")}>
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
        </div>

        <h3 className="mb-2 text-lg font-semibold tracking-tight text-white break-words">
          {service.title}
        </h3>

        <p className="mb-6 flex-1 text-sm leading-relaxed text-blue-100/75 break-words">
          {service.description}
        </p>

        <Button
          variant="ghost"
          onClick={() => onLearnMore(service)}
          className="group/btn -ml-2 w-fit px-2 text-blue-100 hover:bg-blue-700/30 hover:text-white"
          aria-label={`Learn more about ${service.title}`}
        >
          Learn More
          <ArrowRight
            className="ml-1.5 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1"
            aria-hidden
          />
        </Button>
      </div>
    </motion.article>
  );
}
