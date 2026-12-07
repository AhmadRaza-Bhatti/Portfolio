import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useMotionTemplate } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HoverSurface({ children, className = "", tilt = 5 }: { children: ReactNode; className?: string; tilt?: number }) {
  const reduced = useReducedMotion();
  const rotateX = useMotionValue(0), rotateY = useMotionValue(0);
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(rotateX, { stiffness: 240, damping: 25 });
  const ry = useSpring(rotateY, { stiffness: 240, damping: 25 });
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, var(--hover-light), transparent 75%)`;
  return (
    <motion.div
      className={cn("hover-surface group relative", className)}
      style={{ rotateX: reduced ? 0 : rx, rotateY: reduced ? 0 : ry, transformPerspective: 1200 }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const px = event.clientX - bounds.left, py = event.clientY - bounds.top;
        x.set(px); y.set(py);
        rotateX.set(-(py / bounds.height - 0.5) * tilt);
        rotateY.set((px / bounds.width - 0.5) * tilt);
      }}
      onPointerLeave={() => { rotateX.set(0); rotateY.set(0); }}
    >
      <motion.div aria-hidden="true" style={{ background: spotlight }} className="hover-spotlight pointer-events-none absolute inset-0 z-0" />
      {children}
    </motion.div>
  );
}

export function MagneticLink({ children, href, external = false, outline = false, className = "", label }: {
  children: ReactNode; href: string; external?: boolean; outline?: boolean; className?: string; label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 300, damping: 22 });
  const sy = useSpring(y, { stiffness: 300, damping: 22 });
  return (
    <motion.div ref={ref} className="magnetic-wrap inline-flex" style={{ x: reduced ? 0 : sx, y: reduced ? 0 : sy }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const bounds = ref.current?.getBoundingClientRect();
        if (!bounds) return;
        x.set((event.clientX - bounds.left - bounds.width / 2) * 0.16);
        y.set((event.clientY - bounds.top - bounds.height / 2) * 0.16);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      <Button asChild variant={outline ? "outline" : "default"} className={cn("magnetic-link h-auto rounded-full px-5 py-3 font-mono text-xs uppercase tracking-widest", className)}>
        <a href={href} aria-label={label} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>{children}</a>
      </Button>
    </motion.div>
  );
}