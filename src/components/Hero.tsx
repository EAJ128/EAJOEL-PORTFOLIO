import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Mail, Sparkles, MapPin, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onExploreProjects: () => void;
  developerAvatar: string;
}

export default function Hero({ onExploreProjects, developerAvatar }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#020617]"
    >
      {/* Immersive UI Glow Orbs */}
      <div className="glow-orb orb-1 top-[-100px] right-[-100px]" />
      <div className="glow-orb orb-2 bottom-[-50px] left-[-50px]" />

      {/* Cyber Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative w-full">
        
        {/* Left Side: Dynamic Copy & Intro */}
        <div className="md:col-span-7 flex flex-col space-y-6 text-left" id="hero-left-col">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="self-start flex items-center gap-2 px-3 py-1 rounded-full glass"
            id="hero-status-badge"
          >
            
          </motion.div>

          {/* Headline Suite */}
          <div className="space-y-3" id="hero-headlines">
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-mono text-xs md:text-sm text-blue-400 font-semibold tracking-widest uppercase"
            >
            </motion.h2>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-gradient tracking-tight leading-none"
              id="hero-developer-name"
            >
              {PERSONAL_INFO.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-display font-semibold text-xl sm:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-violet-500 tracking-tight"
              id="hero-developer-title"
            >
              {PERSONAL_INFO.title}
            </motion.div>
          </div>

          {/* Executive Summary Statement */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed max-w-xl font-light"
            id="hero-developer-bio"
          >
            {PERSONAL_INFO.bio}
          </motion.p>

          {/* Quick Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="grid grid-cols-2 gap-4 border-y border-zinc-800/50 py-5 max-w-sm"
            id="hero-quick-stats"
          >
            <div>
              <p className="font-display font-bold text-2xl text-gradient">8.99</p>
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wide">Cgpa Score</p>
            </div>
            <div>
              <p className="font-display font-bold text-2xl text-gradient">4+</p>
              <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wide">Major Projects</p>
            </div>
          </motion.div>

          {/* Interaction Hub & Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 items-center"
            id="hero-cta-buttons"
          >
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-400 hover:to-indigo-500 font-display font-semibold text-xs tracking-wide text-white shadow-lg shadow-blue-500/15 flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all cursor-pointer"
              id="cta-explore-projects"
            >
              <span>Reach out</span>
              <ArrowRight size={14} />
            </a>


            <a
              href="/Abishek_Joel_E_Resume.pdf"
              download="Abishek_Joel_E_Resume.pdf"
              className="px-5 py-2.5 rounded-lg bg-transparent hover:bg-white/5 text-zinc-400 hover:text-zinc-100 font-display text-xs flex items-center gap-2 border border-transparent hover:border-zinc-800/40 transition-all"
              id="cta-view-resume-link"
            >
              <Download size={14} />
              <span>Get Resume</span>
            </a>
          </motion.div>

          {/* Social Icons Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="flex items-center gap-4 text-zinc-500 text-xs font-mono"
            id="hero-social-strip"
          >
            <span className="uppercase tracking-wider text-[10px]">Follow Network:</span>
            <div className="flex items-center gap-3">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-blue-400 transition-colors"
                id="hero-social-github"
              >
                <Github size={16} />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-zinc-500 hover:text-blue-400 transition-colors"
                id="hero-social-linkedin"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-zinc-500 hover:text-blue-400 transition-colors"
                id="hero-social-email"
              >
                <Mail size={16} />
              </a>
            </div>
            <span className="text-zinc-800">|</span>
            <span className="text-[10px] text-zinc-500 flex items-center gap-1">
              <MapPin size={11} className="text-blue-400" />
              {PERSONAL_INFO.location}
            </span>
          </motion.div>

        </div>

        {/* Right Side: Professional Glassmorphic Profile Card */}
        <div className="md:col-span-5 flex justify-center md:justify-end relative z-[45]" id="hero-right-col">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, type: 'spring', stiffness: 80 }}
            className="relative w-72 h-80 sm:w-80 sm:h-[384px] rounded-3xl p-1 bg-transparent flex items-center justify-center animate-float"
            id="hero-profile-card"
          >
            {/* Immersive UI Background blur highlight behind avatar */}
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

            {/* Glass frame */}
            <div className="relative w-full h-full glass rounded-3xl p-1 flex items-center justify-center">
              
              {/* Profile Avatar Image */}
              <div className="w-full h-full rounded-[20px] overflow-hidden bg-slate-900 border border-zinc-800/30 relative group" id="hero-profile-img-container">
                <img
                  src={developerAvatar}
                  alt={PERSONAL_INFO.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[25%] group-hover:grayscale-0"
                  id="hero-profile-avatar-img"
                />
                {/* Hover Overlay info */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  
                  <h4 className="font-display font-bold text-zinc-100 text-sm">{PERSONAL_INFO.name}</h4>
                  <p className="font-mono text-[9px] text-zinc-400">Developer</p>
                </div>
              </div>

              {/* Absolute glass badge in bottom-right matching HTML design specs */}
              

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
