import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const reviews = [
  {
    text: "My child's confidence and musical skills improved drastically.",
    author: "Parent of Piano Student",
    image: "/students/piano1.jpeg",
  },
  {
    text: "Structured lessons and excellent teaching style.",
    author: "Guitar Student",
    image: "/students/guitar.jpg",
  },
  {
    text: "Professional, patient, and inspiring teacher.",
    author: "Tabla Learner",
    image: "/students/tabla.jpg",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  // Auto-slide
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const goNext = () => setActive((prev) => (prev + 1) % reviews.length);
  const goPrev = () => setActive((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 py-12 sm:py-16 md:py-20 lg:py-24
      bg-gradient-to-b from-black/0 via-[#0b0b0f] to-black/0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-gold mb-10 sm:mb-14 md:mb-16 lg:mb-20 text-center">
          What Students & Parents Say
        </h2>

        {/* MOBILE & TABLET: Simple Fade Carousel */}
        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="bg-purple-900/20 backdrop-blur border border-gold/30 rounded-xl sm:rounded-2xl overflow-hidden shadow-xl"
            >
              {/* Image */}
              <div className="w-full h-48 sm:h-64 md:h-72 overflow-hidden">
                <img
                  src={reviews[active].image}
                  alt="Student"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 md:p-10">
                <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed mb-4 sm:mb-6">
                  "{reviews[active].text}"
                </p>
                <p className="text-gold font-semibold tracking-wide text-sm sm:text-base">
                  — {reviews[active].author}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Mobile Navigation */}
          <div className="flex items-center justify-center gap-4 sm:gap-6 mt-6 sm:mt-8">
            <button
              onClick={goPrev}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center hover:bg-gold/30 transition-all duration-300 text-gold"
              aria-label="Previous testimonial"
            >
              ←
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-300 ${
                    i === active ? "bg-gold w-6 sm:w-8" : "bg-gold/30"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center hover:bg-gold/30 transition-all duration-300 text-gold"
              aria-label="Next testimonial"
            >
              →
            </button>
          </div>
        </div>

        {/* DESKTOP: 3D Carousel */}
        <div className="hidden lg:block relative h-[360px] xl:h-[400px]">
          <div className="relative h-full flex justify-center items-center overflow-visible">
            {reviews.map((r, i) => {
              const total = reviews.length;
              const rawOffset = i - active;

              let offset = rawOffset;
              if (rawOffset > 1) offset = rawOffset - total;
              if (rawOffset < -1) offset = rawOffset + total;

              const isCenter = offset === 0;

              return (
                <motion.div
                  key={i}
                  onClick={() => setActive(i)}
                  initial={false}
                  animate={{
                    x: offset * 380,
                    scale: isCenter ? 1 : 0.85,
                    opacity: isCenter ? 1 : 0.4,
                  }}
                  transition={{
                    duration: 0.8,
                    ease: "easeOut",
                  }}
                  style={{
                    zIndex: isCenter ? 20 : 10,
                  }}
                  className={`absolute cursor-pointer
                    w-[680px] xl:w-[720px] h-[320px] xl:h-[360px]
                    bg-purple-900/20 backdrop-blur
                    border rounded-2xl
                    flex overflow-hidden shadow-2xl
                    transition-all duration-300
                    ${isCenter ? "border-gold/50 shadow-gold/20" : "border-gold/20"}`}
                >
                  {/* LEFT IMAGE */}
                  <div className="w-1/2">
                    <img
                      src={r.image}
                      alt="Student learning music"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* RIGHT TEXT */}
                  <div className="w-1/2 p-8 xl:p-10 flex flex-col justify-center">
                    <p className="text-lg xl:text-xl text-gray-200 leading-relaxed mb-4 xl:mb-6">
                      "{r.text}"
                    </p>
                    <p className="text-gold font-semibold tracking-wide text-sm xl:text-base">
                      — {r.author}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Desktop Dots */}
          <div className="flex justify-center gap-3 mt-10">
            {reviews.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  i === active ? "bg-gold w-10" : "bg-gold/30"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}