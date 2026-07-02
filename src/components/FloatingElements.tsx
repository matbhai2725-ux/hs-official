import { motion, useScroll, useTransform } from 'motion/react';
import { Trophy, Shield, Zap, Target, Award, Sparkles, Activity, Flame } from 'lucide-react';
import { useRef } from 'react';

export default function FloatingElements() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  // Scroll reactions (parallax-like offsets for floating elements)
  const y1 = useTransform(scrollY, [0, 5000], [0, -300]);
  const y2 = useTransform(scrollY, [0, 5000], [0, 400]);
  const y3 = useTransform(scrollY, [0, 5000], [0, -500]);
  const y4 = useTransform(scrollY, [0, 5000], [0, 250]);
  const rotate1 = useTransform(scrollY, [0, 5000], [0, 360]);
  const rotate2 = useTransform(scrollY, [0, 5000], [0, -240]);

  const items = [
    {
      id: 'float-trophy',
      Icon: Trophy,
      color: 'text-brand-orange',
      size: 32,
      style: { top: '15%', left: '4%', opacity: 0.15 },
      animate: {
        y: [0, -25, 0],
        rotate: [0, 10, -10, 0],
      },
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut"
      },
      parallaxY: y1,
      parallaxRotate: rotate1
    },
    {
      id: 'float-shield',
      Icon: Shield,
      color: 'text-brand-green',
      size: 28,
      style: { top: '35%', right: '5%', opacity: 0.12 },
      animate: {
        y: [0, 30, 0],
        rotate: [0, -15, 15, 0],
      },
      transition: {
        duration: 10,
        repeat: Infinity,
        ease: "easeInOut"
      },
      parallaxY: y2,
      parallaxRotate: rotate2
    },
    {
      id: 'float-zap',
      Icon: Zap,
      color: 'text-brand-orange',
      size: 24,
      style: { top: '55%', left: '6%', opacity: 0.14 },
      animate: {
        y: [0, -15, 0],
        scale: [1, 1.1, 0.9, 1],
      },
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      },
      parallaxY: y3,
      parallaxRotate: rotate1
    },
    {
      id: 'float-target',
      Icon: Target,
      color: 'text-brand-green',
      size: 36,
      style: { top: '75%', right: '8%', opacity: 0.15 },
      animate: {
        y: [0, -35, 0],
        rotate: [0, 360],
      },
      transition: {
        duration: 15,
        repeat: Infinity,
        ease: "linear"
      },
      parallaxY: y4,
      parallaxRotate: rotate2
    },
    {
      id: 'float-award',
      Icon: Award,
      color: 'text-brand-orange',
      size: 30,
      style: { top: '90%', left: '8%', opacity: 0.12 },
      animate: {
        y: [0, 20, 0],
        rotate: [0, 12, -12, 0],
      },
      transition: {
        duration: 9,
        repeat: Infinity,
        ease: "easeInOut"
      },
      parallaxY: y1,
      parallaxRotate: rotate1
    },
    {
      id: 'float-sparkles',
      Icon: Sparkles,
      color: 'text-brand-green',
      size: 20,
      style: { top: '22%', right: '12%', opacity: 0.18 },
      animate: {
        scale: [0.8, 1.2, 0.8],
        opacity: [0.1, 0.25, 0.1],
      },
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut"
      },
      parallaxY: y2,
      parallaxRotate: rotate2
    },
    {
      id: 'float-activity',
      Icon: Activity,
      color: 'text-brand-green',
      size: 24,
      style: { top: '65%', right: '3%', opacity: 0.1 },
      animate: {
        y: [0, -20, 0],
        scale: [0.9, 1.1, 0.9],
      },
      transition: {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut"
      },
      parallaxY: y3,
      parallaxRotate: rotate1
    },
    {
      id: 'float-flame',
      Icon: Flame,
      color: 'text-brand-orange',
      size: 28,
      style: { top: '48%', left: '3%', opacity: 0.1 },
      animate: {
        y: [0, -25, 0],
        scale: [1, 1.15, 0.9, 1],
      },
      transition: {
        duration: 6.5,
        repeat: Infinity,
        ease: "easeInOut"
      },
      parallaxY: y4,
      parallaxRotate: rotate2
    }
  ];

  return (
    <div 
      id="floating-elements-container"
      ref={containerRef} 
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {items.map((item) => {
        const { Icon, id, color, size, style, animate, transition, parallaxY, parallaxRotate } = item;
        return (
          <motion.div
            key={id}
            id={id}
            style={{
              ...style,
              position: 'absolute',
              y: parallaxY,
              rotate: parallaxRotate,
            }}
            animate={animate}
            transition={transition}
            className={`hidden md:block ${color} select-none`}
          >
            <Icon size={size} strokeWidth={1.5} />
          </motion.div>
        );
      })}

      {/* Decorative Football pitch-like grid overlays (static light outlines) */}
      <div className="absolute inset-x-0 top-[20%] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="absolute inset-x-0 top-[40%] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="absolute inset-x-0 top-[60%] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
      <div className="absolute inset-x-0 top-[80%] h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
    </div>
  );
}
