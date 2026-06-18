import React from 'react';

const Logo = () => {
  return (
    <div className="flex items-center group cursor-pointer p-2  w-fit rounded-lg">
      {/* Logo Icon Container */}
      <div className="relative flex items-center justify-center w-16 h-16">
        
        {/* Glow Effect behind the logo */}
        <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full group-hover:bg-cyan-500/50 transition-all duration-700"></div>
        
        {/* The Geometric 'BJ' Shape */}
        <div className="relative flex gap-1 w-12 h-12 transition-transform duration-500 group-hover:scale-110">
          
          {/* Left Part (B Shape) */}
          <div 
            className="flex-1 bg-white group-hover:bg-cyan-500 transition-colors duration-500"
            style={{ clipPath: 'polygon(0% 10%, 100% 25%, 100% 45%, 40% 52%, 40% 60%, 100% 68%, 100% 85%, 0% 100%)' }}
          ></div>

          {/* Right Part (J Shape) */}
          <div 
            className="flex-1 bg-cyan-500 group-hover:bg-white transition-colors duration-500"
            style={{ clipPath: 'polygon(0% 25%, 0% 45%, 60% 52%, 60% 60%, 0% 68%, 0% 85%, 100% 100%, 100% 10%)' }}
          ></div>
        </div>

        {/* Decorative Animated Border (Bottom) */}
        <div className="absolute -bottom-2 left-0 w-full h-[2px] overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>
      </div>

      {/* Brand Name Section */}
    
    </div>
  );
};

export default Logo;








