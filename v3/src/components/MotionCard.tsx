import { useRef, type PointerEvent, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

type MotionCardProps = {
  children: ReactNode;
  className?: string;
  tilt?: number;
};

const SPRING = { stiffness: 260, damping: 24, mass: 0.6 };

export function MotionCard({ children, className = '', tilt = 6 }: MotionCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const gx = useSpring(mx, { stiffness: 220, damping: 28 });
  const gy = useSpring(my, { stiffness: 220, damping: 28 });
  const rotateX = useSpring(rx, SPRING);
  const rotateY = useSpring(ry, SPRING);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(255 255 255 / 0.28), transparent 62%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    rx.set((0.5 - py) * tilt * 2);
    ry.set((px - 0.5) * tilt * 2);
    mx.set(px * 100);
    my.set(py * 100);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    mx.set(50);
    my.set(50);
  };

  return (
    <motion.div
      ref={ref}
      className={`m-card ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      whileTap={{ scale: 0.985 }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.span className="m-card-glare" aria-hidden="true" style={{ background: glare }} />
      {children}
    </motion.div>
  );
}
