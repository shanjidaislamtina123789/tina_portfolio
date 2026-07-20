import {
    FaEnvelope,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaGithub,
    FaLinkedin,
    FaFacebook,
  } from "react-icons/fa";
  
  function Contact() {
    return (
      <section className="min-h-screen bg-[#020617] text-white py-24">
        <div className="max-w-7xl mx-auto px-6">
  
          <h1 className="text-6xl font-bold text-center mb-20">
            <span className="text-cyan-400">Contact Me</span>
          </h1>
  
          <div className="grid lg:grid-cols-2 gap-16 items-start">
  
            {/* Left Side */}
  
            <div>
  
              <h2 className="text-5xl font-bold mb-8">
                Let's Work Together
              </h2>
  
              <p className="text-gray-400 text-xl leading-10 mb-12">
                I'm always interested in learning new technologies,
                collaborating on projects and internship opportunities.
                Feel free to contact me anytime.
              </p>
  
              <div className="space-y-8">
  
                <div className="flex items-center gap-5">
                  <FaEnvelope className="text-cyan-400 text-3xl" />
                  <span className="text-xl">
                    shanjidaislamtina123789@gmail.com
                  </span>
                </div>
  
                <div className="flex items-center gap-5">
                  <FaPhoneAlt className="text-cyan-400 text-3xl" />
                  <span className="text-xl">
                    +8801993180349
                  </span>
                </div>
  
                <div className="flex items-center gap-5">
                  <FaMapMarkerAlt className="text-cyan-400 text-3xl" />
                  <span className="text-xl">
                    Cumilla, Bangladesh
                  </span>
                </div>
  
              </div>
  
              <div className="flex gap-8 mt-14 text-5xl">
  
                <a
                  href="https://github.com/shanjidaislamtina123789"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 duration-300"
                >
                  <FaGithub />
                </a>
  
                <a
                  href="https://www.linkedin.com/in/shanjida-islam-tina/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 duration-300"
                >
                  <FaLinkedin />
                </a>
  
                <a
                  href="https://www.facebook.com/shanjida.islam.98871"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 duration-300"
                >
                  <FaFacebook />
                </a>
  
              </div>
  
            </div>
  
            {/* Right Side */}
  
            <div className="border-2 border-cyan-500 rounded-2xl p-8 bg-[#1E293B]">
  
              <form className="space-y-6">
  
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl p-5 outline-none focus:border-cyan-400"
                />
  
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl p-5 outline-none focus:border-cyan-400"
                />
  
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl p-5 outline-none focus:border-cyan-400"
                />
  
                <textarea
                  rows="8"
                  placeholder="Your Message"
                  className="w-full bg-[#0F172A] border border-gray-700 rounded-xl p-5 outline-none focus:border-cyan-400 resize-none"
                ></textarea>
                <button
                type="submit"
                className="w-full bg-cyan-500 hover:bg-cyan-600 duration-300 text-white text-xl font-semibold py-5 rounded-xl"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;