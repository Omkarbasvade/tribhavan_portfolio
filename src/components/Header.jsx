import { useState, useEffect } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";
import { navLinks } from "./navLinks";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // WhatsApp pre-filled message
  const message = encodeURIComponent(
    "Hello Tribhuvan, I visited your portfolio and want to connect."
  );

  // Handle scroll shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"}`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-2xl font-bold text-gray-900">
          Tribhuvan<span className="text-blue-600">.</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-gray-700 font-medium hover:text-blue-600 transition"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Social Icons */}
        <div className="hidden md:flex items-center space-x-4 text-xl">
          <a
            href="https://www.instagram.com/mr__patil_tribhuvan_31/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-pink-600 transition"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href={`https://wa.me/919322044324?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-green-600 transition"
            aria-label="WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-3xl text-gray-800"
          aria-label="Open Menu"
        >
          <HiOutlineMenuAlt3 />
        </button>
      </nav>
    </header>
  );
};

export default Header;
