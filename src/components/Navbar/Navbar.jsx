import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // ACTIVE LINK DETECTOR
  const isActive = (path) => window.location.pathname === path;

  return (
    <header className="w-full bg-dark text-white shadow-md fixed top-0 left-0 z-50">
      <nav className="max-w-[1400px] mx-auto px-6 lg:px-12 h-[110px] flex items-center justify-between">
        
        {/* LEFT — LOGO */}
        <a href="/" className="flex items-center gap-3">
          <img
            src="/eventify_icon.jpg"
            alt="Eventify Logo"
            className="h-16 w-auto object-contain"
          />
          <span className="hidden md:block font-display text-gold text-[20px] tracking-[4px] -ml-3 mt-2">
            EVENTIFY
          </span>
        </a>

        {/* CENTER — NAV ITEMS */}
        <ul className="hidden md:flex flex-1 items-center justify-center gap-12 font-ag text-[15px] font-semibold tracking-wide">

          <li>
            <a
              href="/"
              className={`${isActive("/") ? "text-gold" : "text-white"} hover:text-gold transition`}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="/services"
              className={`${isActive("/services") ? "text-gold" : "text-white"} hover:text-gold transition`}
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="/vendors"
              className={`${isActive("/vendors") ? "text-gold" : "text-white"} hover:text-gold transition`}
            >
              Vendors
            </a>
          </li>

          <li>
            <a
              href="/halls"
              className={`${isActive("/halls") ? "text-gold" : "text-white"} hover:text-gold transition`}
            >
              Halls
            </a>
          </li>

          <li>
            <a
              href="/about"
              className={`${isActive("/about") ? "text-gold" : "text-white"} hover:text-gold transition`}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="/contact"
              className={`${isActive("/contact") ? "text-gold" : "text-white"} hover:text-gold transition`}
            >
              Contact
            </a>
          </li>

        </ul>

        {/* RIGHT — BUTTONS */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="/login"
            className="px-6 py-2 border border-gold text-gold rounded-lg font-ag text-[15px] hover:bg-gold/10 transition"
          >
            Login
          </a>
          <a
            href="/get-started"
            className="px-6 py-2 bg-gold text-dark rounded-lg font-ag text-[15px] font-semibold shadow-md hover:brightness-95 transition"
          >
            Get Started
          </a>
        </div>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden p-2 text-gold"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-dark px-6 pb-5 space-y-3 border-t border-grayx-900">

          <a href="/" className={`${isActive("/") ? "text-gold" : "text-white"} block py-2 hover:text-gold`}>
            Home
          </a>

          <a href="/services" className={`${isActive("/services") ? "text-gold" : "text-white"} block py-2 hover:text-gold`}>
            Services
          </a>

          <a href="/vendors" className={`${isActive("/vendors") ? "text-gold" : "text-white"} block py-2 hover:text-gold`}>
            Vendors
          </a>

          <a href="/halls" className={`${isActive("/halls") ? "text-gold" : "text-white"} block py-2 hover:text-gold`}>
            Halls
          </a>

          <a href="/about" className={`${isActive("/about") ? "text-gold" : "text-white"} block py-2 hover:text-gold`}>
            About
          </a>

          <a href="/contact" className={`${isActive("/contact") ? "text-gold" : "text-white"} block py-2 hover:text-gold`}>
            Contact
          </a>

          <div className="pt-3 space-y-2">
            <a href="/login" className="block text-center px-4 py-2 border border-gold text-gold rounded-lg">
              Login
            </a>
            <a href="/get-started" className="block text-center px-4 py-2 bg-gold text-dark rounded-lg font-semibold">
              Get Started
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
