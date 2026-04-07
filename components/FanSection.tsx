'use client';

import { motion } from 'motion/react';

export default function FanSection() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 max-w-3xl mx-auto relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-[0.1em] uppercase mb-6">Community</h2>
        <p className="text-white/60 font-mono text-sm md:text-base tracking-widest uppercase mb-12">
          Join the inner circle for exclusive updates, early ticket access, and behind-the-scenes content.
        </p>

        <form className="flex flex-col md:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="ENTER YOUR EMAIL"
            className="flex-1 bg-transparent border border-white/20 px-6 py-4 text-sm font-mono tracking-widest text-white placeholder:text-white/30 focus:outline-none focus:border-white/60 transition-colors rounded-sm"
          />
          <button
            type="submit"
            className="px-8 py-4 bg-white text-black text-sm font-bold tracking-widest uppercase hover:bg-white/90 transition-colors rounded-sm"
          >
            Subscribe
          </button>
        </form>
      </motion.div>
    </section>
  );
}
