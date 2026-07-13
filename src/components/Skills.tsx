import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { SKILLS } from '../data';

// Helper to resolve Lucide icons dynamically or safely fall back
function SkillIcon({ name, size = 16, className = '' }: { name: string; size?: number; className?: string }) {
  // Map strings to Lucide icon components
  const iconMap: Record<string, any> = {
    Layout: Icons.Layout,
    Server: Icons.Server,
    GitBranch: Icons.GitBranch,
    Atom: Icons.Atom,
    Code2: Icons.Code2,
    Wind: Icons.Wind,
    FileCode: Icons.FileCode,
    Cpu: Icons.Cpu,
    Activity: Icons.Activity,
    Terminal: Icons.Terminal,
    Network: Icons.Network,
    Workflow: Icons.Workflow,
    Database: Icons.Database,
    Zap: Icons.Zap,
    GitMerge: Icons.GitMerge,
    Container: Icons.Container,
    Flame: Icons.Flame,
    Sparkles: Icons.Sparkles,
    ClipboardCheck: Icons.ClipboardCheck
  };

  const ResolvedIcon = iconMap[name] || Icons.Code;
  return <ResolvedIcon size={size} className={className} />;
}

export default function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };

  const progressVariants = (level: number) => ({
    hidden: { width: 0 },
    visible: { 
      width: `${level}%`,
      transition: { duration: 1, ease: 'easeOut' }
    }
  });

  return (
    <section id="skills" className="py-24 bg-[#020617] relative overflow-hidden">
      {/* Immersive Glow Orb */}
      <div className="glow-orb orb-2 top-1/2 right-[-200px] -translate-y-1/2" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16" id="skills-heading">
          <h2 className="font-mono text-xs text-blue-400 font-bold tracking-[0.3em] uppercase mb-2">Technical Core</h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-gradient tracking-tight">
            My Professional Stack
          </h3>
          <p className="text-slate-400 font-sans text-xs sm:text-sm mt-3 font-light">
            An extensive breakdown of full-stack developer technologies, database engines, and tooling systems that I actively use.
          </p>
        </div>

        {/* Skills Group Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10"
          id="skills-bento-grid"
        >
          {SKILLS.map((group, groupIdx) => (
            <motion.div
              key={group.category}
              variants={cardVariants}
              className="p-6 rounded-2xl glass hover:bg-white/5 hover:scale-[1.01] transition-all flex flex-col h-full"
              id={`skills-card-${groupIdx}`}
            >
              {/* Group Title Header */}
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <div className="p-2 h-9 w-9 rounded-lg bg-slate-900 border border-white/5 flex items-center justify-center text-blue-400">
                  <SkillIcon name={group.icon} size={18} />
                </div>
                <h4 className="font-display font-bold text-sm tracking-wide text-zinc-100 uppercase">
                  {group.category}
                </h4>
              </div>

              {/* Skills Itemized List */}
              <div className="space-y-5 flex-1 flex flex-col justify-between">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2" id={`skill-item-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    <div className="flex justify-between items-center text-xs">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <SkillIcon name={skill.icon} size={13} className="text-zinc-500" />
                        <span className="font-sans font-medium">{skill.name}</span>
                      </div>
                      <span className="font-mono text-[10px] text-blue-400 font-semibold">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="h-1.5 w-full bg-slate-950/80 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        variants={progressVariants(skill.level)}
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        

      </div>
    </section>
  );
}
