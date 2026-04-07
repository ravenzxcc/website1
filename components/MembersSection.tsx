'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const members = [
  {
    name: 'ELARA',
    role: 'Lead Vocals',
    image: 'https://picsum.photos/seed/elara/600/800',
  },
  {
    name: 'KAI',
    role: 'Lead Guitar',
    image: 'https://picsum.photos/seed/kai/600/800',
  },
  {
    name: 'NOVA',
    role: 'Bass & Synth',
    image: 'https://picsum.photos/seed/nova/600/800',
  },
  {
    name: 'JAX',
    role: 'Drums',
    image: 'https://picsum.photos/seed/jax/600/800',
  },
];

export default function MembersSection() {
  return (
    <section id="members" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-[0.1em] uppercase mb-4">The Band</h2>
        <div className="w-24 h-[1px] bg-white/30" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {members.map((member, index) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-[3/4] overflow-hidden rounded-sm cursor-pointer"
          >
            <Image
              src={member.image}
              alt={member.name}
              fill
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-1000 group-hover:scale-110 group-hover:rotate-1"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
            
            <div className="absolute bottom-0 left-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <h3 className="text-2xl font-bold tracking-widest uppercase mb-1">{member.name}</h3>
              <p className="text-sm font-mono text-white/60 uppercase tracking-wider">{member.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
