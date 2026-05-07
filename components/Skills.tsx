"use client";

import { motion } from "framer-motion";
import { Laptop, Construction, Calculator, FileText, ShieldCheck, Users } from "lucide-react";

import SectionHeader from "./SectionHeader";

const Skills = () => {
  const skillCategories = [
    {
      category: "Core Engineering",
      skills: [
        { name: "Site Execution", percentage: 95, icon: Construction, detail: "Quality, Safety & Progress" },
        { name: "Quality Control", percentage: 90, icon: ShieldCheck, detail: "Material Testing & Compliance" },
        { name: "Billing (CPWD)", percentage: 90, icon: FileText, detail: "Measurement & Billing" },
        { name: "Team Management", percentage: 95, icon: Users, detail: "Labor & Resource Ops" },
      ]
    },
    {
      category: "Technical Tools",
      skills: [
        { name: "AutoCAD", percentage: 90, icon: Laptop, detail: "2D/3D Structural Drafting" },
        { name: "Project Planning", percentage: 85, icon: Calculator, detail: "Scheduling & Estimation" },
        { name: "MS Office", percentage: 95, icon: Laptop, detail: "Documentation & Reporting" },
        { name: "Architectural Design", percentage: 80, icon: ShieldCheck, detail: "CAAD Diploma Certified" },
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding bg-navy-900 grid-bg relative">
      <div className="container-standard">
        <SectionHeader
          label="SKILLS"
          title="Technical Expertise"
          align="center"
          subtitle="A comprehensive overview of my structural engineering capabilities and technical software proficiency."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {skillCategories.map((cat, catIdx) => (
            <div key={catIdx}>
              <div className="flex items-center gap-4 mb-8 md:mb-12">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-600/20">
                  {catIdx === 0 ? <Construction size={20} className="text-white" /> : <Laptop size={20} className="text-white" />}
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-black text-white tracking-tight leading-none">{cat.category}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="h-[2px] w-12 bg-blue-600 rounded-full"></div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">Specialization</span>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:gap-6">
                {cat.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5, scale: 1.01 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="glass-card p-4 md:p-6 rounded-2xl md:rounded-[2rem] group relative overflow-hidden cursor-default"
                  >
                    <div className="flex items-center gap-4 md:gap-6 mb-4 md:mb-6 relative z-10">
                      <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/10 flex items-center justify-center text-blue-500 group-hover:from-blue-600 group-hover:to-cyan-400 group-hover:text-white transition-all duration-500">
                        <skill.icon size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-1 md:mb-2">
                          <h4 className="text-white font-black text-sm md:text-base tracking-tight">{skill.name}</h4>
                          <div className="flex items-baseline gap-1">
                            <span className="text-blue-500 font-black text-lg md:text-xl leading-none">{skill.percentage}</span>
                            <span className="text-blue-500/50 font-bold text-[8px] md:text-[10px] uppercase">%</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
                          <p className="text-gray-500 text-[8px] md:text-[10px] uppercase tracking-[0.2em] font-black">{skill.detail}</p>
                        </div>
                      </div>
                    </div>

                    <div className="relative h-1.5 md:h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.percentage}%` }}
                        transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
