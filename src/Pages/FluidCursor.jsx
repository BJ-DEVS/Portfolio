

import { useEffect, useRef } from "react";

const FluidCursor = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    // Mouse coordinates (Target)
    const mouse = { x: 0, y: 0 };
    // Current position (Follower)
    const current = { x: 0, y: 0 };

    const speed = 0.15; // Isko 0.1 se 0.2 ke darmiyan  best smooth 

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const animate = () => {
      // Linear Interpolation (Lerp) logic
      current.x += (mouse.x - current.x) * speed;
      current.y += (mouse.y - current.y) * speed;

      if (cursorRef.current) {
    
        cursorRef.current.style.transform = 
          `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }

      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", handleMouseMove);
    const animationFrame = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="
        fixed top-0 left-0 
        w-8 h-8 rounded-full 
        pointer-events-none 
        z-[9999]
        bg-cyan-500/20
        border border-cyan-500
        shadow-[0_0_20px_rgba(6,182,212,0.5)]
        backdrop-blur-sm
        will-change-transform
      "
      /* Note: transition-all ko remove kar diya gaya hai */
    />
  );
};

export default FluidCursor;