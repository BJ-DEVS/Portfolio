import { FaReact, FaBootstrap, FaJs } from "react-icons/fa";
import { TbBrandFramerMotion } from "react-icons/tb";
import { IoLogoHtml5 } from "react-icons/io5";
import { FaCss3Alt } from "react-icons/fa";
import { BiLogoTailwindCss } from "react-icons/bi";
import { SiPostman } from "react-icons/si";
import { RiVercelLine } from "react-icons/ri";
import { FaGithub } from "react-icons/fa6";

const skills = [
  { name: "HTML", percent: "85%", icon: <IoLogoHtml5 color="#E34F26" size={45} /> },
  { name: "CSS", percent: "70%", icon: <FaCss3Alt color="#1572B6" size={45} /> },
  { name: "Bootstrap", percent: "80%", icon: <FaBootstrap color="#7952B3" size={45} /> },
  { name: "Tailwind CSS", percent: "75%", icon: <BiLogoTailwindCss color="#38BDF8" size={45} /> },
  { name: "JavaScript", percent: "60%", icon: <FaJs color="#F7DF1E" size={45} /> },
  { name: "PostMan", percent: "70%", icon: <SiPostman color="#FF6C37" size={45} /> },
  { name: "React", percent: "70%", icon: <FaReact color="#61DBFB" size={45} /> },
  { name: "Framermotion", percent: "50%", icon: <TbBrandFramerMotion color="#0055FF" size={45} /> },
  { name: "Vercel", percent: "50%", icon: <RiVercelLine color="#FFFFFF" size={45} /> },
  { name: "GitHub", percent: "40%", icon: <FaGithub color="#FFFFFF" size={45} /> },
];

const Skills = () => {
  return (
    <div className="bg-black py-12">

      {/* Heading */}
      <div className="text-center mb-16">
        <p className="text-4xl md:text-4xl text-white font-extrabold">
          Core <span className="text-cyan-500">Technologies</span>
        </p>
     <div className="h-1 w-16 md:w-24 bg-cyan-500 mx-auto mt-4 md:mt-6 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)]"></div>    
        <p className="text-lg md:text-2xl mt-5 text-white max-w-5xl mx-auto">
          Crafting digital experiences with the right tools and technologies.
        </p>
      </div>

      {/* Flex Wrap - Sab cards center mein */}
      <div className="max-w-6xl mx-auto px-4 flex flex-wrap justify-center gap-10">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="bg-cyan-500/10 border border-cyan-500/30 rounded-2xl p-8 text-center text-white 
            hover:scale-110 hover:border-cyan-400 hover:shadow-[0_0_25px_#06b6d4]
            transition-all duration-300 w-40 md:w-48"
          >
            <div className="mb-5 flex justify-center">
              {skill.icon}
            </div>
            <h3 className="text-2xl font-semibold">{skill.percent}</h3>
            <p className="text-gray-300 mt-2">{skill.name}</p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Skills;