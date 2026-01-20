import { FaInstagram, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // WhatsApp pre-filled message
  const whatsappMessage = encodeURIComponent(
    "Hello Tribhuvan, I visited your portfolio and would like to connect."
  );

  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Branding */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white">
              Tribhuvan<span className="text-blue-500">.</span>
            </h3>
            <p className="mt-2 text-sm max-w-sm">
              Building clean, modern, and user-friendly web experiences.
            </p>
          </div>

          {/* Navigation */}
          <ul className="flex flex-wrap justify-center gap-6 text-sm font-medium">
            <li><a href="#home" className="hover:text-white transition">Home</a></li>
            <li><a href="#about" className="hover:text-white transition">About</a></li>
            <li><a href="#projects" className="hover:text-white transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-white transition">Contact</a></li>
          </ul>

          {/* Social Links */}
          <div className="flex space-x-5 text-xl">
            <a
              href="https://www.instagram.com/mr__patil_tribhuvan_31/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-500 transition"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href={`https://wa.me/919322044324?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-green-500 transition"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
          © {currentYear} Tribhuvan. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
