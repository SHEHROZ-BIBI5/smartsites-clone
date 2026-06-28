 import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes, FaPhone } from "react-icons/fa"; // FaPhone icon import karein
import logo from "../assets/logo1.jpeg";

// Phone number ke liye constants
const phoneNumber = "201-870-6000";
const telLink = `tel:${phoneNumber}`;

const navLinks = [
  { name: "Services", path: "/services" },
  { name: "Our Work", path: "/OurWork" },
  { name: "Company", path: "/Company" },
  { name: "Contact", path: "/contact" },
  // Desktop ke liye phone number link
  { id: "phone-desktop", name: phoneNumber, path: telLink, isExternal: true },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  // Mobile menu ke liye links render karne ka function
  const renderMobileMenu = () => (
    // <div className="absolute top-full left-0  right-0 bg-black md:hidden">
    <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center overflow-x-hidden">

      <ul className="px-4 pt-4 pb-6 space-y-4 text-white font-extrabold text-2xl tracking-wide">
        {navLinks.map((link, index) => (
          <li key={index}>
            {link.isExternal ? (
              <a
                href={link.path}
                onClick={() => setMenuOpen(false)}
                className="block text-yellow-400 hover:text-yellow-500"
              >
                {link.name}
              </a>
            ) : (
              <Link
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="block hover:text-yellow-500 text-white"
              >
                {link.name}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <>
      {/* Top Banner (Link) */}
      <a
        href="/webinar"
        className="bg-yellow-400 text-center py-2.5 text-black text-sm fixed top-0 left-0 w-full z-50 block"
      >
        Join our next webinar “The Power of UGC” on 7/24!
      </a>

      {/* Navbar */}
      {/* Banner ki height (38px) ke hisab se top set kiya gaya hai */}
      <nav className="bg-black text-white shadow-md fixed top-[38px] left-0 w-full z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <Link to="/">
            <img src={logo} alt="Logo" className="h-10" />
          </Link>

          {/* Desktop Links */}
          <ul className="hidden md:flex space-x-10 text-white font-extrabold text-2xl tracking-wide">
            {navLinks.map((link, index) => (
              <li key={index}>
                {link.isExternal ? (
                  <a
                    href={link.path}
                    className="text-yellow-400 hover:text-yellow-500"
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link to={link.path} className="hover:text-yellow-500">
                    {link.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Icons: Call and Menu */}
          <div className="md:hidden flex items-center space-x-5">
            {/* Call Icon */}
            <a href={telLink} aria-label="Call us" className="text-white">
              <FaPhone size={22} />
            </a>
            {/* Menu Toggle Button */}
            <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              {menuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu (Dropdown) */}
        {menuOpen && renderMobileMenu()}
      </nav>
    </>
  );
};

export default Navbar;