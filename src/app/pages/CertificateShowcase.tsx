"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  Pause,
  Play,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Certificate {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  provider: string;
  completedDate: string;
  duration?: string;
}

const categoryBadgeColors: Record<string, string> = {
  "Full Stack": "bg-blue-600",
  DSA: "bg-violet-600",
  DevOps: "bg-orange-600",
  "Gen AI": "bg-emerald-600",
  "System Design": "bg-indigo-600",
  Creative: "bg-pink-600",
};

const providerBadgeColors: Record<string, string> = {
  Udemy: "bg-violet-600 text-white",
  "General Assembly": "bg-red-600 text-white",
};

const CertificateShowcase = () => {
  const certificates: Certificate[] = [
    {
      id: 1,
      title: "Software Architecture & Design of Modern Large Scale Systems",
      description:
        "Large-scale system architecture, distributed systems design, and modern software engineering patterns",
      image: "img/software architecture.png",
      category: "System Design",
      provider: "Udemy",
      completedDate: "Feb 2026",
    },
    {
      id: 2,
      title: "System Design Masterclass",
      description:
        "Scalable system design, load balancing, caching, databases, and interview preparation",
      image: "img/syustem design.png",
      category: "System Design",
      provider: "Udemy",
      completedDate: "Sep 2025",
    },
    {
      id: 3,
      title: "Adobe AI Creative Skills for Creatives",
      description:
        "Adobe Creative Cloud and AI-powered creative workflows with Illustrator and related tools",
      image:
        "https://api.badgr.io/public/assertions/qMUVOzRoTy-7eayBhjm5gw/image",
      category: "Creative",
      provider: "General Assembly",
      completedDate: "Sep 2025",
    },
    {
      id: 4,
      title: "Langchain – Develop LLM Powered Applications with Langchain",
      description:
        "Building LLM-powered apps with LangChain, OpenAI, and vector databases",
      image: "img/Langchain.png",
      category: "Gen AI",
      provider: "Udemy",
      completedDate: "Jun 2025",
      duration: "12 hours",
    },
    {
      id: 5,
      title: "Devops Beginners to Advanced With Projects",
      description:
        "CI/CD pipelines, Docker, Kubernetes, Jenkins, Linux, YAML, and cloud deployment",
      image: "img/devops.png",
      category: "DevOps",
      provider: "Udemy",
      completedDate: "Feb 2025",
      duration: "55 hours",
    },
    {
      id: 6,
      title: "JavaScript Algorithms and Data Structures Masterclass",
      description:
        "Algorithm design, problem solving patterns, and coding interview preparation",
      image: "img/dsamasterclass.png",
      category: "DSA",
      provider: "Udemy",
      completedDate: "Oct 2024",
      duration: "22 hours",
    },
    {
      id: 7,
      title: "The Complete 2023 Web Development Bootcamp",
      description:
        "Full stack web development with HTML5, CSS3, JavaScript, Node, React, MongoDB, and more",
      image: "img/web dev bootcamp.png",
      category: "Full Stack",
      provider: "Udemy",
      completedDate: "Sep 2023",
      duration: "63 hours",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  useEffect(() => {
    if (!isAutoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlay, certificates.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % certificates.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const toggleAutoPlay = () => {
    setIsAutoPlay(!isAutoPlay);
  };

  const openModal = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
  };

  const closeModal = () => {
    setSelectedCertificate(null);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distance = touchStart - touchEnd;
    if (distance > 50) nextSlide();
    if (distance < -50) prevSlide();
  };

  return (
    <section id="Certificates" className="w-full bg-slate-900">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Header */}
        <header className="mb-10 text-center sm:mb-12 md:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-blue-500/30 px-4 py-1.5 text-xs font-medium tracking-widest text-blue-100 uppercase">
            <Award className="h-3.5 w-3.5" aria-hidden />
            Achievements
          </div>
          <h2 className="mb-3 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Certificates
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-blue-100/80 sm:text-base">
            Professional certifications and completed courses
          </p>
        </header>

        {/* Carousel */}
        <div className="relative px-2 sm:px-10 md:px-14">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous certificate"
            className="absolute left-0 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-blue-700/90 text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-blue-700 hover:shadow-xl sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next certificate"
            className="absolute right-0 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-slate-700/90 text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-110 hover:bg-slate-700 hover:shadow-xl sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-800/40 shadow-[0_24px_64px_rgba(0,0,0,0.25)] backdrop-blur-xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              {certificates.map((certificate) => (
                <div
                  key={certificate.id}
                  className="w-full min-w-0 flex-shrink-0"
                >
                  <div className="flex flex-col lg:flex-row lg:min-h-[380px]">
                    {/* Left — certificate thumbnail */}
                    <div className="flex items-center justify-center border-b border-white/10 bg-slate-800/20 p-6 sm:p-8 lg:w-[42%] lg:border-b-0 lg:border-r">
                      <div className="group relative w-full max-w-sm">
                        <div
                          className={cn(
                            "relative rotate-[-2deg] transition-transform duration-500 ease-out",
                            "group-hover:rotate-0"
                          )}
                        >
                          <div className="rounded-xl bg-gradient-to-br from-white/90 to-blue-50/80 p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.35)] ring-1 ring-white/60">
                            <div className="relative overflow-hidden rounded-lg border-2 border-amber-100/80 bg-white">
                              <img
                                src={certificate.image}
                                alt={certificate.title}
                                className="h-48 w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-110 sm:h-56 lg:h-64"
                                onClick={() => openModal(certificate)}
                              />
                              <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" />
                              <div
                                className="pointer-events-none absolute inset-0 -translate-x-full skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                                aria-hidden
                              />
                              <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-blue-700 shadow-lg">
                                  <Eye className="h-5 w-5" />
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <span
                          className={cn(
                            "absolute -top-2 left-2 z-10 rounded-full px-2.5 py-0.5 text-xs font-semibold text-white shadow-md",
                            categoryBadgeColors[certificate.category] ??
                              "bg-blue-600"
                          )}
                        >
                          {certificate.category}
                        </span>
                      </div>
                    </div>

                    {/* Right — details */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8 lg:p-10">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={cn(
                              "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
                              providerBadgeColors[certificate.provider] ??
                                "bg-violet-600 text-white"
                            )}
                          >
                            {certificate.provider}
                          </span>
                          <button
                            type="button"
                            onClick={toggleAutoPlay}
                            aria-label={
                              isAutoPlay
                                ? "Pause slideshow"
                                : "Play slideshow"
                            }
                            className={cn(
                              "ml-auto inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200",
                              isAutoPlay
                                ? "border-white/20 bg-blue-700/50 text-blue-100 hover:bg-blue-700"
                                : "border-white/20 bg-blue-800/40 text-blue-200 hover:bg-blue-700/60"
                            )}
                          >
                            {isAutoPlay ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </button>
                        </div>

                        <h3 className="text-xl font-bold leading-tight text-white break-words sm:text-2xl">
                          {certificate.title}
                        </h3>

                        <p className="text-sm leading-relaxed text-blue-100/70 break-words sm:text-base">
                          {certificate.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-1">
                          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-blue-700/40 px-3 py-1.5 text-xs text-blue-100 sm:text-sm">
                            <Calendar
                              className="h-3.5 w-3.5 shrink-0 text-blue-300"
                              aria-hidden
                            />
                            <span className="text-blue-300/80">Completed:</span>
                            <span className="font-semibold text-white">
                              {certificate.completedDate}
                            </span>
                          </span>
                          {certificate.duration && (
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-blue-700/40 px-3 py-1.5 text-xs text-blue-100 sm:text-sm">
                              <Clock
                                className="h-3.5 w-3.5 shrink-0 text-blue-300"
                                aria-hidden
                              />
                              <span className="text-blue-300/80">Duration:</span>
                              <span className="font-semibold text-white">
                                {certificate.duration}
                              </span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <motion.button
                          type="button"
                          onClick={() => openModal(certificate)}
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.98 }}
                          className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-900/30 transition-colors duration-200 hover:bg-violet-500 sm:px-6 sm:py-3 sm:text-base"
                        >
                          <Eye className="h-4 w-4" aria-hidden />
                          View
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress pills */}
            <div className="flex items-center justify-center gap-2 border-t border-white/10 px-6 py-4">
              {certificates.map((cert, index) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to certificate ${index + 1}`}
                  aria-current={index === currentIndex ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    index === currentIndex
                      ? "w-8 bg-white shadow-[0_0_12px_rgba(255,255,255,0.4)]"
                      : "w-2 bg-white/35 hover:bg-white/55"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <div className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-2xl">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 rounded-full bg-blue-700 p-2 shadow-lg transition-colors hover:bg-blue-600 sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5 text-white sm:h-6 sm:w-6" />
            </button>

            <div className="p-4 sm:p-6">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="mx-auto max-h-[70vh] w-full rounded-lg object-contain"
              />

              <div className="mt-4 text-center sm:mt-6">
                <h3
                  id="certificate-modal-title"
                  className="mb-2 text-lg font-bold text-white break-words sm:text-2xl"
                >
                  {selectedCertificate.title}
                </h3>
                <p className="text-sm text-blue-100/80 break-words sm:text-base">
                  {selectedCertificate.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificateShowcase;
