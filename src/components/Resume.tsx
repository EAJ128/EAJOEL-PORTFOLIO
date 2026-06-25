import { useState } from 'react';
import { motion } from 'motion/react';
import { Download, FileText, CheckCircle, GraduationCap, Briefcase, Award, Loader2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Resume() {
  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleResumeDownload = () => {
    setDownloading(true);
    
    // Simulate compilation of resume bytes
    setTimeout(() => {
      setDownloading(false);
      setDownloaded(true);
      
      // Trigger a direct download of a beautiful formatted Markdown/HTML Resume representation
      const resumeContent = `
=========================================
ABISHEK JOEL E - FULL STACK DEVELOPER CV
=========================================
Email: ${PERSONAL_INFO.email}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}
Location: ${PERSONAL_INFO.location}

SUMMARY:
A passionate, results-driven Full Stack Developer specialized in crafting robust 
end-to-end architectures, modern React interfaces, secure API layouts, and database schemas.

EDUCATION:
- ${PERSONAL_INFO.education[0].degree}
  Institution: ${PERSONAL_INFO.education[0].institution}
  Period: ${PERSONAL_INFO.education[0].period}
  Grade: ${PERSONAL_INFO.education[0].grade}

WORK EXPERIENCE:
${PERSONAL_INFO.experience.map(exp => `
- ${exp.role} | ${exp.company}
  Period: ${exp.period}
  Summary: ${exp.description}
  Key Deliverables:
  * Built dynamic components with optimized state lifecycles.
  * Formulated highly responsive layout systems.
  * Conducted query diagnostics and schema migrations.
`).join('\n')}

TECHNICAL SKILLS:
- Languages: TypeScript, JavaScript, SQL (Postgres), HTML5, CSS3, JSON
- Frameworks/Libraries: React 18/19, Express.js, Node.js, Tailwind CSS, Motion
- Dev Tools: Git, GitHub, Docker, Redis, Firebase, Vite, Postman, Jest
      `;
      
      const blob = new Blob([resumeContent.trim()], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Abishek_Joel_E_Resume.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Reset checked success status after some time
      setTimeout(() => setDownloaded(false), 4000);
    }, 1500);
  };

  return (
    <section id="resume" className="py-24 bg-[#020617] relative overflow-hidden">
      {/* Visual background lights */}
      <div className="glow-orb orb-1 top-1/4 left-1/2 -translate-x-1/2" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16" id="resume-heading">
          <h2 className="font-mono text-xs text-blue-400 font-bold tracking-[0.3em] uppercase mb-2">Qualifications</h2>
          <h3 className="font-display font-bold text-3xl sm:text-4xl text-gradient tracking-tight">
            PORTFOLIO RESUME & CREDENTIALS
          </h3>
          <p className="text-slate-400 font-sans text-xs sm:text-sm mt-3 font-light max-w-xl mx-auto">
            A comprehensive overview of my academic foundation, internship roles, and technical project experience.
          </p>
        </div>

        {/* Outer glassmorphic resume layout */}
        <div 
          className="rounded-2xl glass overflow-hidden"
          id="resume-document-container"
        >
          {/* Virtual Doc Header bar */}
          <div className="flex items-center justify-between px-6 py-4 bg-slate-900/60 border-b border-white/5">
            <div className="flex items-center gap-2">
              <FileText size={15} className="text-blue-400" />
              <span className="font-mono text-xs font-semibold text-zinc-300">ABISHEK_JOEL</span>
            </div>

            {/* Premium Download Action Trigger button */}
            <button
              onClick={handleResumeDownload}
              disabled={downloading}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg font-display text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                downloaded
                  ? 'bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-white/10 hover:bg-white/15 text-blue-400 border border-white/10 hover:scale-[1.02] active:scale-95'
              }`}
              id="resume-download-btn"
            >
              {downloading ? (
                <>
                  <Loader2 size={13} className="animate-spin" />
                  <span>Compiling...</span>
                </>
              ) : downloaded ? (
                <>
                  <CheckCircle size={13} className="animate-bounce" />
                  <span>Downloaded!</span>
                </>
              ) : (
                <>
                  <Download size={13} />
                  <span>Download CV</span>
                </>
              )}
            </button>
          </div>

          {/* Simulated Printed Document layout */}
          <div className="p-8 md:p-12 space-y-10" id="resume-document-content">
            
            {/* CV Identity section */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-8 border-b border-white/5">
              <div className="space-y-1">
                <h4 className="font-display font-bold text-2xl text-gradient">{PERSONAL_INFO.name}</h4>
                <p className="font-mono text-xs text-blue-400 font-semibold uppercase tracking-wider">{PERSONAL_INFO.title}</p>
                <p className="text-slate-400 text-xs font-light max-w-md mt-1">{PERSONAL_INFO.tagline}</p>
              </div>
              <div className="space-y-1 font-mono text-[10px] text-slate-400 sm:text-right">
                <p>{PERSONAL_INFO.email}</p>
                <p>{PERSONAL_INFO.location}</p>
                <p className="text-blue-400 hover:underline"><a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">github.com/AbishekJoel</a></p>
                <p className="text-blue-400 hover:underline"><a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/abishek-joel-e</a></p>
              </div>
            </div>

            {/* CV Section: Experience */}
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <Briefcase size={16} className="text-blue-400" />
                <h5 className="font-display font-bold text-sm text-zinc-100 uppercase tracking-wider">Professional Experience</h5>
              </div>

              <div className="space-y-8 pl-3 border-l border-white/5">
                {PERSONAL_INFO.experience.map((exp, expIdx) => (
                  <div key={expIdx} className="relative space-y-2" id={`resume-exp-${expIdx}`}>
                    {/* Visual Timeline bullet */}
                    <div className="absolute -left-[16.5px] top-1.5 w-2 h-2 rounded-full bg-slate-950 border border-blue-400" />
                    
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
                      <h6 className="font-display font-bold text-sm text-zinc-200">{exp.role}</h6>
                      <span className="font-mono text-[10px] text-slate-500">{exp.period}</span>
                    </div>

                    <p className="font-mono text-xs text-blue-400/90 font-medium">{exp.company}</p>
                    <p className="text-slate-400 font-sans text-xs leading-relaxed font-light">{exp.description}</p>

                    <ul className="list-disc list-inside space-y-1 pl-1 pt-1 text-slate-400 font-sans text-xs font-light">
                      {exp.bullets.map((bullet, bulletIdx) => (
                        <li key={bulletIdx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* CV Section: Education */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap size={16} className="text-blue-400" />
                <h5 className="font-display font-bold text-sm text-zinc-100 uppercase tracking-wider">Education Credentials</h5>
              </div>

              <div className="pl-3 border-l border-white/5 space-y-1 relative" id="resume-edu-0">
                <div className="absolute -left-[16.5px] top-1.5 w-2 h-2 rounded-full bg-slate-950 border border-blue-400" />
                
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1">
                  <h6 className="font-display font-bold text-sm text-zinc-200">
                    {PERSONAL_INFO.education[0].degree}
                  </h6>
                  <span className="font-mono text-[10px] text-slate-500">
                    {PERSONAL_INFO.education[0].period}
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                  <p>{PERSONAL_INFO.education[0].institution}</p>
                  <p>{PERSONAL_INFO.education[0].location}</p>
                </div>
                <p className="font-mono text-xs font-semibold text-emerald-400">{PERSONAL_INFO.education[0].grade}</p>
              </div>
            </div>

            {/* CV Section: Awards & Open-source */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Award size={16} className="text-blue-400" />
                <h5 className="font-display font-bold text-sm text-zinc-100 uppercase tracking-wider">Honors & Awards</h5>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pl-3" id="resume-awards">
                {PERSONAL_INFO.awards.map((award, awardIdx) => (
                  <div key={awardIdx} className="p-3.5 rounded-xl bg-slate-950/80 border border-white/5">
                    <h6 className="font-display font-semibold text-xs text-zinc-200 mb-1">{award.title}</h6>
                    <p className="text-slate-400 font-sans text-[11px] leading-relaxed font-light">{award.detail}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
