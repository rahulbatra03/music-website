import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      title: "Book Your Lesson",
      desc: "Choose your preferred time and instrument using our simple booking system.",
      icon: "📅"
    },
    {
      title: "Get Setup",
      desc: "Receive lesson link and setup instructions. Just a device & internet.",
      icon: "⚙️"
    },
    {
      title: "Join Your Lesson",
      desc: "Connect via Zoom, Google Meet, or Microsoft Teams.",
      icon: "🎥"
    },
    {
      title: "Practice & Progress",
      desc: "Get practice material and regular progress assessments.",
      icon: "📈"
    },
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-black/0 via-black/50 via-[#0b0b0f] via-[#0b0b0f] via-black/50 to-black/0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-gold mb-8 sm:mb-10 md:mb-12 text-center">
          How Lessons Work
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(207, 168, 92, 0.2)" }}
              className="relative border border-gold/30 bg-black/40 backdrop-blur-sm p-6 sm:p-8 rounded-xl text-center group hover:border-gold/60 transition-all duration-300"
            >
              {/* Step Number Badge */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-gold to-amber-500 flex items-center justify-center shadow-lg shadow-gold/40">
                <span className="text-black font-bold text-lg sm:text-xl">{i + 1}</span>
              </div>

              {/* Icon */}
              <div className="text-5xl sm:text-6xl mb-4 sm:mb-6 mt-4 group-hover:scale-110 transition-transform duration-300">
                {step.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-semibold text-gold mb-2 sm:mb-3 group-hover:text-amber-300 transition-colors">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {step.desc}
              </p>

              {/* Connecting Arrow (Desktop Only) */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 text-gold/40 text-2xl">
                  →
                </div>
              )}

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-xl bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-10 sm:mt-12 md:mt-16"
        >
          <p className="text-gray-300 text-sm sm:text-base mb-4 sm:mb-6">
            Ready to start your musical journey?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              const bookingSection = document.getElementById("book");
              if (bookingSection) {
                bookingSection.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-gradient-to-r from-gold to-amber-500 hover:from-amber-500 hover:to-gold text-black font-semibold px-6 sm:px-8 py-3 sm:py-4 rounded-full text-sm sm:text-base transition-all duration-300 shadow-lg shadow-gold/30 hover:shadow-xl hover:shadow-gold/50"
          >
            Book Your First Lesson
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}