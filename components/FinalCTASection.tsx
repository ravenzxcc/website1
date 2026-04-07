'use client';

import { motion } from 'motion/react';

export default function FinalCTASection() {
  return (
    <section className="relative h-[60vh] flex items-center justify-center overflow-hidden z-10">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-[#7dd3fc] via-[#c084fc] to-[#f9a8d4] mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center"
      >
        <h2 className="text-5xl md:text-8xl font-bold tracking-[0.15em] uppercase mb-8">
          Join the<br />Journey
        </h2>
        <div className="flex items-center justify-center gap-6">
          {['Instagram', 'Twitter', 'YouTube', 'Spotify'].map((social) => (
            <a
              key={social}
              href="#"
              className="text-xs md:text-sm font-mono tracking-widest uppercase text-white/60 hover:text-white transition-colors"
            >
              {social}
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
