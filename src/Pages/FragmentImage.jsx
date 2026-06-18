import { useEffect, useRef, useState } from "react";

export default function FragmentImage({ src, alt, className }) {
  const canvasRef = useRef(null);
  const imgRef = useRef(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const animFrameRef = useRef(null);

  useEffect(() => {
    if (!imageLoaded) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = imgRef.current;

    // Fixed internal resolution for consistent particle physics
    const W = 300;
    const H = 400;
    canvas.width = W;
    canvas.height = H;

    // Offscreen canvas to draw image once
    const offscreen = document.createElement("canvas");
    offscreen.width = W;
    offscreen.height = H;
    const octx = offscreen.getContext("2d");
    octx.drawImage(img, 0, 0, W, H);

    // OPTIMIZATION: Poori image ka data ek baar me le lo
    const imgData = octx.getImageData(0, 0, W, H);
    const pixels = imgData.data;

    const PARTICLE_COUNT = 3500; // Thode zyada particles for better detail
    const particles = [];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const tx = Math.floor(Math.random() * W);
      const ty = Math.floor(Math.random() * H);

      // 1D array me index calculate karo: (y * width + x) * 4
      const index = (ty * W + tx) * 4;
      
      const r = pixels[index];
      const g = pixels[index + 1];
      const b = pixels[index + 2];
      const a = pixels[index + 3];

      // Transparent pixel ho toh skip karo
      if (a < 10) continue;

      const angle = Math.random() * Math.PI * 2;
      const dist = 150 + Math.random() * 400;

      particles.push({
        tx, ty,
        sx: tx + Math.cos(angle) * dist,
        sy: ty + Math.sin(angle) * dist,
        size: 0.6 + Math.random() * 2,
        r, g, b,
        delay: Math.random() * 0.8, // Faster entrance
        spiralAmt: (Math.random() - 0.5) * 0.6,
      });
    }

    let startTime = null;
    const DURATION = 4000; // Total duration 4 seconds

    function easeOutExpo(t) {
      return t === 1 ? 1 : 1 - Math.pow(2, -6 * t);
    }

    function animate(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;

      ctx.clearRect(0, 0, W, H);
      let allDone = true;

      particles.forEach((p) => {
        const partElapsed = elapsed - p.delay * DURATION;
        const rawP = Math.max(0, Math.min(1, partElapsed / (DURATION * 0.6)));
        const easedP = easeOutExpo(rawP);

        if (rawP < 1) allDone = false;

        const spiralAngle = (1 - easedP) * p.spiralAmt * Math.PI * 2;
        const spiralX = Math.cos(spiralAngle) * (1 - easedP) * 20;
        const spiralY = Math.sin(spiralAngle) * (1 - easedP) * 20;

        const x = p.sx + (p.tx - p.sx) * easedP + spiralX;
        const y = p.sy + (p.ty - p.sy) * easedP + spiralY;

        const currentSize = p.size + (1 - easedP) * 2;
        
        ctx.globalAlpha = Math.min(1, rawP * 2);
        ctx.fillStyle = `rgb(${p.r}, ${p.g}, ${p.b})`;
        ctx.beginPath();
        ctx.arc(x, y, currentSize, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.globalAlpha = 1;

      if (!allDone) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Animation end: sharp original image draw karo
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(img, 0, 0, W, H);
      }
    }

    const timeout = setTimeout(() => {
      animFrameRef.current = requestAnimationFrame(animate);
    }, 500); 

    return () => {
      clearTimeout(timeout);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [imageLoaded]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        crossOrigin="anonymous"
        onLoad={() => setImageLoaded(true)}
        className="hidden"
      />
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover rounded-2xl"
      />
    </div>
  );
}