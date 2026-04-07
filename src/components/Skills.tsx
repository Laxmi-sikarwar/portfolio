"use client";

import { motion } from "framer-motion";
import { ImHtmlFive, ImCss3 } from "react-icons/im";
import { IoLogoJavascript } from "react-icons/io5";
import { SiTailwindcss, SiReact, SiRedux, SiAntdesign, SiNodedotjs, SiExpress, SiMongodb, SiMongoose, SiGit, SiGithub, SiRedis, SiNginx } from "react-icons/si";
import { FaAws } from "react-icons/fa";

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Redux", icon: SiRedux, color: "#764ABC" },
      { name: "Ant Design", icon: SiAntdesign, color: "#0170FE" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
      { name: "Next.js", icon: null, color: "#FFFFFF", textFallback: "N" },
      { name: "JavaScript", icon: IoLogoJavascript, color: "#F7DF1E" },
      { name: "HTML", icon: ImHtmlFive, color: "#E34F26" },
      { name: "CSS", icon: ImCss3, color: "#1572B6" }
    ]
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", icon: SiExpress, color: "#000000" },
      { name: "REST API", icon: null, color: "#FBBF24", textFallback: "API" },
      { name: "JWT", icon: null, color: "#FFFFFF", textFallback: "JWT" }
    ]
  },
  {
    title: "Database",
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "Mongoose", icon: SiMongoose, color: "#880000" },
      { name: "Redis", icon: SiRedis, color: "#FF4438" },
      { name: "Basic SQL", icon: null, color: "#336791", textFallback: "SQL" }
    ]
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#181717" },
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "Nginx", icon: SiNginx, color: "#009639" },
      { name: "Postman", icon: null, color: "#FF6C37", textFallback: "P" }
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-background/50">
      <div className="container mx-auto px-6 relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center mb-20"
        >
          <div className="relative inline-block text-center group">
             <div className="absolute inset-0 bg-primary -skew-x-[15deg] translate-y-2 scale-110 shadow-[0_0_40px_rgba(37,99,235,0.3)] group-hover:scale-115 transition-transform duration-500" />
             <h2 className="text-6xl md:text-8xl font-black text-white relative z-10 font-outfit uppercase tracking-tighter italic" style={{ textShadow: "4px 4px 0px rgba(0,0,0,0.1)"}}>Skills</h2>
          </div>
        </motion.div>

        <div className="space-y-24">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex}>
              <motion.h3 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-2xl font-black mb-10 font-outfit uppercase tracking-widest text-primary/80 border-l-4 border-primary pl-6"
              >
                {category.title}
              </motion.h3>
              
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { staggerChildren: 0.05 }
                  }
                }}
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
              >
                {category.skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div 
                      key={index}
                      variants={{
                        hidden: { opacity: 0, scale: 0.8, y: 30, rotateX: 20 },
                        visible: { opacity: 1, scale: 1, y: 0, rotateX: 0, transition: { type: "spring", stiffness: 100, damping: 12 } }
                      }}
                      whileHover={{ y: -12, scale: 1.05, rotateZ: [0, -1, 1, 0] }}
                      className="group relative flex flex-col items-center gap-4 p-8 rounded-[32px] glass hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 perspective-1000"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[32px]" />
                      
                      <motion.div 
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-12 h-12 md:w-16 md:h-16 flex items-center justify-center relative z-10 transition-transform duration-500 group-hover:scale-110" 
                        style={{ color: skill.color }}
                      >
                        {Icon ? (
                           <Icon className="w-full h-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.2)]" />
                        ) : (
                           <div className="w-12 h-12 glass rounded-2xl flex items-center justify-center text-xl font-black font-outfit" style={{color: skill.color}}>
                             {skill.textFallback || skill.name[0]}
                           </div>
                        )}
                      </motion.div>
                      <span className="text-xs font-bold text-foreground/40 group-hover:text-foreground transition-colors uppercase tracking-[0.2em] text-center relative z-10">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />
    </section>
  );
}

