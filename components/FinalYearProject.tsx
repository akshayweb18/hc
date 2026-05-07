"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

import SectionHeader from "./SectionHeader";

const FinalYearProject = () => {
  const specs = [
    { label: "Objective", value: "Minimizing Self-Weight" },
    { label: "Tool", value: "Genetic Algorithm" },
    { label: "Material", value: "Fe-415 Steel" },
    { label: "Results", value: "15% Reduction" },
  ];

  return (
    <section className="section-padding bg-navy-900 relative overflow-hidden">
      {/* 3D Blueprint Atmosphere */}
      <div className="absolute inset-0 grid-bg opacity-[0.05] z-0"></div>
      
      <div className="container-standard relative z-10">
        <SectionHeader 
          label="ACADEMIC RESEARCH" 
          title="Optimization of Plate Girder" 
          align="center"
          subtitle="A high-level structural analysis project using Genetic Algorithms to achieve maximum efficiency in steel usage."
        />

        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">
          {/* Holographic Image Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute -inset-10 bg-blue-600/10 rounded-full blur-[100px] group-hover:bg-blue-600/20 transition-all animate-pulse"></div>
            
            <div className="relative rounded-3xl md:rounded-[3rem] overflow-hidden border border-blue-500/20 glass-card p-4 md:p-6 bg-navy-900/40 backdrop-blur-3xl">
              <Image
                src="/assets/plate_girder.png"
                alt="Plate Girder Blueprint"
                width={800}
                height={500}
                className="w-full h-auto rounded-2xl md:rounded-[2rem] mix-blend-screen opacity-80 group-hover:opacity-100 transition-opacity"
              />
            </div>
          </motion.div>

          <div className="flex flex-col gap-6 md:gap-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-card p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-white/5 relative"
            >
              <h3 className="text-xl md:text-3xl font-black text-white mb-6 md:mb-8 flex items-center gap-4">
                <span className="text-blue-500 text-xs md:text-sm font-mono">[01]</span>
                Technical Approach
              </h3>
              <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 md:mb-10">
                Developed a computational model to optimize the self-weight of plate girders. By leveraging **Genetic Algorithms**, the study achieved significant material savings while adhering strictly to **IS Code** safety standards.
              </p>
              
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                {specs.map((spec, i) => (
                  <div key={i} className="group relative">
                    <div className="relative p-4 md:p-5 rounded-2xl border border-white/5 bg-white/[0.02]">
                      <p className="text-[8px] md:text-[10px] text-blue-500 font-black uppercase tracking-[0.3em] mb-1 md:mb-2">{spec.label}</p>
                      <p className="text-white font-black text-xs md:text-sm tracking-tight">{spec.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-5 md:gap-8 p-6 md:p-8 rounded-2xl md:rounded-[2.5rem] bg-gradient-to-br from-blue-600/10 to-transparent border border-blue-500/20 backdrop-blur-md"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-2xl shrink-0">
                <CheckCircle size={24} />
              </div>
              <div>
                <p className="text-white font-black text-lg md:text-xl mb-0.5 md:mb-1">15% Reduction</p>
                <p className="text-gray-400 text-[10px] md:text-sm font-medium leading-tight">Successfully optimized steel weight versus traditional methods.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalYearProject;
