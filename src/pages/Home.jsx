import React, { useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import BackToTop from '@/components/BackToTop';
import SettingsSync from '@/components/SettingsSync';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Expertise from '@/components/sections/Expertise';
import Research from '@/components/sections/Research';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Education from '@/components/sections/Education';
import Certifications from '@/components/sections/Certifications';
import Contact from '@/components/sections/Contact';

export default function Home() {
  const { lang } = useLanguage();

  // re-trigger lang-fade animation on language change for content blocks
  useEffect(() => {
    document.querySelectorAll('.lang-fade').forEach((el) => {
      el.classList.remove('lang-fade');
      void (/** @type {HTMLElement} */ (el)).offsetWidth;
      el.classList.add('lang-fade');
    });
  }, [lang]);

  return (
    <div className="min-h-screen bg-ink">
      <SettingsSync />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Research />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </div>
  );
}
