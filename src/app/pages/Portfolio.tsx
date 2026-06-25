"use client"

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, Github, Code, Zap } from "lucide-react";

type ProjectCategory = "SaaS" | "Tool" | "Client" | "Experiment";

interface ProjectData {
  id: number;
  title: string;
  detail: string;
  tech: string;
  img: string;
  project: string;
  github?: string;
  featured?: boolean;
  category?: ProjectCategory;
}

const categoryColors: Record<ProjectCategory, string> = {
  SaaS: "bg-emerald-500/90 text-emerald-900",
  Tool: "bg-violet-500/90 text-violet-900",
  Client: "bg-amber-500/90 text-amber-900",
  Experiment: "bg-slate-500/90 text-slate-900",
};

const ProjectData: ProjectData[] = [
  {
    id: 1,
    title: "NameMyFile",
    detail: "AI file renamer that reads PDFs, images, and text files and suggests clean, descriptive names.",
    tech: "NEXT JS • TAILWIND • TYPESCRIPT • OPENAI",
    img: "/img/namemyfile.png",
    project: "https://www.namemyfile.online/",
    featured: true,
    category: "SaaS",
  },
  {
    id: 2,
    title: "Ecosync",
    detail: "AWS cost optimization & carbon tracking SaaS. Currently in beta.",
    tech: "NEXT JS • TAILWIND • TYPESCRIPT",
    img: "/img/ecosync.png",
    project: "https://ecosync-mu.vercel.app",
    github: "https://github.com/NITIN-VERMA-afk/ecosync",
    featured: true,
    category: "SaaS",
  },
  {
    id: 3,
    title: "pitch-pilot-ai",
    detail: "Let us help you analyze and refine your startup pitch",
    tech: "NEXT JS • TAILWIND • TYPESCRIPT",
    img: "/img/stock.png",
    project: "https://pitch-pilot-ai.vercel.app",
    github: "https://github.com/NITIN-VERMA-afk/PitchPilot-AI",
    featured: true,
    category: "SaaS",
  },
  {
    id: 4,
    title: "stock-scope",
    detail: "analyze us stocks from 1 place",
    tech: "NEXT JS • TAILWIND • TYPESCRIPT",
    img: "/img/ananlyse.png",
    project: "https://stock-scope.vercel.app",
    github: "https://github.com/NITIN-VERMA-afk/StockScope",
    featured: true,
    category: "Tool",
  },
  {
    id: 5,
    title: "jmjStudio",
    detail: "Elegant wedding photography studio website with stunning galleries and booking system.",
    tech: "NEXT JS • FRAMER MOTION • SANITY",
    img: "/img/jmj.png",
    project: "https://jmjstudio.vercel.app",
    github: "https://github.com/NITIN-VERMA-afk/jmjstudio",
    category: "Client",
  },
  {
    id: 8,
    title: "NexaGrowth",
    detail: "Business growth agency site with services, pricing, client stories, and testimonials — built to convert visitors into leads.",
    tech: "NEXT JS • TAILWIND • TYPESCRIPT",
    img: "/img/nexa.png",
    project: "https://nexa-growth-eight.vercel.app/",
    category: "Client",
  },
  {
    id: 9,
    title: "FlowMetrics",
    detail: "Analytics and growth platform landing page with dashboard showcase, pricing tiers, testimonials, and AI-powered business insights.",
    tech: "NEXT JS • TAILWIND • TYPESCRIPT",
    img: "/img/flow.png",
    project: "https://flowmatrix.vercel.app/",
    category: "Client",
  },
  {
    id: 6,
    title: "Pokepedia",
    detail: "A comprehensive Pokémon search app with detailed stats, abilities, and evolution chains.",
    tech: "MERN • REDUX • POKEMON API",
    img: "/img/pokemon.jpg",
    project: "https://pokemon-virid-five.vercel.app",
    github: "https://github.com/NITIN-VERMA-afk/pokemon",
    category: "Experiment",
  },
  {
    id: 7,
    title: "FitQuest",
    detail: "A comprehensive fitness app with workout tracking, nutrition planning, and progress analytics.",
    tech: "MERN • SOCKET.IO • CHART.JS",
    img: "/img/gym.jpg",
    project: "https://github.com/NITIN-VERMA-afk/FitQuest",
    github: "https://github.com/NITIN-VERMA-afk/FitQuest",
    category: "Tool",
  },
];

