import {
    FaGithub,
    FaLinkedin,
    FaFacebook,
    FaArrowUp,
  } from "react-icons/fa";
  
  function Footer() {
    return (
      <footer className="bg-[#020617] text-white py-10 border-t border-gray-700 mt-20">
  
        <div className="max-w-7xl mx-auto px-6">
  
          <h2 className="text-3xl font-bold text-center text-cyan-400">
            Shanjida Islam Tina
          </h2>
  
          <p className="text-center text-gray-400 mt-3">
            Frontend Developer | React Developer | CSE Student
          </p>
  
          <div className="flex justify-center gap-8 text-3xl mt-8">
  
            <a
              href="https://github.com/shanjidaislamtina123789"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaGithub />
            </a>
  
            <a
              href="https://www.linkedin.com/in/shanjida-islam-tina/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaLinkedin />
            </a>
  
            <a
              href="https://www.facebook.com/shanjida.islam.98871"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-400 duration-300"
            >
              <FaFacebook />
            </a>
  
          </div>
  
          <p className="text-center text-gray-500 mt-8">
            ©️ 2026 Shanjida Islam Tina. All Rights Reserved.
          </p>
  
          <div className="flex justify-center mt-8">
  
            <a
              href="#"
              className="bg-cyan-500 hover:bg-cyan-600 p-4 rounded-full duration-300"
            >
              <FaArrowUp />
            </a>
  
          </div>
  
        </div>
  
      </footer>
    );
  }
  
  export default Footer;