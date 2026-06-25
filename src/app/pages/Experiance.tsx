"use client";

import { ExpertiseHeader } from "@/components/expertise/ExpertiseHeader";
import { StatCard } from "@/components/expertise/StatCard";
import { PrimaryStackCard } from "@/components/expertise/PrimaryStackCard";
import { CategoryCard } from "@/components/expertise/CategoryCard";
import { FeatureCard } from "@/components/expertise/FeatureCard";
import { ExploringSection } from "@/components/expertise/ExploringSection";
import { SectionTitle } from "@/components/expertise/SectionTitle";
import {
  statsData,
  primaryStackData,
  techCategories,
  featureItems,
} from "@/components/expertise/expertise-data";
import { sectionGradients, sectionShell } from "@/lib/section-theme";

const Experience = () => {
  return (
    <section
      id="experience"
      className={sectionShell}
      aria-labelledby="expertise-heading"
    >
      <div aria-hidden className={sectionGradients.top} />
      <div aria-hidden className={sectionGradients.bottom} />

      <div className="relative z-10 mx-auto max-w-7xl w-full">
        <ExpertiseHeader />

        <div
          className="mb-16 flex flex-wrap justify-center gap-4 sm:gap-8 lg:mb-20"
          role="list"
          aria-label="Professional statistics"
        >
          {statsData.map((stat, index) => (
            <StatCard key={stat.id} stat={stat} index={index} />
          ))}
        </div>

        <SectionTitle title="Primary Stack" />
        <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 lg:mb-20">
          {primaryStackData.map((item, index) => (
            <PrimaryStackCard key={item.id} item={item} index={index} />
          ))}
        </div>

        <SectionTitle title="Technology Categories" />
        <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mb-20 lg:gap-6">
          {techCategories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <SectionTitle title="What I Build" />
        <div className="mb-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:mb-20">
          {featureItems.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        <ExploringSection />
      </div>
    </section>
  );
};

export default Experience;
