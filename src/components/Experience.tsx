"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

const experiences = [
  {
    title: "Full Stack Developer (Project-based)",
    company: "Dynamic Enterprise Solutions",
    period: "2023 - Present",
    description: "Led the development of a modular ERP system focusing on scalability and performance optimization.",
    achievements: [
      "Architected a dynamic template builder using React and Redux.",
      "Implemented complex role-based access control (RBAC) in Node.js.",
      "Optimized MongoDB queries reducing data retrieval time by 40%.",
      "Designed a responsive admin panel with Ant Design."
    ]
  },
  {
    title: "MERN Stack Developer",
    company: "SaaS Innovation Lab",
    period: "2022 - 2023",
    description: "Developed and maintained a CRM platform with automated lead management and real-time notifications.",
    achievements: [
      "Integrated Redis for high-performance caching and lead scoring.",
      "Built automated email notification workflows using Express.js.",
      "Developed interactive data dashboards with Chart.js.",
      "Maintained 99.9% uptime by optimizing AWS EC2 and Nginx configurations."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden bg-background/30">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 font-outfit uppercase tracking-tighter">
            Project <span className="text-gradient text-3xl md:text-5xl">Experience</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative flex flex-col md:flex-row gap-8 p-10 rounded-[40px] glass border-2 border-white/5 hover:border-primary/50 transition-all duration-500 shadow-2xl hover:shadow-primary/20 glow-scan"
            >
              <div className="md:w-1/3 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Briefcase size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-black font-outfit group-hover:text-primary transition-colors leading-tight">{exp.title}</h3>
                  <p className="text-primary font-bold text-sm uppercase tracking-widest mt-1">{exp.company}</p>
                </div>
                <div className="flex items-center gap-2 text-foreground/40 text-xs font-bold uppercase tracking-wider">
                  <Calendar size={14} /> {exp.period}
                </div>
              </div>

              <div className="md:w-2/3 space-y-6">
                <p className="text-lg text-foreground/60 leading-relaxed font-light">
                  {exp.description}
                </p>
                <ul className="space-y-4">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-primary mt-1 shrink-0" />
                      <span className="text-sm text-foreground/50 group-hover:text-foreground/80 transition-colors leading-relaxed font-medium">
                        {achievement}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decor */}
      <div className="absolute top-1/4 -right-64 w-full h-[500px] bg-primary/5 rounded-full blur-[160px] -z-10" />
    </section>
  );
}
