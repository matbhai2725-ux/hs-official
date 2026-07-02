import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Position of the mouse
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Spring configurations for ultra-smooth lagging follow effect
  const springConfig = { damping: 25, stiffness: 220, mass: 0.6 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if hovering over any interactive elements
      const target = e.target as HTMLElement;
      if (target) {
        const isInteractive = 
          target.tagName === 'A' || 
          target.tagName === 'BUTTON' || 
          target.closest('a') || 
          target.closest('button') || 
          target.closest('.interactive-card') || 
          target.closest('[role="button"]') ||
          target.getAttribute('role') === 'button';
        
        setIsHovered(!!isInteractive);
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const onMouseEnter = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer rotating ring with soccer-inspired design */}
      <motion.div
        id="custom-cursor-outer"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 1.6 : 1,
          borderColor: isHovered ? 'var(--color-brand-orange)' : 'var(--color-brand-green)',
          backgroundColor: isHovered ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.03)',
        }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.2 }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] hidden h-8 w-8 rounded-full border border-dashed shadow-[0_0_15px_rgba(16,185,129,0.3)] md:block"
      >
        {/* Sub-panels inside outer ring to resemble football panels */}
        <div className="absolute inset-0 flex items-center justify-center animate-[spin_8s_linear_infinite]">
          <span className="absolute top-0 h-1 w-1 rounded-full bg-white/40"></span>
          <span className="absolute bottom-0 h-1 w-1 rounded-full bg-white/40"></span>
          <span className="absolute left-0 h-1 w-1 rounded-full bg-white/40"></span>
          <span className="absolute right-0 h-1 w-1 rounded-full bg-white/40"></span>
        </div>
      </motion.div>

      {/* Core solid center dot representing a mini ball */}
      <motion.div
        id="custom-cursor-inner"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 0.7 : 1,
          backgroundColor: isHovered ? 'var(--color-brand-orange)' : 'var(--color-brand-green)',
        }}
        className="pointer-events-none fixed top-0 left-0 z-[10000] hidden h-2 w-2 rounded-full md:block"
      />
    </>
  );
}
