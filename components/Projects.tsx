"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import SectionHeader from "./SectionHeader";

const Projects = () => {
  const projects = [
    {
      title: "BMC Hospital Building",
      location: "Mankhurd, Mumbai",
      tag: "G+10",
      description: "Execution & site supervision of G+10 hospital building under MMRDA - SRA scheme.",
      image: "/assets/project1.png",
    },
    {
      title: "SRA Residential Building",
      location: "Mankhurd, Mumbai",
      tag: "G+22",
      description: "Execution & quality control of G+22 residential building under SRA scheme.",
      image: "/assets/project2.png",
    },
    {
      title: "24 High",
      location: "Nerul, Navi Mumbai",
      tag: "Internship",
      description: "Internship project - observation & learning of high-rise residential construction.",
      image: "/assets/project3.png",
    },
  ];

  return (
    <section id="projects" className="section-padding bg-background grid-bg-dots">
      <div className="container-standard">
        <SectionHeader
          label="PORTFOLIO"
          title="Featured Engineering Projects"
          subtitle="A selection of high-impact residential and government infrastructure projects delivered with structural excellence."
        />

        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-[2.5rem] glass-card border-white/5 h-full"
            >
              {/* Image Container */}
              <div className="relative h-72 w-full overflow-hidden" style={{ position: "relative" }}>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>

                {/* Tag */}
                <div className="absolute top-6 left-6">
                  <span className="backdrop-blur-md bg-blue-600/80 text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-widest shadow-xl border border-white/20">
                    {project.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-white font-bold text-xl mb-1">{project.title}</h3>
                    <p className="text-blue-500 text-xs font-medium uppercase tracking-wider">{project.location}</p>
                  </div>
                  <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-blue-600 group-hover:border-blue-600 transition-all duration-300">
                    <ArrowUpRight size={20} />
                  </button>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Hover Effect Light */}
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-blue-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
