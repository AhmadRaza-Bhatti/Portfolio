import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export function PixelPortrait({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const imgRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const state = useRef({ x: 0, y: 0, tx: 0, ty: 0, r: 0, tr: 0, frame: 0 });
  const reduced = useReducedMotion();

  useEffect(() => {
    const img = imgRef.current, canvas = canvasRef.current;
    if (!img || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (reduced) { ctx?.clearRect(0, 0, canvas.width, canvas.height); return; }
    const small = document.createElement("canvas");
    const sctx = small.getContext("2d");
    if (!ctx || !sctx) return;
    const s = state.current;
    const draw = () => {
      const w = img.clientWidth, h = img.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      s.x += (s.tx - s.x) * 0.18; s.y += (s.ty - s.y) * 0.18; s.r += (s.tr - s.r) * 0.12;
      if (s.tr === 0 && s.r < 1) s.r = 0;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (s.r > 0.5 && img.complete && img.naturalWidth) {
        const block = 9 + Math.sin(performance.now() / 260) * 2;
        small.width = Math.max(1, Math.round(w / block)); small.height = Math.max(1, Math.round(h / block));
        sctx.drawImage(img, 0, 0, small.width, small.height);
        ctx.save();
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.clip();
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(small, 0, 0, w, h);
        ctx.restore();
        const accent = getComputedStyle(canvas).color;
        ctx.strokeStyle = accent; ctx.globalAlpha = Math.min(1, s.r / 120); ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 6]); ctx.lineDashOffset = -performance.now() / 40;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1; ctx.setLineDash([]);
      }
      s.frame = requestAnimationFrame(draw);
    };
    s.frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(s.frame);
  }, [reduced]);

  const move = (e: React.PointerEvent) => {
    if (reduced || e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect(), s = state.current;
    const scale = b.width / (imgRef.current?.clientWidth || b.width);
    s.tx = (e.clientX - b.left) / scale; s.ty = (e.clientY - b.top) / scale;
    if (s.r < 1) { s.x = s.tx; s.y = s.ty; }
    s.tr = 120;
  };

  return (
    <div className={`relative ${className}`} onPointerMove={move} onPointerLeave={() => { state.current.tr = 0; }}>
      <img ref={imgRef} src={src} alt={alt} crossOrigin="anonymous" className="h-full w-auto max-w-none object-contain" />
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full text-primary" />
    </div>
  );
}