import { ReactNode, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';

/** Progress beam on scroll, plus a light that follows the mouse and a target lock on links and buttons. */
export function ScrollLight() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const light = useRef<HTMLDivElement>(null);
  const reticle = useRef<HTMLDivElement>(null);

  // Eased mouse-wheel scrolling
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.09 });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    let x = 0, y = 0, frame = 0;
    let seen = false;

    const draw = () => {
      frame = 0;
      const l = light.current, r = reticle.current;
      if (!l || !r) return;
      const target = document.elementFromPoint(x, y)?.closest('a, button');
      const box = target?.getBoundingClientRect();
      const w = box ? box.width + 14 : 34;
      const h = box ? box.height + 14 : 34;
      const cx = box ? box.left + box.width / 2 : x;
      const cy = box ? box.top + box.height / 2 : y;
      l.style.transform = `translate(${x}px, ${y}px)`;
      r.style.transform = `translate(${cx - w / 2}px, ${cy - h / 2}px)`;
      r.style.width = `${w}px`;
      r.style.height = `${h}px`;
      r.classList.toggle('locked', Boolean(box));
      l.style.opacity = '1';
      r.style.opacity = box ? '1' : '0'; // plain arrow unless over a button or link
    };
    const schedule = () => { if (seen && !frame) frame = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; seen = true; schedule(); };
    const leave = () => {
      seen = false;
      if (light.current) light.current.style.opacity = '0';
      if (reticle.current) reticle.current.style.opacity = '0';
    };

    window.addEventListener('pointermove', move);
    window.addEventListener('scroll', schedule, true);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', schedule, true);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <>
      <motion.div aria-hidden className="scroll-beam" style={{ scaleX: progress }} />
      <div aria-hidden className="cyber-grid" />
      <div aria-hidden className="mouse-light" ref={light} />
      <div aria-hidden className="reticle" ref={reticle} />
    </>
  );
}

/** Fades and lifts a section in as it enters the screen. */
export function Reveal({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
