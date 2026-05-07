"use client";

import { motion } from "framer-motion";

import SectionHeader from "./SectionHeader";

const Experience = () => {
  const experiences = [
    {
      date: "July 2024 – Present",
      role: "Site Engineer – Gami Group",
      description: "Project In-charge overseeing execution of residential construction projects. Leading end-to-end execution from site mobilization to final handover, supervising daily operations, and coordinating with architects and consultants to ensure timely delivery within budget targets.",
    },
    {
      date: "Apr 2023 – July 2024",
      role: "Site Engineer – Rehab Housing Pvt. Ltd.",
      description: "Hired by developer side for MMRDA - SRA (Slum Rehabilitation Authority) projects. Responsible for checking execution of work as per specifications and drawings for BMC Hospital Building (G+10) and SRA Residential Building (G+22) in Mankhurd.",
    },
    {
      date: "Jun 2022 – Mar 2023",
      role: "Site / Billing Engineer – Anil Gupta Govt. Contractor",
      description: "Handled execution and quality work for CPWD Tenders. Managed site operations as per CPWD specifications and prepared detailed bills according to schedule items.",
    },
    {
      date: "Jan 2022 – Feb 2022",
      role: "Intern – CCC Infra Projects",
      description: "Internship at 24 High, Nerul, Navi Mumbai. Observation & learning of high-rise residential construction.",
    },
  ];

  return (
    <section id="experience" className="section-padding bg-navy-900 overflow-hidden relative gpu-smooth">
      <div className="container-standard">
        <SectionHeader
          label="JOURNEY"
          title="Experience Timeline"
          align="center"
        />

        <div className="relative mt-12 md:mt-20">
          {/* Main Connector Line (Desktop) */}
          <div className="absolute top-[18px] left-0 w-full h-[2px] bg-white/5 hidden md:block">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 2, ease: "easeInOut" }}
              viewport={{ once: true }}
              className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
            />
          </div>

          {/* Vertical Connector Line (Mobile) */}
          <div className="absolute left-6 top-0 bottom-0 w-[2px] bg-white/5 md:hidden"></div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 relative z-10">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group pl-16 md:pl-0"
              >
                {/* Node Point (Desktop) */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-navy-900 border-2 border-white/10 flex items-center justify-center transition-all duration-500 group-hover:border-blue-500 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] hidden md:flex">
                  <div className="w-3 h-3 rounded-full bg-white/20 group-hover:bg-blue-500 transition-colors"></div>
                </div>

                {/* Node Point (Mobile) */}
                <div className="absolute top-2 left-4 w-4 h-4 rounded-full bg-blue-600 shadow-[0_0_10px_rgba(59,130,246,0.5)] md:hidden"></div>

                <div className="md:pt-16 text-left md:text-center">
                  <div className="inline-block px-4 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-500 font-bold text-[9px] md:text-[10px] mb-4 md:mb-6 uppercase tracking-widest">
                    {exp.date}
                  </div>
                  <h3 className="text-white font-black text-base md:text-lg mb-4 md:mb-6 leading-tight min-h-0 md:min-h-[56px] flex items-center md:justify-center">
                    {exp.role}
                  </h3>
                  <div className="glass-card p-5 md:p-6 rounded-2xl md:rounded-3xl border-white/5 group-hover:border-blue-500/20 transition-all duration-500 text-left relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-medium">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
