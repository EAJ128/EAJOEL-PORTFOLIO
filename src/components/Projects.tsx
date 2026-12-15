import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock } from 'lucide-react';

// Project screenshots live in public/images/projects/
const PROJECT_LINKS = [
  { name: 'ORION', tag: 'Finds better routes using weather conditions and keeps drivers safer', url: 'https://orion-logistics-route.vercel.app/', image: '/images/projects/orion.jpg' },
  { name: 'VEDHA MIND', tag: 'Ayurvedic medicine patent and licensing help, with confidential research storage', url: 'https://vedha-mind.vercel.app/', image: '/images/projects/vedha-mind.jpg' },
  { name: 'PRODUCTIVE HUB', tag: 'Tracks your workouts, reading and coding to keep each day productive', url: 'https://eaj-productive-focus-hub.vercel.app/', image: '/images/projects/productive-hub.jpg' },
  { name: 'FISH LOGISTICS', tag: 'Sea forecasts, safety alerts and a seafood marketplace for fishing communities, in English and Tamil', url: 'https://fish-logistics.vercel.app/', image: '/images/projects/fish-logistics.jpg' },
];

function Preview({ src, name }: { src: string; name: string }) {
  const [missing, setMissing] = useState(false);
  return missing ? (
    <div className="aspect-[2/1] flex flex-col items-center justify-center gap-3 bg-slate-950 text-cyan-400 font-mono text-xs">
      <Lock size={28} />
      <span>{name} // PREVIEW</span>
    </div>
  ) : (
    <img src={src} alt={`${name} screenshot`} onError={() => setMissing(true)} className="aspect-[2/1] w-full object-cover object-left-top" />
  );
}

export default function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const slide = (dir: number) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.7, behavior: 'smooth' });
  const arrow = 'p-2 glass text-cyan-400 cursor-pointer';

  return (
    <section id="projects" className="min-h-screen flex items-center py-24 bg-[#020617] relative overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-mono text-xs text-blue-400 font-bold tracking-[0.3em] uppercase mb-2">My work</h2>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-gradient tracking-tight">Projects</h3>
          </div>
          <div className="flex gap-2 lg:hidden">
            <button type="button" onClick={() => slide(-1)} className={arrow} aria-label="Previous project"><ChevronLeft size={18} /></button>
            <button type="button" onClick={() => slide(1)} className={arrow} aria-label="Next project"><ChevronRight size={18} /></button>
          </div>
        </div>

        <div ref={track} data-lenis-prevent-horizontal className="flex gap-6 overflow-x-auto snap-x snap-mandatory py-10 px-6 -mx-4">
          {PROJECT_LINKS.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
              className="snap-start shrink-0 w-[85%] sm:w-[60%] lg:w-auto lg:flex-1 lg:min-w-0 project-card glass overflow-hidden">
              <Preview src={p.image} name={p.name} />
              <div className="p-5 flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display font-bold text-lg text-zinc-100">{p.name}</h4>
                  <p className="text-slate-400 text-xs mt-1">{p.tag}</p>
                </div>
                <ArrowUpRight size={20} className="text-cyan-400 shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
