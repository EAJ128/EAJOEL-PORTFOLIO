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
  const [active, setActive] = useState(0);

  // Center the chosen card inside the track, without moving the page
  const goTo = (i: number) => {
    const el = track.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
  };

  // Track which card is nearest the middle as the person swipes or scrolls
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const gaps = Array.from(el.children as HTMLCollectionOf<HTMLElement>, (c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - middle));
    setActive(gaps.indexOf(Math.min(...gaps)));
  };

  const arrow = 'p-3 glass text-cyan-400 cursor-pointer disabled:opacity-30 disabled:cursor-default';

  return (
    <section id="projects" className="min-h-screen flex items-center py-16 bg-[#020617] relative overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <h2 className="font-mono text-xs text-blue-400 font-bold tracking-[0.3em] uppercase mb-2">My work</h2>
            <h3 className="font-display font-bold text-3xl sm:text-4xl text-gradient tracking-tight">Projects</h3>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} className={arrow} aria-label="Previous project"><ChevronLeft size={22} /></button>
            <button type="button" onClick={() => goTo(active + 1)} disabled={active === PROJECT_LINKS.length - 1} className={arrow} aria-label="Next project"><ChevronRight size={22} /></button>
          </div>
        </div>

        <div ref={track} onScroll={onScroll} data-lenis-prevent-horizontal className="relative flex gap-6 overflow-x-auto snap-x snap-mandatory py-6 px-[6%] lg:px-[15%] -mx-6">
          {PROJECT_LINKS.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer"
              className="snap-center shrink-0 w-full project-card glass overflow-hidden">
              <Preview src={p.image} name={p.name} />
              <div className="p-5 flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display font-bold text-xl sm:text-2xl text-zinc-100">{p.name}</h4>
                  <p className="text-slate-400 text-sm sm:text-base mt-2">{p.tag}</p>
                </div>
                <ArrowUpRight size={26} className="text-cyan-400 shrink-0" />
              </div>
            </a>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {PROJECT_LINKS.map((p, i) => (
            <button key={p.name} type="button" onClick={() => goTo(i)} aria-current={i === active}
              className={`py-2 border-b-2 font-mono text-[11px] tracking-widest cursor-pointer ${i === active ? 'border-cyan-400 text-cyan-400' : 'border-transparent text-slate-500 hover:text-slate-300'}`}>
              {p.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
