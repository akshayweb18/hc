"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";

import SectionHeader from "./SectionHeader";

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Civil Engineering",
      institution: "Kalsekar Technical Campus, Panvel, Raigad",
      date: "2019 – 2022",
      grade: "CGPI: 9.01 / 10",
      icon: GraduationCap,
    },
    {
      degree: "Diploma in Civil Engineering",
      institution: "Kalsekar Polytechnic, Panvel, Raigad",
      date: "2016 – 2019",
      grade: "Score: 77.88%",
      icon: BookOpen,
    },
  ];

  return (
    <section id="education" className="section-padding bg-background relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-[0.03]"></div>

      <div className="container-standard relative z-10">
        <SectionHeader
          label="ACADEMICS"
          title="Educational Foundation"
          align="center"
        />

        <div className="max-w-4xl mx-auto mt-20 space-y-8">
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-[2rem] flex flex-col md:flex-row gap-8 items-center border-white/5 hover:border-blue-500/20 transition-all group"
            >
              <div className="w-20 h-20 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-xl">
                <item.icon size={40} />
              </div>

              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                  <h3 className="text-white font-black text-2xl tracking-tight">{item.degree}</h3>
                  <span className="text-blue-500 font-bold text-sm uppercase tracking-widest">{item.date}</span>
                </div>
                <p className="text-gray-400 font-bold text-lg mb-4">{item.institution}</p>
                <div className="inline-block px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-primary font-black text-sm">
                  {item.grade}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
