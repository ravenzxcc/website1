import Navbar from '@/components/Navbar';
import ThreeBackground from '@/components/ThreeBackground';
import AudioController from '@/components/AudioController';
import HeroSection from '@/components/HeroSection';
import MembersSection from '@/components/MembersSection';
import MusicSection from '@/components/MusicSection';
import VideoSection from '@/components/VideoSection';
import GallerySection from '@/components/GallerySection';
import TourSection from '@/components/TourSection';
import FanSection from '@/components/FanSection';
import FinalCTASection from '@/components/FinalCTASection';

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-white/20">
      <ThreeBackground />
      <AudioController />
      <Navbar />
      
      <HeroSection />
      <MembersSection />
      <MusicSection />
      <VideoSection />
      <GallerySection />
      <TourSection />
      <FanSection />
      <FinalCTASection />
      
      <footer className="py-8 text-center border-t border-white/10 relative z-10">
        <p className="text-xs font-mono tracking-widest text-white/40 uppercase">
          &copy; {new Date().getFullYear()} AURA. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
