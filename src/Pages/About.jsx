import { IoEye } from "react-icons/io5";
import { AiOutlineAntDesign } from "react-icons/ai";
import { BsLightningChargeFill } from "react-icons/bs";
import { MdSecurity } from "react-icons/md";



const About = () => {
  return (
    <div className="max-w-8xl mx-auto bg-black px-4 py-10">

      {/* Heading */}
      <div className="text-center mb-10">
        <h1 className="text-white text-3xl md:text-5xl font-extrabold">
          About <span className="text-cyan-500">Me</span>
        </h1>
     <div className="h-1 w-16 md:w-24 bg-cyan-500 mx-auto mt-4 md:mt-6 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)]"></div>
        <p className="text-lg md:text-2xl mt-4 text-white font-medium">
          I don't build websites — I craft unforgettable digital encounters.
        </p>
      </div>

      {/* Main Section */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10">

        {/* Image */}
        <div className="flex-shrink-0">
          <div className="
            w-[220px] h-[300px] 
            sm:w-[260px] sm:h-[340px]
            md:w-[280px] md:h-[360px] 
            lg:w-[300px] lg:h-[400px] 
            overflow-hidden rounded-2xl 
            border border-cyan-500/30 
            shadow-[0_0_40px_#06b6d4]
          ">
            <img
              src="./pixc.jpeg"
              alt="profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Side */}
        <div className="
          w-full  min-h-[400px]
          md:max-w-[520px] 
          lg:max-w-[700px] 
          border border-cyan-500/30 
          rounded-2xl 
          p-6 md:p-8
          shadow-[0_0_25px_#06b6d4]/20
        ">

          <h2 className="text-cyan-500 text-2xl md:text-3xl font-bold mb-2">
            Who am I?
          </h2>

          <h3 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-4">
            I'm Malik Bahawal, a Frontend Developer
          </h3>

          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
          I’m a Frontend Developer with a passion for turning ideas into interactive digital experiences.
           I craft sleek, modern UIs that are both beautiful and user-friendly. 
           Every project I build is a mix of creativity, precision, and performance.
            I love experimenting with animations, responsive designs, and micro-interactions that delight users. 
          Constantly learning and pushing the boundaries of web development to create something extraordinary.
          </p>

          {/* Cards */}
          <div className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            lg:grid-cols-4 
            gap-6 
            mt-8
          ">

            {/* Card */}
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-5 text-center text-white hover:scale-105 hover:shadow-[0_0_20px_#06b6d4] transition">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border border-cyan-500/40 rounded-md mb-3">
                <IoEye className="text-cyan-400" size={22} />
              </div>
              <h4 className="font-bold mb-2">Clean Code</h4>
              <p className="text-gray-300 text-sm">
                Writing structured & maintainable code.
              </p>
            </div>

            {/* Card */}
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-5 text-center text-white hover:scale-105 hover:shadow-[0_0_20px_#06b6d4] transition">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border border-cyan-500/40 rounded-md mb-3">
                <AiOutlineAntDesign className="text-cyan-400" size={22} />
              </div>
              <h4 className="font-bold mb-2">Modern Design</h4>
              <p className="text-gray-300 text-sm">
                Clean & attractive UI/UX designs.
              </p>
            </div>

            {/* Card */}
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-5 text-center text-white hover:scale-105 hover:shadow-[0_0_20px_#06b6d4] transition">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border border-cyan-500/40 rounded-md mb-3">
                <BsLightningChargeFill className="text-cyan-400" size={22} />
              </div>
              <h4 className="font-bold mb-2">Fast Performance</h4>
              <p className="text-gray-300 text-sm">
                Optimized & fast loading apps.
              </p>
            </div>

            {/* Card */}
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-5 text-center text-white hover:scale-105 hover:shadow-[0_0_20px_#06b6d4] transition">
              <div className="w-16 h-16 mx-auto flex items-center justify-center border border-cyan-500/40 rounded-md mb-3">
                <MdSecurity className="text-cyan-400" size={22} />
              </div>
              <h4 className="font-bold mb-2">Secure</h4>
              <p className="text-gray-300 text-sm">
                Safe & reliable development.
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default About;