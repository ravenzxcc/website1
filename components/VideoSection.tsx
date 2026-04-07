'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Play } from 'lucide-react';

const videos = [
  {
    title: 'MIDNIGHT SUN',
    views: '2.4M Views',
    thumbnail: 'https://picsum.photos/seed/video1/1280/720',
  },
  {
    title: 'LOST IN THE ECHO',
    views: '1.8M Views',
    thumbnail: 'https://picsum.photos/seed/video2/1280/720',
  },
];

export default function VideoSection() {
  return (
    <section id="videos" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-[0.1em] uppercase mb-4">Visuals</h2>
        <div className="w-24 h-[1px] bg-white/30" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {videos.map((video, index) => (
          <motion.div
            key={video.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="group relative aspect-video overflow-hidden rounded-sm cursor-pointer"
          >
            <Image
              src={video.thumbnail}
              alt={video.title}
              fill
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full glass-panel flex items-center justify-center transform scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500">
                <Play className="text-white ml-1" size={24} />
              </div>
            </div>

            <div className="absolute bottom-0 left-0 p-6 w-full bg-gradient-to-t from-black/80 to-transparent">
              <h3 className="text-xl font-bold tracking-widest uppercase mb-1">{video.title}</h3>
              <p className="text-xs font-mono text-white/60 uppercase">{video.views}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
