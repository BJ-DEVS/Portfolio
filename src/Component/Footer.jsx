import { FaLinkedin,FaPhoneAlt  } from "react-icons/fa";
import { FaGithub,  } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import Logo from "../Pages/Logo.jsx"

const Footer = () => {
  return (
    <footer className="bg-black py-12 px-8">

      <div className="max-w-7xl mx-auto">

        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center md:text-left">

          {/* Left Section */}
          <div className="flex flex-col items-center md:items-start space-y-5">
               <Logo />

            <p className="text-gray-400 text-base md:text-xl leading-relaxed max-w-md">
              I’m a skilled and passionate developer who refuses to rush into code.
              I obsess over the why, how, and long-term impact first—transforming
              solid solutions into truly exceptional ones.
            </p>
          </div>
          {/* Contact Section */}
          <div className="flex flex-col items-center space-y-5">

            <h3 className="text-gray-300 font-semibold text-2xl">
              Connect
            </h3>

            <a
              href="mailto:malikbahawal355@gmail.com"
              className="text-gray-400 text-xl  flex  hover:text-cyan-400 transition"
            >
            <HiOutlineMail  className=" h-8 w-12  "/>  malikbahawal355@gmail.com
            </a>

            <a
              href="https://wa.me/923366832617"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 text-xl flex  hover:text-cyan-400 transition"
            >
            <FaPhoneAlt  className="h-6 w-10"/>  +92 336 6832617
            </a>

            {/* Social Icons */}
      <div className="flex gap-6 mt-2">
  {/* LinkedIn */}
  <a href="https://www.linkedin.com/in/malik-bahawal-4ba3b6406" target="_blank" rel="noopener noreferrer">
    <FaLinkedin className="h-12 w-12 p-2 bg-gray-700 rounded hover:bg-cyan-500 transition cursor-pointer" />
  </a>

  {/* GitHub */}
  <a href="https://github.com/BJ-DEVS" target="_blank" rel="noopener noreferrer">
    <FaGithub className="h-12 w-12 p-2 bg-gray-700 rounded hover:bg-cyan-500 transition cursor-pointer" />
  </a>

</div>

          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-10"></div>
        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-md gap-2">

          <p>© 2025 BJ All rights reserved.</p>

          <p>Made with 💙 Pakistan</p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;