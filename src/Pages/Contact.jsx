import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
  
    <div className="w-full py-14 mx-auto bg-black text-white flex flex-col items-center justify-center px-4">

      {/* Heading */}
      <div className="text-center mb-10">
        <p className="text-3xl md:text-4xl font-extrabold">
          Let's <span className="text-cyan-500">Work Together</span>
        </p>
         <div className="h-1 w-16 md:w-24 bg-cyan-500 mx-auto mt-4 md:mt-6 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)]"></div>
        <p className="text-lg md:text-2xl mt-3 text-white">
          Have a project in mind? Let’s discuss and build something amazing.
        </p>
      </div>

      {/* MAIN GRID - Width set to max-w-7xl for better alignment */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-20">

        {/* LEFT SIDE (Form) */}
        <div className="bg-gradient-to-l from-cyan-500/20 to-black rounded-2xl border border-gray-500 p-8 shadow-xl">

          <h2 className="text-2xl font-bold mb-2">Send a Message</h2>
          <p className="text-gray-400 mb-6 text-sm">
            I'll get back to you within 24 hours.
          </p>

          <form className="space-y-5">

            <div>
              <label className="text-gray-400 text-sm mb-2 block">YOUR NAME</label>
              <input
                type="text"
                placeholder="BJ"
                className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">YOUR EMAIL</label>
              <input
                type="email"
                placeholder="Bj@example.com"
                className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="text-gray-400 text-sm mb-2 block">YOUR MESSAGE</label>
              <textarea
                rows="4"
                placeholder="Tell me about your project..."
                className="w-full bg-black/40 border border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-cyan-500"
              ></textarea>
            </div>

          <button
          type="button"
          onClick={() => window.open("https://wa.me/923366832617?text=Hello%20I%20want%20to%20contact%20you", "_blank")}
          className="w-full border border-cyan-500 py-3 rounded-full hover:bg-cyan-500 transition"
        >
          SEND MESSAGE 💬
        </button>

          </form>
        </div>

        {/* RIGHT SIDE (Direct Contact) */}
        <div className="flex flex-col justify-between">

          <div className="space-y-12">

            <h3 className="text-xl font-bold mb-4">Direct Contact</h3>

            <div className="bg-gradient-to-br from-cyan-500/20 to-black border border-gray-500 rounded-xl p-4">
              <p className="text-gray-400 text-lg">EMAIL</p>
              <p className="text-white text-lg">malikbahawal355@gmail.com</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/20 to-black border border-gray-500 rounded-xl p-4">
              <p className="text-gray-400 text-lg">PHONE</p>
              <p className="text-white text-lg">+923366832617</p>
            </div>

            <div className="bg-gradient-to-br from-cyan-500/20 to-black border border-gray-500 rounded-xl p-4">
              <p className="text-gray-400 text-lg">LOCATION</p>
              <p className="text-white text-lg">Bahawalpur</p>
            </div>

          </div>

          {/* Social */}
          <div className="mb-7   lg:mt-4  ">
            <h3 className="text-xl font-bold  ">Social Presence</h3>
            <div className="flex gap-4 mt-2">
            <div className="flex gap-4 mt-2">
  {/* GitHub Link */}
  <a 
    href="https://github.com/BJ-DEVS" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FaGithub className="h-12 w-12 p-2 bg-gray-700 rounded transition cursor-pointer hover:bg-gray-600 hover:text-white" />
  </a>

  {/* LinkedIn Link */}
  <a 
    href="https://www.linkedin.com/in/malik-bahawal-4ba3b6406" 
    target="_blank" 
    rel="noopener noreferrer"
  >
    <FaLinkedin 
      color="#0077B5" 
      className="h-12 w-12 p-2 bg-gray-700 rounded transition cursor-pointer hover:bg-gray-600" 
    />
  </a>
</div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default Contact;