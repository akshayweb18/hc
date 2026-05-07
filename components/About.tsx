"use client";

import { motion } from "framer-motion";
import { User, Mail, Phone, MapPin, Briefcase, CheckCircle, Building2, Users, Download } from "lucide-react";
import Image from "next/image";

import SectionHeader from "./SectionHeader";

const About = () => {
  const stats = [
    { label: "Years Experience", value: "4+", icon: Briefcase },
    { label: "Projects Delivered", value: "10+", icon: Building2 },
    { label: "Organizations", value: "3+", icon: Users },
    { label: "Commitment", value: "100%", icon: CheckCircle },
  ];

  const personalInfo = [
    { label: "Name", value: "Haresh R. Chaudhari", icon: User },
    { label: "Email", value: "chaudhariharesh.ch123@gmail.com", icon: Mail },
    { label: "Phone", value: "8689806778", icon: Phone },
    { label: "Location", value: "Navi Mumbai, Maharashtra", icon: MapPin },
  ];

  return (
    <section id="about" className="section-padding bg-background relative overflow-hidden gpu-smooth">
      {/* Subtle Background */}
      <div className="absolute inset-0 grid-bg opacity-[0.05] z-0"></div>

      <div className="container-standard relative z-10">
        <SectionHeader
          label="ENGINEER PROFILE"
          title="Bridging Vision and Reality"
          subtitle="A dedicated Civil Engineer with a track record of transforming complex blueprints into robust physical infrastructure."
          align="left"
        />

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center mt-12">
          {/* Left: Image with Breathing Room */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative group"
          >
            <div className="relative aspect-square sm:aspect-4/5 rounded-3xl md:rounded-[3.5rem] overflow-hidden border-2 border-white/5 shadow-2xl">
              <Image
                src="/assets/hareshcity.jpg"
                alt="Haresh Chaudhari"
                fill
                className="object-cover transition-all duration-1000 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy-950/80 via-transparent to-transparent"></div>
            </div>

            {/* Experience Badge - Responsive Size */}
            <div className="absolute -bottom-4 -right-4 md:-bottom-8 md:-right-8 bg-linear-to-br from-black via-zinc-900 to-slate-800 px-6 py-5 md:px-10 md:py-8 rounded-2xl md:rounded-[2.5rem] shadow-2xl z-20 border border-white/10">
              <p className="text-3xl md:text-5xl font-black text-white leading-none">4+</p>
              <p className="text-[8px] md:text-[10px] font-bold text-white/70 uppercase tracking-widest mt-1 md:mt-2">Years Exp</p>
            </div>
          </motion.div>

          {/* Right: Clean Technical Specs */}
          <div className="lg:col-span-7 space-y-12">
            <div className="grid sm:grid-cols-2 gap-8">
              {personalInfo.map((info, i) => {
                const Icon = info.icon;
                return (
                  <div key={i} className="group">
                    <div className="flex items-center gap-4 mb-2">
                      <Icon size={16} className="text-blue-500" />
                      <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{info.label}</p>
                    </div>
                    <p className="text-white font-black text-sm lg:text-lg tracking-tight group-hover:text-blue-400 transition-colors">
                      {info.value}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Breathable Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-10 pt-8 md:pt-12 border-t border-white/5">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1 glass-card p-4 md:p-6">
                  <div className="text-2xl md:text-4xl lg:text-5xl font-black text-white tracking-tighter">{stat.value}</div>
                  <div className="text-[8px] md:text-[10px] text-gray-500 font-bold uppercase tracking-[0.2em]">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="pt-10">
              <motion.a
                href="/assets/Haresh%20Chaudhari%20Resume%20(1).pdf"
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary px-12 py-5 inline-flex items-center gap-4 text-lg"
              >
                Download Resume <Download size={22} />
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
