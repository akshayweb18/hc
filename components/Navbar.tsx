"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 60) return true;
        if (prev && y < 40) return false;
        return prev;
      });
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // initialize state
    handleScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 md:h-20 py-2 md:py-3 transition-colors duration-500 ${isScrolled ? "bg-navy-900/40 backdrop-blur-2xl border-b border-white/5" : "bg-transparent"}`}
    >
      <div className="w-full h-full px-5 md:px-12 lg:px-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 md:gap-4 group">
          <div className="w-12 h-12 md:w-16 md:h-16 bg-linear-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center font-black text-2xl md:text-3xl text-white shadow-2xl shadow-blue-500/30 group-hover:rotate-6 transition-transform duration-500">
            H
          </div>
          <div className="flex flex-col">
            <span className="text-white font-black tracking-tighter text-lg md:text-2xl leading-none">HARESH</span>
            <span className="text-blue-500 text-[8px] md:text-xs font-black tracking-[0.3em] leading-none mt-1 md:mt-1.5 uppercase">CHAUDHARI</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-400 hover:text-white text-[11px] font-black uppercase tracking-[0.2em] transition-all relative group/link"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover/link:w-full"></span>
            </Link>
          ))}
          <motion.a
            href="/assets/Haresh%20Chaudhari%20Resume%20(1).pdf"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-white text-navy-900 px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-white/10"
          >
            Resume <Download size={14} />
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden fixed left-0 right-0 top-16 md:top-20 bottom-0 z-40 bg-navy-900 border-b border-white/10 shadow-2xl overflow-y-auto p-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-blue-400 text-lg font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <button className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-full text-sm font-semibold transition-all">
            Download Resume <Download size={16} />
          </button>
        </motion.div>
      )}
      {/* Scroll Progress Bar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-blue-600 to-cyan-400 z-50 origin-left"
        style={{
          scaleX,
          boxShadow: "0 0 10px rgba(59,130,246,0.5)"
        }}
      />
    </nav>

  );
};

export default Navbar;
