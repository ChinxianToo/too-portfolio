'use client';

import Navigation from './navigation';
import ParticleBackground from './particleBackground';
import HeroSection from './hero';
import ExperienceSection from './experience';
import SkillsSection from './skills';
import EducationSection from './education';
import ContactSection from './contact';
import { useMounted } from './hooks';

export default function Profile() {
  const mounted = useMounted();

  if (!mounted) return null;

  return (
    <div className="relative min-h-screen bg-black text-foreground overflow-x-hidden">
      <ParticleBackground />
      <Navigation />

      <main className="relative z-10">
        <HeroSection />
        <ExperienceSection />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <footer className="relative z-10 border-t border-cyan-500/20 bg-black/50 backdrop-blur-sm py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 Too Chin Xian. Crafted with precision and passion.</p>
        </div>
      </footer>
    </div>
  );
}
