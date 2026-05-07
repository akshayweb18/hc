"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

const SectionHeader = ({ label, title, subtitle, align = "left" }: SectionHeaderProps) => {
  return (
    <div className={`mb-8 md:mb-16 ${align === "center" ? "text-center flex flex-col items-center" : ""}`}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="inline-block text-blue-500 font-bold tracking-[0.3em] text-[10px] uppercase mb-4"
      >
        {label}
      </motion.span>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.1] mb-6"
      >
        {title.split(" ").map((word, i) => (
          <span key={i} className={i === title.split(" ").length - 1 ? "text-gradient" : ""}>
            {word}{" "}
          </span>
        ))}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-500 text-lg max-w-2xl font-medium leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ once: true }}
        className="h-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 mt-8 rounded-full"
      />
    </div>
  );
};

export default SectionHeader;
