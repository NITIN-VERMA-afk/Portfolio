import React from "react";
import { FaLinkedin } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import SiteLogo from "@/app/Incomponets/SiteLogo";
import Link from "next/link";

const icons = [
  {
    id: 1,
    icon: <FaLinkedin size={20} />,
    url: "https://www.linkedin.com/in/nitin-verma-7978b51b8/",
    label: "LinkedIn",
  },
  {
    id: 2,
    icon: <FaGithub size={20} />,
    url: "https://github.com/NITIN-VERMA-afk",
    label: "GitHub",
  },
  {
    id: 3,
    icon: <FaXTwitter size={20} />,
    url: "https://x.com/RAJPUT_NITIN_V",
    label: "X / Twitter",
  },
  {
    id: 4,
    icon: <FaInstagram size={20} />,
    url: "https://www.instagram.com/coder_s_nest/",
    label: "Instagram",
  },
];

const Footer = () => {
  return (
    <footer className="w-full rounded bg-blue-600 px-4 py-6 sm:px-6 lg:px-8 sm:py-8">
      <div className="container mx-auto flex flex-col items-center gap-4 sm:gap-6 md:flex-row md:items-center md:justify-between">
        {/* Logo */}
        <div className="shrink-0">
          <SiteLogo size={48} />
        </div>

        {/* Copyright */}
        <p className="order-3 text-center text-sm text-white sm:text-base md:order-none md:flex-1 md:px-4">
          &copy; 2024 Nitin Verma. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:justify-end">
          {icons.map((item) => (
            <Link
              key={item.id}
              href={item.url}
              aria-label={item.label}
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex h-10 w-10 items-center justify-center rounded
                border border-gray-300
                bg-gradient-to-r from-blue-500 to-blue-600
                text-white
                transition-all duration-200
                hover:scale-110 hover:from-white hover:to-purple-400 hover:text-blue-700
                sm:h-12 sm:w-12
              "
            >
              {item.icon}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
