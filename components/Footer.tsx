"use client";

import { motion } from "framer-motion";
import { Link as LinkIcon, Mail } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Mail,
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=chaudhariharesh.ch123@gmail.com",
      label: "Email (Gmail)",
    },
  ];

  return (
    <footer className="bg-background pt-24 pb-12 relative overflow-hidden border-t border-white/10">
      {/* Decorative Grid */}
      <div className="absolute inset-0 grid-bg opacity-[0.03] z-0"></div>

      <div className="container-standard relative z-10">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-4 mb-8 group">
              <div className="w-14 h-14 bg-linear-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center font-black text-3xl text-white shadow-2xl transition-transform group-hover:rotate-6">
                H
              </div>
              <div>
                <span className="text-foreground font-black tracking-tighter text-2xl block leading-none">HARESH</span>
                <span className="text-primary text-xs font-black tracking-[0.4em] block mt-1 uppercase">CHAUDHARI</span>
              </div>
            </Link>
            <p className="text-gray-500 text-lg max-w-sm leading-relaxed font-medium">
              Building robust foundations for the future through precision engineering and dedicated site leadership.
            </p>
          </div>

          <div>
            <h4 className="text-foreground font-black text-sm uppercase tracking-widest mb-8">Navigation</h4>
            <div className="flex flex-col gap-4">
              {["Home", "About", "Projects", "Skills"].map((item) => (
                <Link key={item} href={`#${item.toLowerCase()}`} className="text-gray-500 hover:text-foreground transition-colors text-sm font-bold uppercase tracking-wider">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-foreground font-black text-sm uppercase tracking-widest mb-8">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 rounded-xl bg-card-bg flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 transition-all border border-card-border"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/60 text-xs font-bold uppercase tracking-widest">
            © {currentYear} Haresh Chaudhari. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
