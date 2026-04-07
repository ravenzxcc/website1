'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

const photos = [
  { src: 'https://picsum.photos/seed/gal1/800/1200', aspect: 'aspect-[2/3]' },
  { src: 'https://picsum.photos/seed/gal2/1200/800', aspect: 'aspect-[3/2]' },
  { src: 'https://picsum.photos/seed/gal3/800/800', aspect: 'aspect-square' },
  { src: 'https://picsum.photos/seed/gal4/1200/1600', aspect: 'aspect-[3/4]' },
  { src: 'https://picsum.photos/seed/gal5/1600/900', aspect: 'aspect-video' },
  { src: 'https://picsum.photos/seed/gal6/800/1000', aspect: 'aspect-[4/5]' },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-32 px-6 md:px-12 max-w-7xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20 flex flex-col items-center text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-[0.1em] uppercase mb-4">Gallery</h2>
        <div className="w-24 h-[1px] bg-white/30" />
      </motion.div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {photos.map((photo, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`relative w-full overflow-hidden rounded-sm group cursor-pointer ${photo.aspect}`}
          >
            <Image
              src={photo.src}
              alt={`Gallery image ${index + 1}`}
              fill
              referrerPolicy="no-referrer"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
