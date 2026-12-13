import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';

import Resume from './components/Resume';
import Contact from './components/Contact';
import { ScrollLight, Reveal } from './components/ScrollFx';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from './data';
import { ChevronUp, Cpu, Heart } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Hardcoded profile avatar path from generate_image action
  const developerAvatar = '/images/EAJOEL.png';

  // Section observer on scroll to update active nav state
  useEffect(() => {
    const handleScroll = () => {
      // Show/hide scroll top button
      setShowScrollTop(window.scrollY > 400);

      const sections = ['home', 'skills', 'projects', 'resume', 'contact'];
      const scrollPosition = window.scrollY + 120; // offset

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keep the address bar clean: in-page links scroll without adding #section
  useEffect(() => {
    const clean = () => history.replaceState(null, '', window.location.pathname + window.location.search);
    const handleClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest('a[href^="#"]');
      if (!link) return;
      e.preventDefault();
      document.getElementById(link.getAttribute('href')!.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    };
    // Old shared links such as /#contact still land on the section
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
      clean();
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleExploreProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div id="root-app-container" className="min-h-screen bg-zinc-950 text-zinc-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      <ScrollLight />

      {/* Sleek sticky header Navbar */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Page scroll elements container */}
      <main className="relative z-10">
        
        {/* Home / Hero Section */}
        <Hero 
          onExploreProjects={handleExploreProjects}
          developerAvatar={developerAvatar}
        />

        {/* Skills Section */}
        <Reveal><Skills /></Reveal>



        {/* Credentials / CV Section */}
        <Reveal><Resume /></Reveal>

        {/* Contact/Transmit outbox Section */}
        <Reveal><Contact /></Reveal>

      </main>

      {/* Elegant minimalist structural footer */}
      <footer className="py-12 bg-zinc-950 border-t border-zinc-900 text-center" id="main-footer">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500">
          
          

          

          <p id="footer-copyright">
            &copy; {new Date().getFullYear()} Abishek Joel. All rights reserved.
          </p>

        </div>
      </footer>



      {/* Float Scroll-to-top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-24 p-2.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-cyan-400 transition-colors cursor-pointer shadow-lg shadow-black/40 z-40"
            title="Scroll to top"
            id="scroll-to-top-btn"
          >
            <ChevronUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
