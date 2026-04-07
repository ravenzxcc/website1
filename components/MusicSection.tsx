'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const albums = [
  {
    title: 'ECHOES OF TOMORROW',
    year: '2025',
    cover: 'https://picsum.photos/seed/album1/800/800',
  },
  {
    title: 'NEON DREAMS',
    year: '2023',
    cover: 'https://picsum.photos/seed/album2/800/800',
  },
  {
    title: 'FIRST LIGHT',
    year: '2021',
    cover: 'https://picsum.photos/seed/album3/800/800',
  },
];

export default function MusicSection() {
  return (
    <section id="music" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20 flex flex-col items-end text-right"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-[0.1em] uppercase mb-4">Discography</h2>
        <div className="w-24 h-[1px] bg-white/30" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {albums.map((album, index) => (
          <motion.div
            key={album.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="group cursor-pointer"
          >
            <div className="relative aspect-square overflow-hidden mb-6 rounded-sm">
              <Image
                src={album.cover}
                alt={album.title}
                fill
                referrerPolicy="no-referrer"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
            </div>
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold tracking-widest uppercase">{album.title}</h3>
              <span className="text-sm font-mono text-white/50">{album.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
