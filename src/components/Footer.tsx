"use client";

import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="py-20 relative overflow-hidden border-t border-white/5 bg-background/50">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Link href="/" className="text-3xl font-black tracking-tighter uppercase font-outfit">
              Laxmi<span className="text-primary">.</span>
            </Link>
            <p className="text-foreground/40 text-sm font-bold tracking-widest uppercase">
              MERN Developer | React | Node.js | MongoDB | Building Scalable Web Apps
            </p>
          </div>

          <div className="flex items-center gap-6">
            {[
              { icon: FaGithub, href: "https://github.com/laxmi-sikarwar" },
              { icon: FaLinkedin, href: "https://linkedin.com/in/laxmi-sikarwar" },
              { icon: FaTwitter, href: "#" }
            ].map((social, i) => (
              <Link 
                key={i} 
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 rounded-2xl glass flex items-center justify-center hover:bg-primary hover:text-white hover:scale-110 active:scale-95 transition-all duration-300"
              >
                <social.icon size={22} />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-foreground/30 text-xs font-bold uppercase tracking-[0.2em]">
            &copy; 2026 Laxmi Sikarwar. All rights reserved. Built with Next.js and Tailwind CSS.
          </p>
          <div className="flex items-center gap-8">
            <Link href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/30 hover:text-primary transition-colors">Privacy</Link>
            <Link href="#" className="text-xs font-bold uppercase tracking-[0.2em] text-foreground/30 hover:text-primary transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

