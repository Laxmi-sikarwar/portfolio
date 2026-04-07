"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-black mb-6 font-outfit uppercase tracking-tighter">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1.5 bg-primary rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-stretch max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-10"
          >
            <div className="space-y-6">
              <h3 className="text-4xl md:text-5xl font-black font-outfit leading-tight uppercase tracking-tighter">
                Let&apos;s build <br /> something <span className="text-primary italic">Legendary</span>
              </h3>
              <p className="text-xl text-foreground/50 leading-relaxed font-light max-w-md">
                Feel free to contact me for job opportunities, freelance projects, or collaboration. I am always open to learning and working on new projects.
              </p>
            </div>

            <div className="grid gap-6">
              {[
                { icon: Mail, label: "Email", value: "laxmisikarwar14@gmail.com", color: "bg-blue-500/10 text-blue-500" },
                { icon: Phone, label: "Phone", value: "8319183535", color: "bg-emerald-500/10 text-emerald-500" },
                { icon: MapPin, label: "Location", value: "Rajasthan, India", color: "bg-purple-500/10 text-purple-500" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-6 rounded-3xl glass hover:border-primary transition-all duration-300 group">
                  <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <item.icon size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-1">{item.label}</p>
                    <p className="text-lg font-bold font-outfit">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/10 rounded-[40px] blur-3xl opacity-50" />
            <form className="relative glass p-10 md:p-14 rounded-[40px] space-y-8 border-2 border-white/10 shadow-2xl">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all font-medium"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all font-medium"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Subject</label>
                <input 
                  type="text" 
                  placeholder="Tell me about your project"
                  className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all font-medium"
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 ml-1">Message</label>
                <textarea 
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full bg-black/5 dark:bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all font-medium resize-none"
                />
              </div>
              <button 
                type="submit" 
                className="w-full bg-primary text-white font-black uppercase tracking-[0.2em] py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/30"
              >
                Send Message <Send size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

