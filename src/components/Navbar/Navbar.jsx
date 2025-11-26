import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "/eventify_icon.jpg";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-dark z-50 shadow-nav">
      <nav className="max-w-[1600px] mx-auto flex items-center justify-between h-[100px] px-10 lg:px-20">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img src={logo} alt="Eventify Logo" className="h-[50px] w-auto object-contain" />
        </div>

        {/* CENTER NAV LINKS */}
        <ul className="hidden md:flex items-center gap-[48px] font-ag text-white text-[16px] font-semibold">
          <NavLink to="/" className="hover:text-gold transition">Home</NavLink>
          <NavLink to="/services" className="hover:text-gold transition">Services</NavLink>
          <NavLink to="/vendors" className="hover:text-gold transition">Vendors</NavLink>
          <NavLink to="/halls" className="hover:text-gold transition">Halls</NavLink>
          <NavLink to="/about" className="hover:text-gold transition">About</NavLink>
          <NavLink to="/contact" className="hover:text-gold transition">Contact</NavLink>
        </ul>

        {/* RIGHT BUTTONS */}
        <div className="hidden md:flex items-center gap-8">

          <NavLink
            to="/login"
            className="px-6 py-2 rounded-[10px] border border-gold text-gold font-ag text-[16px] hover:bg-gold/10 transition"
          >
            Login
          </NavLink>

          <NavLink
            to="/get-started"
            className="px-6 py-3 rounded-[10px] bg-gold text-dark font-ag text-[16px] font-semibold hover:brightness-95 transition"
          >
            Get Started
          </NavLink>

        </div>

        {/* MOBILE MENU TOGGLE */}
        <button className="md:hidden text-gold" onClick={() => setOpen(!open)}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none"
               stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

      </nav>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div className="md:hidden bg-dark px-6 pb-5 space-y-4 border-t border-grayx-1000">
          <NavLink to="/" className="block py-2 text-white hover:text-gold">Home</NavLink>
          <NavLink to="/services" className="block py-2 hover:text-gold">Services</NavLink>
          <NavLink to="/vendors" className="block py-2 hover:text-gold">Vendors</NavLink>
          <NavLink to="/halls" className="block py-2 hover:text-gold">Halls</NavLink>
          <NavLink to="/about" className="block py-2 hover:text-gold">About</NavLink>
          <NavLink to="/contact" className="block py-2 hover:text-gold">Contact</NavLink>

          <div className="pt-3 space-y-3">
            <NavLink to="/login"
              className="block text-center px-4 py-2 border border-gold text-gold rounded-lg">
              Login
            </NavLink>

            <NavLink to="/get-started"
              className="block text-center px-4 py-3 bg-gold text-dark rounded-lg font-semibold">
              Get Started
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
}
