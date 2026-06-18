
import { useEffect, useState } from "react";
import Navbar from "./Component/Navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./Component/Home";
import About from "./Pages/About";
import Skills from "./Pages/Skills";
import Projects from "./Pages/Projects";
import Contact from "./Pages/Contact";
import Footer from "./Component/Footer";
import Cursor from "./Pages/FluidCursor";

function App() {
  const [animate, setAnimate] = useState(false);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setAnimate(true);
    }, 1400);

    setTimeout(() => {
      setHide(true);
    }, 5000);
  }, []);

  return (
    <div className="cursor-none bg-black max-h-screen">
      <Cursor />
      <Navbar />
      
      <div className="relative pt-20">
        
         <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Skills" element={<Skills />} />
          <Route path="/Projects" element={<Projects />} />
          <Route path="/Contact" element={<Contact />} />
        </Routes>

        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer /> 

        

        {/* INTRO FRAGMENTS (Overlays everything) */}
        {!hide && (
          <div className="fixed inset-0 flex z-[200]"> 
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className={`flex-1 bg-black transform transition-transform duration-1000 ease-in-out`}
                style={{
                  transitionDelay: `${i * 80}ms`,
                  transform: animate ? "translateY(100%)" : "translateY(0)",
                }}
              />
            ))}
            
            {/* CENTER TEXT */}
            <div
              className="absolute z-[210] inset-0 flex items-center justify-center pointer-events-none transition-all duration-[3000ms] ease-in-out"
              style={{
                transform: animate ? "translateY(100%)" : "translateY(0)",
                transitionDelay: "400ms",
                opacity: animate ? 0 : 1,
              }}
            >
              <h1 className="text-[21vw] sm:text-[10vw] md:text-[8vw] lg:text-[12vw] font-black uppercase text-cyan-500 tracking-tight leading-none text-center">
                BJ.Devs
              </h1>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;