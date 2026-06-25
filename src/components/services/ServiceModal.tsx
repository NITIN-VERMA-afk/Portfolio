"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { headingGradient, primaryButton } from "@/lib/section-theme";
import type { ServiceItem } from "./services-data";

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (!service) return;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [service, handleKeyDown]);

  const Icon = service?.icon;

  return (
    <AnimatePresence>
      {service && Icon && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.button
            type="button"
            className="absolute inset-0 bg-blue-950/80 backdrop-blur-sm"
            onClick={onClose}
            aria-label="Close dialog"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className={cn(
              "relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-blue-400/30",
              "bg-blue-900/95 shadow-[0_24px_80px_rgba(0,0,0,0.4)] backdrop-blur-2xl"
            )}
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-gradient-to-br from-blue-400/25 via-blue-500/15 to-blue-700/20 blur-3xl"
            />

            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 h-9 w-9 rounded-full text-blue-200 hover:bg-blue-700/40 hover:text-white"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </Button>

            <div className="relative p-6 sm:p-8">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/30 bg-blue-700/40 text-blue-200">
                <Icon className="h-7 w-7" strokeWidth={1.5} aria-hidden />
              </div>

              <h3
                id="service-modal-title"
                className={cn("mb-4 text-2xl font-semibold tracking-tight", headingGradient)}
              >
                {service.title}
              </h3>

              {service.challenge && (
                <div className="mb-4">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-blue-300">
                    Challenge
                  </p>
                  <p className="text-sm leading-relaxed text-blue-100/90">
                    {service.challenge}
                  </p>
                </div>
              )}

              {service.solution && (
                <div className="mb-6">
                  <p className="mb-1 text-xs font-medium uppercase tracking-wider text-blue-200">
                    Solution
                  </p>
                  <p className="text-sm leading-relaxed text-blue-100/90">
                    {service.solution}
                  </p>
                </div>
              )}

              <div className="mb-8">
                <p className="mb-3 text-xs font-medium uppercase tracking-wider text-blue-200/80">
                  Benefits
                </p>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {service.benefits.map((benefit, index) => (
                    <motion.li
                      key={benefit}
                      className="flex items-center gap-2.5 text-sm text-blue-100/90"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index, duration: 0.3 }}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-blue-200">
                        <Check className="h-3 w-3" strokeWidth={2.5} aria-hidden />
                      </span>
                      {benefit}
                    </motion.li>
                  ))}
                </ul>
              </div>

              <Button asChild className={cn("group w-full", primaryButton)}>
                <a href="#contact" onClick={onClose}>
                  Let&apos;s Build This
                  <ArrowRight
                    className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden
                  />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
