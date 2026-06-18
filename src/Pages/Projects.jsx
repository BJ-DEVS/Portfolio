import React from 'react';

const projects = [
  {
    id: 1,
    title: "Spotify Clone 2.0",
    tags: ["React JS", "Tailwind CSS", "Responsive Design"],
    type: "Frontend Project",
    desktopImage: "/14.png",
    mobileImage: "/12.png",
   liveLink: "//instagram-clone-ui-react-js-vplw.vercel.app/", // Yahan Vercel link
    githubLink: "//github.com/BJ-DEVS/Instagram-Clone-Ui-react.js" // Yahan GitHub link
 
  },
  {
    id: 2,
    title: "Instagram Full-Stack UI: Seamless Social Experience",
    tags: ["React JS", "Tailwind CSS", "Responsive Design", "Framer Motion"],
    type: "Full-Stack Frontend Architecture",
    desktopImage: "/18.png",
    mobileImage: "/image.png",
    liveLink: "https://your-spotify-clone.vercel.app", // Yahan Vercel link
    githubLink: "https://github.com/yourusername/spotify-clone" // Yahan GitHub link
  },
];

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-[#0a0a0a] border border-cyan-500/50 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_35px_rgba(6,182,212,0.2)] flex flex-col h-full group">
      
      
      <div className="w-full h-60 md:h-80 bg-[#0e1f1f] overflow-hidden relative flex items-center justify-center p-4 md:p-6">
        
        {/* Desktop Image */}
        <div className="relative w-[95%] h-full transition-transform duration-700 group-hover:scale-105 group-hover:-translate-x-4">
          <img 
            src={project.desktopImage} 
            alt="Desktop View" 
            className="w-full h-full object-cover object-top rounded-lg border border-cyan-500/20 shadow-2xl"
          />
        </div>

        {/* Mobile Image: Positioned for better visibility on small screens */}
        <div className="absolute bottom-4 right-4 md:bottom-8 md:right-6 w-[25%] md:w-[28%] h-[60%] md:h-[65%] transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2 group-hover:-translate-y-4">
          <img 
            src={project.mobileImage} 
            alt="Mobile View" 
            className="w-full h-full object-cover object-top rounded-xl border-2 border-cyan-500 shadow-[0_0_25px_rgba(6,182,212,0.4)]"
          />
        </div>

        {/* Subtle Glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 to-transparent opacity-60" />
      </div>

      {/* Card Body */}
      <div className="p-5 md:p-6 flex flex-col flex-grow justify-between">
        <div>
          {/* Technical Tags: Small screens par wrap aur chota text */}
          <div className="flex flex-wrap gap-1.5 md:gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[9px] md:text-[10px] uppercase tracking-widest text-cyan-400 border border-cyan-500/30 rounded-full px-2 md:px-3 py-1 bg-cyan-500/5"
              >
                {tag}
              </span>
            ))}
          </div>

          <h3 className="text-white font-bold text-lg md:text-xl mb-1 group-hover:text-cyan-400 transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-gray-500 text-[10px] md:text-xs mb-4 uppercase tracking-tighter">{project.type}</p>
        </div>

        {/* Action Button */}
          {/* Action Buttons */}
<div className="flex justify-between items-center mt-6">
  {/* GitHub Link (Left side) */}
  <a 
    href={project.githubLink}
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center gap-2 text-sm font-medium"
  >
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
    Code
  </a>

  {/* Vercel/Live Link (Right side - highlighted) */}
  <a 
    href={project.liveLink}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/50 px-4 py-2 rounded-full text-cyan-400 text-sm font-bold transition-all duration-300 hover:bg-cyan-500 hover:text-black hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]"
  >
    Live Demo
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
    </svg>
  </a>
</div>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <section className="min-h-screen text-white bg-black px-4 sm:px-8 md:px-12 py-16 md:py-24">

      {/* Header Section */}
      <div className="mb-12 md:mb-20 text-center px-2">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          My Latest <span className="text-cyan-400">Projects</span>
        </h2>
        <div className="h-1 w-16 md:w-24 bg-cyan-500 mx-auto mt-4 md:mt-6 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)]"></div>
        <p className="text-lg md:text-2xl mt-4 text-white font-medium">
          Responsive, high-performance web apps. Check out my latest work
        </p>
        
      </div>

      {/* Projects Grid: Responsive columns */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 lg:gap-16">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>

      {/* Footer Button */}
      {/* <div className="flex justify-center mt-12 md:mt-20">
        <button className="group relative flex items-center gap-3 text-cyan-400 border border-cyan-500 rounded-full px-8 md:px-10 py-3 md:py-4 text-xs md:text-sm font-bold transition-all duration-300 hover:bg-cyan-500 hover:text-black overflow-hidden active:scale-95">
          <span className="relative z-10">Explore All Work</span>
          <svg className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div> */}

    </section>
  );
};

export default Projects;







