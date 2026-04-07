"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const projects = [
  {
    title: "ERP System",
    description: "A comprehensive Enterprise Resource Planning system featuring a dynamic template builder and a powerful admin panel for business process management.",
    tech: ["React", "Node.js", "MongoDB", "Ant Design", "Redux"],
    features: ["Template Builder", "Role-based Access", "Inventory Management", "Financial Reporting", "Data Analytics"],
    github: "#",
    live: "#"
  },
  {
    title: "CRM System",
    description: "Modern Customer Relationship Management platform with advanced lead management, automated workflows, and integrated communication tools.",
    tech: ["React", "Express.js", "MongoDB", "Redis", "Tailwind CSS"],
    features: ["Lead Tracking", "Automated Emails", "Task Management", "Performance Metrics", "Client Portal"],
    github: "#",
    live: "#"
  },
  {
    title: "Real-time Chat App",
    description: "A high-performance real-time communication platform featuring instant messaging, chat rooms, and live user presence indicators.",
    tech: ["Socket.io", "Node.js", "Express.js", "React", "MongoDB"],
    features: ["Real-time Messaging", "Private Chat Rooms", "Online Status", "Message History", "Responsive UI"],
    github: "#",
    live: "#"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 font-outfit uppercase tracking-tighter">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2, type: "spring" }}
              whileHover={{ y: -10, rotateY: 5, scale: 1.02 }}
              className="group relative flex flex-col h-full rounded-[40px] glass overflow-hidden border-2 border-white/5 hover:border-primary/50 transition-all duration-500 shadow-2xl hover:shadow-primary/20 perspective-1000 glow-scan"
            >
              {/* Project Image Placeholder / Decorative Header */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-purple-500/20 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                   <h3 className="text-4xl font-black text-white/10 uppercase tracking-[0.2em] -rotate-12 transition-all duration-700 group-hover:scale-150 group-hover:opacity-20">{project.title.split(' ')[0]}</h3>
                </div>
                {/* Tech tags floating */}
                <div className="absolute bottom-6 left-6 flex flex-wrap gap-2">
                  {project.tech.slice(0, 2).map((tech, i) => (
                    <span key={i} className="px-4 py-1.5 glass text-[10px] font-bold uppercase tracking-widest text-primary border border-primary/20 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-10 flex flex-col flex-grow bg-gradient-to-b from-transparent to-black/5">
                <h3 className="text-2xl font-black mb-4 font-outfit group-hover:text-primary transition-colors uppercase tracking-tight">{project.title}</h3>
                <p className="text-foreground/50 text-base mb-6 leading-relaxed font-light">
                  {project.description}
                </p>

                <div className="mb-8 space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-primary/60">Key Features</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {project.features.map((feature, i) => (
                      <li key={i} className="text-[11px] text-foreground/40 flex items-center gap-1.5">
                        <div className="w-1 h-1 rounded-full bg-primary" /> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-auto flex items-center justify-between pt-8 border-t border-white/10">
                  <Link href={project.github} className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:text-primary transition-all group/link relative overflow-hidden">
                    <FaGithub size={20} /> <span className="relative z-10">Code</span>
                    <motion.div className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover/link:w-full transition-all" />
                  </Link>
                  <Link href={project.live} className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-primary/10 text-primary text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all shadow-lg shadow-primary/10">
                    Live <ExternalLink size={14} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

