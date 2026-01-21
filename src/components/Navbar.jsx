import { useEffect, useState } from "react";
import useActiveSection from "../hooks/useActiveSection";

const navItems = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Portfolio", id: "portfolio" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const handleScroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300
      ${
        scrolled
          ? "bg-black/90 backdrop-blur shadow-lg"
          : "bg-gradient-to-b from-black/90 via-black/50 to-black/0"
      }`}
    >
      <div className="mx-auto flex items-center justify-between px-4 sm:px-6 md:px-12 lg:px-16 py-3 md:py-4">

        {/* LOGO */}
        <div
          onClick={() => handleScroll("home")}
          className="cursor-pointer flex items-center translate-y-[1px] z-50"
        >
          <img
            src="/golden_logo-Photoroom.png"
            alt="Music Academy"
            className="h-10 sm:h-11 md:h-12 w-auto object-contain"
          />
        </div>

        {/* DESKTOP NAV LINKS */}
        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 text-base">
          {navItems.map((item) => (
            <li
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`relative cursor-pointer transition-all duration-300
                ${
                  activeSection === item.id
                    ? "text-gold"
                    : "text-gray-300 hover:text-gold"
                }`}
            >
              {item.label}

              {/* Animated underline */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-gold transition-all duration-300
                ${activeSection === item.id ? "w-full" : "w-0 hover:w-full"}`}
              />
            </li>
          ))}

          {/* DESKTOP CTA BUTTON */}
          <li>
            <button
              onClick={() => handleScroll("book")}
              className="ml-4 px-5 py-2 rounded-xl
              bg-gradient-to-r from-gold to-yellow-500
              text-black font-semibold text-sm
              shadow-md shadow-gold/30
              hover:shadow-lg hover:shadow-gold/50
              hover:scale-105 transition-all duration-300"
            >
              Book Lesson
            </button>
          </li>
        </ul>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span
            className={`w-6 h-0.5 bg-gold transition-all duration-300 ${
              mobileMenuOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-gold transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`w-6 h-0.5 bg-gold transition-all duration-300 ${
              mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-xl lg:hidden transition-all duration-500 ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {/* MOBILE NAV LINKS */}
          {navItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleScroll(item.id)}
              className={`cursor-pointer text-2xl sm:text-3xl font-heading transition-all duration-500 ${
                mobileMenuOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              } ${
                activeSection === item.id ? "text-gold" : "text-gray-300"
              } hover:text-gold hover:scale-110`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {item.label}
            </div>
          ))}

          {/* MOBILE CTA BUTTON */}
          <button
            onClick={() => handleScroll("book")}
            className={`mt-6 px-8 py-3 rounded-xl text-lg
            bg-gradient-to-r from-gold to-yellow-500
            text-black font-semibold
            shadow-xl shadow-gold/40
            hover:scale-110 transition-all duration-500 ${
              mobileMenuOpen
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            }`}
            style={{ transitionDelay: `${navItems.length * 100}ms` }}
          >
            Book Lesson
          </button>
        </div>
      </div>
    </nav>
  );
}