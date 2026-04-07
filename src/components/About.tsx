"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 font-outfit uppercase tracking-tighter">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            whileHover={{ rotateY: 10, rotateX: -5, scale: 1.02 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="relative group perspective-1000"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-purple-600 rounded-[40px] opacity-20 blur-2xl group-hover:opacity-30 transition-opacity" />
            <div className="aspect-[4/5] relative rounded-[32px] overflow-hidden glass flex items-center justify-center border-2 border-white/10 shadow-2xl transition-all duration-500 group-hover:shadow-primary/20">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent" />
              <User size={160} className="text-primary/20 group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute bottom-8 left-8 right-8 p-6 glass rounded-2xl border border-white/20 transform group-hover:translate-z-10 transition-transform">
                <p className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-1">Status</p>
                <p className="text-xl font-black uppercase tracking-tight">Ready to Innovate</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-10"
          >
            <div className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-black font-outfit leading-tight uppercase tracking-tight">
                🚀 <span className="text-primary">MERN</span> Stack Specialist
              </h3>
              <p className="text-xl text-foreground/70 leading-relaxed font-light">
                Hello, I am <span className="text-foreground font-semibold">Laxmi Sikarwar</span>, a results-driven <span className="text-primary font-bold italic">Full Stack MERN Developer</span> with a passion for building scalable web applications. My expertise lies in architecting robust backend systems and crafting high-performance frontend interfaces that solve real-world business challenges.
              </p>
              <p className="text-lg text-foreground/50 leading-relaxed font-light">
                With a deep understanding of the full software development lifecycle, I specialize in leveraging the power of MongoDB, Express.js, React, and Node.js to deliver seamless user experiences. I thrive on tackling complex logic, optimizing database performance, and implementing advanced security features like JWT and RBAC.
              </p>
              
              <div className="p-8 rounded-[32px] glass border-2 border-primary/10 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                   <User size={80} />
                </div>
                <h4 className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-3">Professional Philosophy</h4>
                <p className="text-base text-foreground/60 leading-relaxed font-medium transition-colors group-hover:text-foreground">
                  I believe in writing clean, maintainable code and building products that are not just functional, but also provide tangible business value.
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-8 rounded-3xl glass group hover:bg-primary transition-all duration-500 overflow-hidden relative">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full" />
                <h4 className="text-5xl font-black mb-2 group-hover:text-white transition-colors">2024</h4>
                <p className="text-sm font-bold opacity-60 group-hover:opacity-90 group-hover:text-white uppercase tracking-widest transition-all">BTech Graduate</p>
              </div>
              <div className="p-8 rounded-3xl glass group hover:bg-primary transition-all duration-500 overflow-hidden relative">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full" />
                <h4 className="text-3xl font-black mb-2 group-hover:text-white transition-colors">Learning</h4>
                <p className="text-sm font-bold opacity-60 group-hover:opacity-90 group-hover:text-white uppercase tracking-widest transition-all">System Design & Backend</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

