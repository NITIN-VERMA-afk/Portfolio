"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/lib/config";

const FloatingWhatsApp = () => {
  const message = "Hi Nitin, I found your portfolio and I'd like to discuss a project.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.personal.whatsappNumber}?text=${encodedMessage}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      className="fixed bottom-[18px] right-[18px] md:bottom-[24px] md:right-[24px] z-50 flex items-center justify-center w-[52px] h-[52px] md:w-[60px] md:h-[60px] bg-[#25D366] text-white rounded-full shadow-lg hover:shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-400 focus:ring-opacity-50"
    >
      <FaWhatsapp className="w-7 h-7 md:w-8 md:h-8" />
    </a>
  );
};

export default FloatingWhatsApp;
