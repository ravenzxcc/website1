'use client';

import { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ZONES = [
  { id: 'home', src: 'https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=cinematic-time-lapse-115672.mp3' },
  { id: 'gallery', src: 'https://cdn.pixabay.com/download/audio/2022/02/07/audio_673752e226.mp3?filename=ambient-piano-amp-strings-10711.mp3' },
  { id: 'contact', src: 'https://cdn.pixabay.com/download/audio/2022/10/25/audio_24419cb752.mp3?filename=emotional-cinematic-123456.mp3' }
];

export default function AudioController() {
  const [isMuted, setIsMuted] = useState(true);
  const [showTooltip, setShowTooltip] = useState(false);
  const [currentZone, setCurrentZone] = useState('home');
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio(ZONES[0].src);
    audioRef.current.loop = true;
    audioRef.current.volume = 0;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    };
  }, []);

  // Handle zone changes
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      const galleryEl = document.getElementById('gallery');
      const contactEl = document.getElementById('contact');
      
      let newZone = 'home';
      
      if (contactEl && scrollY > contactEl.offsetTop - windowHeight / 2) {
        newZone = 'contact';
      } else if (galleryEl && scrollY > galleryEl.offsetTop - windowHeight / 2) {
        newZone = 'gallery';
      }
      
      if (newZone !== currentZone) {
        setCurrentZone(newZone);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentZone]);

  // Handle track switching
  useEffect(() => {
    if (!audioRef.current || isMuted) return;

    const zone = ZONES.find(z => z.id === currentZone);
    if (!zone) return;

    // Fade out current
    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
    
    let vol = audioRef.current.volume;
    fadeIntervalRef.current = setInterval(() => {
      if (vol > 0) {
        vol -= 0.02;
        if (audioRef.current) audioRef.current.volume = Math.max(vol, 0);
      } else {
        if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        
        // Switch track and play
        if (audioRef.current) {
          audioRef.current.src = zone.src;
          audioRef.current.play().catch(e => console.log('Audio play failed:', e));
          
          // Fade in new
          fadeIntervalRef.current = setInterval(() => {
            if (vol < 0.2) {
              vol += 0.01;
              if (audioRef.current) audioRef.current.volume = Math.min(vol, 0.2);
            } else {
              if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
            }
          }, 75);
        }
      }
    }, 75);
    
  }, [currentZone, isMuted]);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);

    if (isMuted) {
      audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      let vol = audioRef.current.volume;
      fadeIntervalRef.current = setInterval(() => {
        if (vol < 0.2) {
          vol += 0.01;
          if (audioRef.current) audioRef.current.volume = Math.min(vol, 0.2);
        } else {
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        }
      }, 75);
    } else {
      let vol = audioRef.current.volume;
      fadeIntervalRef.current = setInterval(() => {
        if (vol > 0) {
          vol -= 0.01;
          if (audioRef.current) audioRef.current.volume = Math.max(vol, 0);
        } else {
          if (audioRef.current) audioRef.current.pause();
          if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
        }
      }, 75);
    }
    
    setIsMuted(!isMuted);
  };

  return (
    <div className="fixed bottom-8 left-8 z-50 flex items-center gap-4">
      <motion.button
        onClick={toggleAudio}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-white/80 hover:text-white transition-colors"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </motion.button>

      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="text-sm tracking-widest uppercase text-white/60 font-mono"
          >
            {isMuted ? 'Sound Off' : 'Sound On'}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
