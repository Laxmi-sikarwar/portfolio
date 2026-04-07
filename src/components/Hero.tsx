"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  const [text, setText] = useState("");
  const fullText = "I build scalable web applications with real-world business logic";

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-300, 300], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[95vh] flex items-center justify-center pt-24 overflow-hidden bg-background"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ultra-Premium Ambient Studio Glow - Animated */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[600px] bg-primary/5 rounded-[100%] blur-[160px] -z-10 animate-fluid" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[128px] -z-10 animate-fluid [animation-delay:2s]" />

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center gap-6"
        >
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 px-5 py-2 glass rounded-full border border-primary/20 shadow-xl shadow-primary/5"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-foreground/60">Available for innovative roles</span>
          </motion.div>

          {/* Heading without Bento Detail Cards */}
          <div className="relative mt-4">
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] max-w-4xl mx-auto uppercase">
              LAXMI <br />
              <span className="text-gradient text-4xl md:text-6xl text-gap:3">Full Stack Developer(MERN) </span>
            </h1>
          </div>


          {/* New refined typing subtext */}
          <div className="h-16 flex items-center justify-center text-lg md:text-xl font-medium text-foreground/40 max-w-2xl mx-auto italic px-4 leading-relaxed">
            &quot;{text}&quot;<span className="text-primary w-1 h-6 bg-current inline-block ml-1 animate-pulse" />
          </div>

          {/* Refined Actions */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="#projects"
                className="group relative px-10 py-5 bg-primary text-white font-black uppercase tracking-widest rounded-2xl overflow-hidden transition-all shadow-2xl shadow-primary/30 text-xs flex items-center gap-3"
              >
                <span className="relative z-10 flex items-center gap-3">
                  View Projects <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </Link>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="#contact"
                className="glass px-10 py-5 rounded-2xl font-black uppercase tracking-widest flex items-center gap-2 hover:bg-black/5 dark:hover:bg-white/5 transition-all text-xs border-2 text-foreground/60 hover:text-foreground"
              >
                Contact Me
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Subtle UI decorations */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-20">
        <div className="w-1 h-6 bg-primary rounded-full" />
      </div>
    </section>
  );
}
