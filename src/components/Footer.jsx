export default function Footer() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-dark/60 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16 pt-12 sm:pt-14 md:pt-16 pb-8 sm:pb-10">
        
        {/* TOP */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 md:gap-12">

          {/* BRAND */}
          <div>
            <h3 className="font-heading text-xl sm:text-2xl text-gold mb-3 sm:mb-4">
              Music Academy
            </h3>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed max-w-sm">
              Personalized music education designed to build confidence,
              creativity, and lifelong musical skills.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-base sm:text-lg">
              Quick Links
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
              <li 
                onClick={() => scrollToSection("home")}
                className="hover:text-gold hover:translate-x-1 transition-all duration-300 cursor-pointer"
              >
                → Home
              </li>
              <li 
                onClick={() => scrollToSection("about")}
                className="hover:text-gold hover:translate-x-1 transition-all duration-300 cursor-pointer"
              >
                → About
              </li>
              <li 
                onClick={() => scrollToSection("services")}
                className="hover:text-gold hover:translate-x-1 transition-all duration-300 cursor-pointer"
              >
                → Courses
              </li>
              <li 
                onClick={() => scrollToSection("testimonials")}
                className="hover:text-gold hover:translate-x-1 transition-all duration-300 cursor-pointer"
              >
                → Testimonials
              </li>
              <li 
                onClick={() => scrollToSection("book")}
                className="hover:text-gold hover:translate-x-1 transition-all duration-300 cursor-pointer"
              >
                → Book Lesson
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-3 sm:mb-4 text-base sm:text-lg">
              Contact
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-gray-400 text-sm sm:text-base">
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">📞</span>
                <a href="tel:+91XXXXXXXXXX" className="hover:text-gold transition-colors">
                  +91 XXXXXXXXXX
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">📧</span>
                <a href="mailto:info@musicacademy.com" className="hover:text-gold transition-colors break-all">
                  info@musicacademy.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="flex-shrink-0">🌍</span>
                <span>Online & Offline Lessons</span>
              </li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-8 sm:my-10" />

        {/* BOTTOM */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 text-xs sm:text-sm text-gray-500">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Music Academy. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Crafted with passion for music 🎶
          </p>
        </div>

      </div>
    </footer>
  );
}