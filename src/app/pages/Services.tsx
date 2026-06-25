"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ServiceModal } from "@/components/services/ServiceModal";
import { ServicesCta } from "@/components/services/ServicesCta";
import { servicesData, type ServiceItem } from "@/components/services/services-data";
import {
  badgeClass,
  bodyText,
  headingGradient,
  sectionGradients,
  sectionShell,
} from "@/lib/section-theme";
import { headerVariants, scrollViewport } from "@/lib/motion";

const Services = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className={sectionShell}>
      <div aria-hidden className={sectionGradients.top} />
      <div aria-hidden className={sectionGradients.bottom} />
      <div aria-hidden className={sectionGradients.divider} />

      <div className="relative z-10 mx-auto max-w-7xl w-full">
        <motion.header
          className="mx-auto mb-16 max-w-3xl text-center sm:mb-20"
          variants={headerVariants}
          initial={false}
          whileInView="visible"
          viewport={scrollViewport}
          custom={0}
        >
          <span className={`mb-5 ${badgeClass}`}>✨ What I Build</span>

          <h2 className="mb-5 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-white">
            Build Faster.
            <br />
            <span className={headingGradient}>Scale Smarter.</span>
            <br />
            Powered by AI.
          </h2>

          <p className={`mx-auto max-w-2xl ${bodyText}`}>
            I build modern software using Next.js, React, Node.js, AI, and
            Google Cloud—helping startups launch faster and businesses scale with
            confidence.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              onLearnMore={setSelectedService}
            />
          ))}
        </div>

        <ServicesCta />
      </div>

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </section>
  );
};

export default Services;
