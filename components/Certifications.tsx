"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";

import SectionHeader from "./SectionHeader";

const Certifications = () => {
  const certifications = [
    {
      title: "Diploma in Architectural Design",
      issuer: "CAAD Centre, Panvel",
      date: "Jul 2021 – Nov 2021",
      icon: Award,
    },
    {
      title: "Mahatma Education Society Sports Control Board",
      issuer: "Sports Control Board",
      date: "Dec 2010 – Jan 2014",
      icon: GraduationCap,
    },
  ];

  return (
    <section id="certifications" className="section-padding bg-background grid-bg-dots">
      <div className="container-standard">
        <SectionHeader
          label="RECOGNITION"
          title="Certifications"
          align="center"
        />

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass-card p-8 rounded-3xl flex gap-6 items-start group hover:border-blue-500/30 transition-all"
            >
              <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <cert.icon size={28} />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-2">{cert.title}</h3>
                <p className="text-blue-500 text-sm font-medium mb-1 uppercase tracking-wider">{cert.issuer}</p>
                <p className="text-gray-500 text-xs font-bold">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
