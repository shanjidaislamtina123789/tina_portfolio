import { Link } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#020617] text-white fixed top-0 left-0 w-full shadow-lg z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

        <h1 className="text-2xl font-bold text-cyan-400">
          My portfolio
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-medium">

          <Link to="/" className="hover:text-cyan-400 duration-300">
            Home
          </Link>

          <Link to="/about" className="hover:text-cyan-400 duration-300">
            About
          </Link>

          <Link to="/skills" className="hover:text-cyan-400 duration-300">
            Skills
          </Link>

          <Link to="/projects" className="hover:text-cyan-400 duration-300">
            Projects
          </Link>

          <Link to="/experience" className="hover:text-cyan-400 duration-300">
            Experience
          </Link>

          <Link to="/contact" className="hover:text-cyan-400 duration-300">
            Contact
          </Link>

        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {/* Mobile Menu */}

      {open && (
        <div className="md:hidden bg-[#0F172A] flex flex-col items-center py-6 space-y-5">

          <Link to="/" onClick={() => setOpen(false)}>Home</Link>

          <Link to="/about" onClick={() => setOpen(false)}>About</Link>

          <Link to="/skills" onClick={() => setOpen(false)}>Skills</Link>

          <Link to="/projects" onClick={() => setOpen(false)}>Projects</Link>

          <Link to="/experience" onClick={() => setOpen(false)}>Experience</Link>

          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>

        </div>
      )}

    </nav>
  );
}

export default Navbar;