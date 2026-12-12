/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CurtainReveal } from './components/CurtainReveal';
import { GallerySection } from './components/GallerySection';
import { HomeSection } from './components/HomeSection';
import { LightboxModal, LightboxPayload } from './components/LightboxModal';
import { Navbar, SectionId } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

const SECTION_IDS: SectionId[] = ['home', 'projects', 'gallery', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [heroReady, setHeroReady] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);

  const handleHeroReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track currently visible section during continuous scrolling
  useEffect(() => {
    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#15120F] text-[#F2EEE8]">
      <CurtainReveal onReady={handleHeroReady} />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main>
        <HomeSection heroReady={heroReady} onNavigate={handleNavigate} />
        <ProjectsSection onOpenLightbox={setLightboxItem} />
        <GallerySection onOpenLightbox={setLightboxItem} />
        <ContactSection onNavigate={handleNavigate} />
      </main>

      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
