"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Link as LinkIcon, ArrowRight, ExternalLink } from "lucide-react";

import SectionHeader from "./SectionHeader";

const Contact = () => {
  const contactDetails = [
    {
      icon: Phone,
      label: "Direct Call",
      value: "8689806778",
      href: "tel:8689806778",
      color: "bg-blue-500"
    },
    {
      icon: Mail,
      label: "Email Address",
      value: "chaudhariharesh.ch123@gmail.com",
      href: "mailto:chaudhariharesh.ch123@gmail.com",
      color: "bg-cyan-500"
    },
    {
      icon: MapPin,
      label: "Current Location",
      value: "Navi Mumbai, Maharashtra",
      href: "#",
      color: "bg-emerald-500"
    }
  ];

  return (
    <section id="contact" className="section-padding bg-navy-900 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 grid-bg-dots opacity-20 z-0"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[150px] z-0"></div>

      <div className="container-standard relative z-10">
        <div className="max-w-5xl mx-auto text-center mb-20">
          <SectionHeader 
            label="CONTACT" 
            title="Let's Build Something Great Together" 
            align="center"
            subtitle="I am always open to discussing new projects, creative ideas or opportunities to be part of your vision."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {contactDetails.map((detail, idx) => (
            <motion.a
              key={idx}
              href={detail.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-10 rounded-[2.5rem] text-center group"
            >
              <div className={`w-16 h-16 rounded-2xl ${detail.color}/10 flex items-center justify-center text-primary mx-auto mb-8 group-hover:scale-110 transition-transform duration-500 shadow-xl`}>
                <detail.icon size={32} />
              </div>
              <p className="text-gray-500 text-xs font-bold uppercase tracking-[0.3em] mb-3">{detail.label}</p>
              <h4 className="text-foreground font-black text-lg break-words">{detail.value}</h4>
              
              <div className="mt-8 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex items-center gap-2 text-primary font-black text-[10px] uppercase tracking-widest">
                  Connect Now <ExternalLink size={12} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Contact;
