"use client"
import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import SiteLogo from "@/app/Incomponets/SiteLogo";
import { Menu, X } from "lucide-react";

const Navbar: React.FC = () => {
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleClick = (id: string) => {
    setActiveAnchor(id);
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "portfolio", label: "Portfolio" },
    { id: "services", label: "Services" },
    { id: "Certificates", label: "Certificates" },
    { id: "experience", label: "Experience" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-slate-900/60 border-b border-white/10 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 w-full">
          <a href="#home" className="shrink-0 cursor-pointer">
            <SiteLogo size={44} />
          </a>

          <div className="hidden md:flex items-center gap-8 ml-auto">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleClick(item.id)}
                className={`text-sm font-medium tracking-wide transition-all duration-200 hover:opacity-100 ${
                  activeAnchor === item.id
                    ? "opacity-100 border-b border-white/50 pb-0.5"
                    : "opacity-60"
                }`}
              >
                {item.label}
              </a>
            ))}
            <Button className="rounded-full px-5 py-2 border border-white/20 bg-transparent text-white hover:bg-white hover:text-black transition-all duration-200 text-sm font-medium tracking-wide shadow-none">
              <a href="#contact">Contact</a>
            </Button>
          </div>

          <button
            type="button"
            className="md:hidden ml-auto inline-flex items-center justify-center h-10 w-10 rounded-md text-white border border-white/20 bg-white/10 shrink-0 z-10"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" strokeWidth={2} />
            ) : (
              <Menu className="h-6 w-6" strokeWidth={2} />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleClick(item.id)}
                  className={`block px-3 py-2 rounded-md text-sm font-medium tracking-wide transition-all duration-200 hover:opacity-100 ${
                    activeAnchor === item.id
                      ? "opacity-100 border-b border-white/50"
                      : "opacity-60"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <Button className="w-full mt-4 rounded-full px-5 py-2 border border-white/20 bg-transparent text-white hover:bg-white hover:text-black transition-all duration-200 text-sm font-medium tracking-wide shadow-none">
                <a href="#contact">Contact</a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
