import { ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

/** A light that travels across the page as you scroll, plus a progress beam on top. */
export function ScrollLight() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const top = useTransform(progress, [0, 1], ['10%', '90%']);
  const left = useTransform(progress, [0, 0.25, 0.5, 0.75, 1], ['15%', '85%', '20%', '80%', '50%']);
  const reduce = useReducedMotion();

  return (
    <>
      <motion.div aria-hidden className="scroll-beam" style={{ scaleX: progress }} />
      {!reduce && <motion.div aria-hidden className="scroll-light" style={{ top, left }} />}
    </>
  );
}

/** Fades and lifts a section in as it enters the screen. */
export function Reveal({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  if (reduce) return <>{children}</>;
  return (
    <motion.div
      initial={{ opacity: 0, y: 70, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