const Portfolio: React.FC = () => {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      const interval = setInterval(() => {
        paginate(1);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [page, isAutoPlaying]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") paginate(-1);
      else if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const paginate = (newDirection: number) => {
    setPage(([currentPage]) => [currentPage + newDirection, newDirection]);
  };

  const projectIndex = ((page % ProjectData.length) + ProjectData.length) % ProjectData.length;
  const currentProject = ProjectData[projectIndex];

  const variants = {
    enter: () => ({
      opacity: 0,
      scale: 0.96,
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      scale: 1,
    },
    exit: () => ({
      zIndex: 0,
      opacity: 0,
      scale: 0.96,
    }),
  };

  const techStack = currentProject.tech.split(" • ");

  return (
    <div className="min-h-screen bg-blue-600 relative overflow-hidden">
      {/* Animated background elements - Responsive sizes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 sm:-top-40 -right-20 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 sm:-bottom-40 -left-20 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-blue-800/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-96 sm:h-96 bg-blue-300/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <motion.div
        id="portfolio"
        className="relative z-10 pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 sm:px-6 lg:px-8"
        initial={false}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.35 }}
      >
        {/* Header Section - Responsive text sizing */}
        <motion.div
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="text-center mb-12 sm:mb-16"
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-4 px-3 sm:px-4 py-2 bg-blue-800/30 backdrop-blur-sm rounded-full border border-blue-300/30"
            whileHover={{ scale: 1.05 }}
          >
            <Code className="w-4 h-4 sm:w-5 sm:h-5 text-blue-200" />
            <span className="text-blue-100 font-medium text-sm sm:text-base">Featured Work</span>
          </motion.div>
          <h1 className="font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl mb-4 sm:mb-6 text-white px-2">
            Portfolio
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed px-4">
            Explore my latest projects showcasing modern web development and innovative solutions
          </p>
        </motion.div>

        {/* Project Showcase - Responsive height and padding */}
        <div className="relative mx-auto max-w-7xl w-full">
          <div
            className="relative h-auto min-h-[500px] sm:h-[600px] lg:h-[500px] overflow-hidden rounded-2xl sm:rounded-3xl bg-blue-800/30 backdrop-blur-xl border border-blue-400/30 shadow-2xl"
            onMouseEnter={() => setIsAutoPlaying(false)}
            onMouseLeave={() => setIsAutoPlaying(true)}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  opacity: { duration: 0.35 },
                  scale: { duration: 0.35 },
                }}
                className="absolute w-full h-full p-4 sm:p-6 md:p-8 lg:p-12"
              >
                <div className="flex flex-col md:flex-row items-center justify-between h-full gap-6 sm:gap-8">
                  {/* Project Image */}
                  <motion.div 
                    className="w-full md:w-1/2 relative group min-w-0"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="relative overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl">
                      <Image
                        src={currentProject.img}
                        alt={currentProject.title}
                        width={600}
                        height={400}
                        className="w-full h-48 sm:h-64 md:h-72 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex items-center gap-1.5 sm:gap-2">
                        {currentProject.featured && (
                          <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1 bg-yellow-500/90 backdrop-blur-sm rounded-full">
                            <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-900" />
                            <span className="text-yellow-900 font-semibold text-xs sm:text-sm">Featured</span>
                          </div>
                        )}
                        {currentProject.category && (
                          <span className={`px-2 sm:px-3 py-1 backdrop-blur-sm rounded-full font-semibold text-xs sm:text-sm ${categoryColors[currentProject.category]}`}>
                            {currentProject.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  {/* Project Details - Better responsive spacing */}
                  <div className="w-full md:w-1/2 space-y-4 sm:space-y-6 min-w-0">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      <p className="text-blue-300 text-sm font-mono tracking-widest mb-2">
                        {String(projectIndex + 1).padStart(2, "0")} / {String(ProjectData.length).padStart(2, "0")}
                      </p>
                      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4 text-white leading-tight break-words">
                        {currentProject.title}
                      </h2>
                      <p className="text-blue-100 text-sm sm:text-base lg:text-lg leading-relaxed mb-4 sm:mb-6">
                        {currentProject.detail}
                      </p>
                    </motion.div>

                    {/* Tech Stack - Better mobile layout */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="space-y-2 sm:space-y-3"
                    >
                      <p className="text-blue-200 font-semibold text-sm sm:text-base">Tech Stack:</p>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {techStack.map((tech, index) => (
                          <span
                            key={index}
                            className="px-2 sm:px-3 py-1 bg-blue-700/40 backdrop-blur-sm rounded-full border border-blue-300/30 text-blue-100 text-xs sm:text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    {/* Action Buttons - Better mobile layout */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="flex flex-wrap gap-2 pt-2 sm:pt-4"
                    >
                      {currentProject.project === currentProject.github ? (
                        <Button disabled className="bg-blue-500 border-0 shadow-lg w-full sm:w-auto opacity-50 cursor-not-allowed">
                          <span className="text-sm sm:text-base">No live demo</span>
                        </Button>
                      ) : (
                        <Button asChild className="bg-blue-500 hover:bg-blue-600 border-0 shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto">
                          <Link href={currentProject.project} target="_blank" className="flex items-center justify-center gap-2 py-3 sm:py-2">
                            <ExternalLink className="w-4 h-4" />
                            <span className="text-sm sm:text-base">View Live</span>
                          </Link>
                        </Button>
                      )}
                      {currentProject.github && (
                        <Button asChild variant="outline" className="border-blue-400 bg-blue-800/30 hover:bg-blue-700/40 text-white hover:text-white w-full sm:w-auto">
                          <Link href={currentProject.github} target="_blank" className="flex items-center justify-center gap-2 py-3 sm:py-2">
                            <Github className="w-4 h-4" />
                            <span className="text-sm sm:text-base">Source Code</span>
                          </Link>
                        </Button>
                      )}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls - Better mobile sizing */}
          <div className="flex justify-center items-center mt-6 sm:mt-8 space-x-4 sm:space-x-6">
            <Button
              onClick={() => paginate(-1)}
              className="bg-blue-700 hover:bg-blue-800 backdrop-blur-sm border border-blue-400/30 text-white hover:text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full p-0 shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Previous project"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>

            {/* Project Indicators - Responsive sizing */}
            <div className="flex space-x-1.5 sm:space-x-2">
              {ProjectData.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setPage([index, index > projectIndex ? 1 : -1])}
                  className={`h-2.5 sm:h-3 rounded-full transition-all duration-300 ${
                    index === projectIndex
                      ? 'bg-blue-300 w-6 sm:w-8'
                      : 'bg-blue-500 hover:bg-blue-400 w-2.5 sm:w-3'
                  }`}
                  aria-label={`Go to project ${index + 1}`}
                />
              ))}
            </div>

            <Button
              onClick={() => paginate(1)}
              className="bg-blue-700 hover:bg-blue-800 backdrop-blur-sm border border-blue-400/30 text-white hover:text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full p-0 shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Next project"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </div>
        </div>

        {/* Call to Action - Better mobile button */}
        <motion.div
          className="text-center mt-12 sm:mt-16 px-4"
          initial={false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          <Button asChild className="bg-blue-700 hover:bg-blue-800 text-white border-0 px-6 sm:px-8 py-4 sm:py-6 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto max-w-xs sm:max-w-none">
            <Link href="https://github.com/NITIN-VERMA-afk" target="_blank" className="flex items-center justify-center gap-2 sm:gap-3">
              <Github className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>View All Projects</span>
            </Link>
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Portfolio;
