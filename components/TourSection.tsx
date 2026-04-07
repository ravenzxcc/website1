'use client';

import { motion } from 'motion/react';

const tourDates = [
  { date: 'OCT 12', city: 'LONDON, UK', venue: 'O2 ARENA', status: 'SOLD OUT' },
  { date: 'OCT 15', city: 'PARIS, FR', venue: 'ACCOR ARENA', status: 'AVAILABLE' },
  { date: 'OCT 18', city: 'BERLIN, DE', venue: 'MERCEDES-BENZ ARENA', status: 'AVAILABLE' },
  { date: 'OCT 22', city: 'TOKYO, JP', venue: 'TOKYO DOME', status: 'SOLD OUT' },
  { date: 'NOV 05', city: 'NEW YORK, US', venue: 'MADISON SQUARE GARDEN', status: 'AVAILABLE' },
];

export default function TourSection() {
  return (
    <section id="tour" className="py-32 px-6 md:px-12 max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="mb-20"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-[0.1em] uppercase mb-4">Live</h2>
        <div className="w-24 h-[1px] bg-white/30" />
      </motion.div>

      <div className="flex flex-col gap-4">
        {tourDates.map((show, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group flex flex-col md:flex-row items-start md:items-center justify-between p-6 glass-panel hover:bg-white/5 transition-colors duration-300 rounded-sm"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 mb-6 md:mb-0">
              <span className="text-xl font-mono text-white/80 w-24">{show.date}</span>
              <div>
                <h3 className="text-xl font-bold tracking-widest uppercase">{show.city}</h3>
                <p className="text-sm font-mono text-white/50 uppercase">{show.venue}</p>
              </div>
            </div>
            
            <button
              disabled={show.status === 'SOLD OUT'}
              className={`px-8 py-3 text-sm font-bold tracking-widest uppercase transition-all duration-300 border ${
                show.status === 'SOLD OUT'
                  ? 'border-white/10 text-white/30 cursor-not-allowed'
                  : 'border-white/30 text-white hover:bg-white hover:text-black'
              }`}
            >
              {show.status === 'SOLD OUT' ? 'Sold Out' : 'Tickets'}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
