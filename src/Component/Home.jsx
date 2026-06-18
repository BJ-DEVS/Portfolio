import FragmentImage from "../Pages/FragmentImage";
import { useEffect, useState, useRef } from "react";

// --- OPTIMIZED GEOMETRIC ANIMATION COMPONENT ---
const OptimizedGeometricAnimation = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    // Breakpoint: Mobile check
    const isMobile = window.innerWidth < 768;

    // Optimized Settings based on Device
    let particleCount = isMobile ? 35 : 110; 
    let connectionDist = isMobile ? 95 : 155; 
    let lineOpacityMultiplier = isMobile ? 0.25 : 0.4;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      // Re-init on resize to update counts
      particleCount = window.innerWidth < 768 ? 35 : 110;
      connectionDist = window.innerWidth < 768 ? 95 : 155;
      initParticles();
    };

    const initParticles = () => {
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.6), // Mobile slow
        vy: (Math.random() - 0.5) * (isMobile ? 0.35 : 0.6),
        r: Math.random() * 1.3 + 1,
      }));
    };

    window.addEventListener("resize", resize);
    resize();

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Part 1: Draw Particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(34, 211, 238, 0.45)";
        ctx.fill();
      });

      // Part 2: Draw Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            
            // Apply optimized opacity
            const opacity = (1 - dist / connectionDist) * lineOpacityMultiplier;
            ctx.strokeStyle = `rgba(34, 211, 238, ${opacity})`;
            ctx.lineWidth = isMobile ? 0.7 : 1.1; 
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    };

    animate();
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

// --- HOME PAGE COMPONENT WITH OPTIMIZED ANIMATION ---
const Home = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative z-0 min-h-screen bg-black overflow-hidden">
      
      {/* Background Animated Blobs (Static glows that add depth) */}
      <div
        className="absolute -top-20 left-0 w-[300px] h-[300px] md:w-[420px] md:h-[420px] rounded-full bg-cyan-500/10 blur-[100px] animate-pulse pointer-events-none"
        style={{ zIndex: 0 }}
      />
      
      {/* --- Optimized Geometric Animation --- */}
      <OptimizedGeometricAnimation />

      {/* Dot grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
          zIndex: 2,
        }}
      />

      {/* Main container */}
      <div className="relative min-h-screen flex items-center justify-center" style={{ zIndex: 10 }}>
        <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 py-10 lg:py-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-14">

          {/* LEFT — Text Content */}
          <div className="flex flex-col items-center lg:items-start flex-1 text-center lg:text-left">

            <div className={`mb-6 transition-all duration-700 delay-100 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <span className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/25 rounded-full px-3 py-2 text-sm text-cyan-300 font-medium">
                <span className="w-3 h-3 rounded-full bg-cyan-400 animate-pulse" />
                Available for work
              </span>
            </div>

            <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight mb-3 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              Hi, I'm Bahawal Jahangir
            </h1>

            <h2 className={`text-2xl sm:text-3xl font-bold text-slate-500 mb-6 transition-all duration-700 delay-300 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <span className="relative inline-block group cursor-default">
                <span className="relative z-10 transition-colors duration-300 group-hover:text-cyan-300">
                  Frontend Developer
                </span>
                <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full transition-all duration-500 ease-out group-hover:w-full" />
                <span className="absolute inset-0 -z-10 rounded-lg bg-cyan-500/0 group-hover:bg-cyan-500/10 transition-all duration-300 blur-sm" />
              </span>
              <span className="inline-block w-0.5 h-8 bg-cyan-500 ml-1 align-middle animate-pulse" />
            </h2>

            <p className={`text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg mb-10 transition-all duration-700 delay-[400ms] ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              I'm a passionate frontend developer specializing in crafting visually
              stunning and user-friendly websites. With a keen eye for design and a
              commitment to clean code, I bring ideas to life on the web. Let's create
              something amazing together!
            </p>

            <div className={`flex flex-row gap-4 transition-all duration-700 delay-500 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
              <a href="mailto:malikbahawal355@gmail.com" target="_blank" rel="noopener noreferrer">
                <button className="border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500 hover:text-black rounded-xl px-6 sm:px-10 py-3 sm:py-4 text-sm sm:text-base font-semibold transition-all duration-300 hover:-translate-y-1">
                  Hire me
                </button>
              </a>
              <a href="https://drive.google.com/file/d/1_w3PEsWJvObpqMmPIAcGuIePK3N2xqjr/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                <button className="border border-slate-700 text-slate-300 hover:border-cyan-500 hover:text-white rounded-xl px-6 sm:px-8 py-3 text-sm sm:text-base font-semibold transition-all duration-300 hover:-translate-y-1">
                  CV Download
                </button>
              </a>
            </div>
          </div>


</div>
        </div>

    </section>
  );
};

export default Home;