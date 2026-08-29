"use client"
import React from "react";
import SiteLogo from "@/app/Incomponets/SiteLogo";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaReact, FaNodeJs, FaJs, FaHtml5, FaCss3 } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";

const cardClass =
  "bg-blue-800 border border-white/10 ring-1 ring-inset ring-white/5 p-6 rounded-lg break-words";

const AboutMe = () => {
  return (
    <div id="about" className="bg-blue-900 text-white px-4 sm:px-6 lg:px-8 py-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8">About me</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <motion.div
            className={cardClass}
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="flex flex-col gap-4">
              <SiteLogo size={80} rounded="lg" />
              <h2 className="text-base sm:text-lg font-bold break-words">Hi, I&apos;m Nitin Verma</h2>
              <p className="text-sm opacity-80 break-words">
                With over 5 years of experience, I have refined my skills in software development, specializing in creating dynamic and responsive web apps.
              </p>
            </div>
          </motion.div>

          <motion.div
            className={cardClass}
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <h2 className="text-lg sm:text-xl font-semibold mb-4 break-words">Tech Stack</h2>
            <p className="mb-4 text-sm sm:text-base break-words">
              I specialize in a variety of languages, frameworks, and tools that allow me to build robust and scalable applications.
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
              <FaReact className="text-3xl sm:text-4xl text-blue-400" />
              <FaNodeJs className="text-3xl sm:text-4xl text-green-500" />
              <FaJs className="text-3xl sm:text-4xl text-yellow-400" />
              <SiTypescript className="text-3xl sm:text-4xl text-yellow-600" />
              <FaHtml5 className="text-3xl sm:text-4xl text-orange-500" />
              <FaCss3 className="text-3xl sm:text-4xl text-yellow-500" />
            </div>
          </motion.div>

          <motion.div
            className={cardClass}
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
          >
            <h2 className="text-lg sm:text-xl font-semibold mb-2 break-words">Flexible with time zones & locations</h2>
            <p className="mb-4 text-sm sm:text-base break-words">
              I&apos;m based in bilaspur, Himachal Pardesh and open to remote work worldwide.
            </p>
            <Button className="w-full sm:w-auto bg-blue-700 hover:bg-blue-800 text-white font-bold py-2 px-4 rounded">
              <a href="#contact">Contact me</a>
            </Button>
          </motion.div>

          <motion.div
            className={`${cardClass} col-span-1 sm:col-span-2 lg:col-span-3`}
            initial={{ opacity: 1, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.16 }}
          >
            <h2 className="text-lg sm:text-xl font-semibold mb-2 break-words">My Passion for Coding</h2>
            <p className="text-sm sm:text-base break-words">
              I love solving problems and building things through code. Programming isn&apos;t just my profession—it&apos;s my passion. I enjoy exploring new technologies and enhancing my skills.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
