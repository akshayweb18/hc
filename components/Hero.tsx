"use client";

import { motion, useScroll, useTransform, cubicBezier } from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

const Hero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: cubicBezier(0.16, 1, 0.3, 1) }
    }
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen overflow-hidden bg-navy-950 gpu-smooth pt-28 pb-4 md:pt-40 md:pb-12 lg:pt-48 lg:pb-16"
      style={{ position: "relative" }}
    >
      {/* Background Layer with Optimized Parallax */}
      <motion.div style={{ scale, opacity }} className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/assets/hareshwall.png"
          alt="Civil Engineering Excellence"
          fill
          className="object-cover object-center grayscale opacity-50 mix-blend-screen"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-navy-950/60 via-navy-950/20 to-navy-950/80"></div>
      </motion.div>

      {/* Subtle Animated Grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.08] z-0"></div>

      <div className="container-standard relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full text-left"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_15px_#3b82f6] animate-pulse"></span>
            <span className="text-blue-500 font-bold tracking-[0.4em] text-[10px] uppercase">
              Site Engineer / Project In-Charge (Civil)
            </span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-8xl lg:text-8xl font-black text-white mb-6 md:mb-10 leading-[1.1] md:leading-[0.9] tracking-tight md:tracking-tighter">
            <span className="text-primary-gradient">Building Modern Infrastructure</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="text-gray-400 text-lg md:text-3xl mb-10 md:mb-16 max-w-3xl leading-relaxed font-medium">
            Engineering the future through structural precision and
            strategic site leadership.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 md:gap-6">
            <a href="#projects" className="btn-primary text-center py-4 md:py-6">View Projects</a>
            <a href="#contact" className="btn-secondary text-center py-4 md:py-6">Get in Touch</a>
          </motion.div>
        </motion.div>

        {/* Dynamic Stats Row */}
        <motion.div
          style={{ y: y2 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 mt-16 md:mt-20 pt-8 md:pt-10 border-t border-white/5"
        >
          {[
            { value: "4+", label: "Years Exp." },
            { value: "10+", label: "Projects" },
            { value: "03+", label: "Firms" },
            { value: "100%", label: "Safety" },
          ].map((stat, i) => (
            <div key={i} className="space-y-2 group cursor-default">
              <p className="text-5xl lg:text-6xl font-black text-white tracking-tighter group-hover:text-blue-500 transition-colors duration-500">{stat.value}</p>
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.3em]">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
