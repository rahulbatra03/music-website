import { useState } from "react";
import { motion } from "framer-motion";

export default function Booking() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      phone: e.target.phone.value,
      instrument: e.target.instrument.value,
      timeslot: e.target.timeslot.value,
      date: e.target.date.value,
    };

    try {
      const res = await fetch(
        "https://script.google.com/macros/s/AKfycbxOQPifG8uN6OY7xwDwdofnpgrW4xHfZgv9aFtWROKcK4iEOzjHGfRodhH_SP2VNONwGQ/exec",
        {
          method: "POST",
          body: JSON.stringify(formData),
        }
      );

      alert("Lesson booked successfully 🎶");
      e.target.reset();
    } catch (err) {
      alert("Something went wrong. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="book"
      className="scroll-mt-20 py-12 sm:py-16 md:py-20 lg:py-24
      bg-gradient-to-b from-black/0 via-[#0b0b0f] to-black/0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12 md:mb-14 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-gold mb-3 sm:mb-4">
            Book Your Lesson
          </h2>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-xl mx-auto px-4">
            Start your musical journey with personalized, one-on-one guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start">
          {/* FORM CARD */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-purple-900/20 backdrop-blur
            border border-purple-500/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10"
          >
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 md:space-y-6">
              <input
                name="name"
                placeholder="Full Name"
                className="w-full p-3 sm:p-4 rounded-lg text-sm sm:text-base
                bg-[#0b0b0f] border border-purple-500/30 text-white
                focus:border-gold focus:ring-1 focus:ring-gold outline-none 
                transition-all duration-300 [color-scheme:dark]"
                required
              />

              <input
                name="email"
                type="email"
                placeholder="Email Address"
                className="w-full p-3 sm:p-4 rounded-lg text-sm sm:text-base
                bg-[#0b0b0f] border border-purple-500/30 text-white
                focus:border-gold focus:ring-1 focus:ring-gold outline-none 
                transition-all duration-300 [color-scheme:dark]"
                required
              />

              <input
                name="phone"
                type="tel"
                placeholder="Phone Number"
                className="w-full p-3 sm:p-4 rounded-lg text-sm sm:text-base
                bg-[#0b0b0f] border border-purple-500/30 text-white
                focus:border-gold focus:ring-1 focus:ring-gold outline-none 
                transition-all duration-300 [color-scheme:dark]"
                required
              />

              <select
                name="instrument"
                defaultValue=""
                className="w-full p-3 sm:p-4 rounded-lg text-sm sm:text-base
                bg-[#0b0b0f] border border-purple-500/30 text-white
                focus:border-gold focus:ring-1 focus:ring-gold outline-none 
                transition-all duration-300 [color-scheme:dark]"
                required
              >
                <option value="" disabled>
                  Select Instrument
                </option>
                <option>Piano</option>
                <option>Guitar</option>
                <option>Drums</option>
                <option>Tabla</option>
                <option>Music Theory</option>
              </select>

              {/* Time & Date - Responsive Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                <select
                  name="timeslot"
                  className="w-full p-3 sm:p-4 rounded-lg text-sm sm:text-base
                  bg-[#0b0b0f] border border-purple-500/30 text-white
                  focus:border-gold focus:ring-1 focus:ring-gold outline-none 
                  transition-all duration-300 [color-scheme:dark]"
                  required
                >
                  <option value="" disabled selected>Time Slot</option>
                  <option>11AM - 1PM</option>
                  <option>3PM - 5PM</option>
                  <option>6PM - 8PM</option>
                </select>

                <input
                  type="date"
                  name="date"
                  className="w-full p-3 sm:p-4 rounded-lg text-sm sm:text-base
                  bg-[#0b0b0f] border border-purple-500/30 text-white
                  focus:border-gold focus:ring-1 focus:ring-gold outline-none 
                  transition-all duration-300 [color-scheme:dark]"
                  required
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className="w-full py-3 sm:py-4 rounded-xl
                bg-gradient-to-r from-gold to-yellow-500
                text-black font-semibold text-base sm:text-lg
                hover:from-yellow-500 hover:to-gold
                disabled:opacity-50 disabled:cursor-not-allowed
                transition-all duration-300 shadow-lg shadow-gold/20
                hover:shadow-xl hover:shadow-gold/30"
              >
                {isSubmitting ? "Booking..." : "Book Your First Lesson"}
              </motion.button>

              <p className="text-xs sm:text-sm text-gray-400 text-center leading-relaxed">
                No commitment • Flexible scheduling • Online & Offline
              </p>
            </form>
          </motion.div>

          {/* FEES + TRUST */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-purple-900/10 backdrop-blur
            border border-purple-500/20 rounded-xl sm:rounded-2xl p-6 sm:p-8 md:p-10"
          >
            <h3 className="text-xl sm:text-2xl font-heading text-gold mb-4 sm:mb-6">
              Course Fees
            </h3>

            <ul className="space-y-3 sm:space-y-4 text-gray-300 text-sm sm:text-base mb-6 sm:mb-8">
              <li className="flex justify-between items-center">
                <span>Piano</span>
                <span className="text-gold font-semibold">₹1500 / session</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Guitar</span>
                <span className="text-gold font-semibold">₹1200 / session</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Drums</span>
                <span className="text-gold font-semibold">₹1200 / session</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Tabla</span>
                <span className="text-gold font-semibold">₹1200 / session</span>
              </li>
              <li className="flex justify-between items-center">
                <span>Music Theory</span>
                <span className="text-gold font-semibold">₹1000 / session</span>
              </li>
            </ul>

            <div className="border-t border-purple-500/30 pt-4 sm:pt-6 text-gray-400 text-xs sm:text-sm space-y-2 sm:space-y-3">
              <p className="flex items-start gap-2">
                <span className="text-gold mt-0.5">✔</span>
                <span>One-on-one personal lessons</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-gold mt-0.5">✔</span>
                <span>Tailored to student's level</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-gold mt-0.5">✔</span>
                <span>Experienced & patient teaching</span>
              </p>
              <p className="flex items-start gap-2">
                <span className="text-gold mt-0.5">✔</span>
                <span>Progress tracking & feedback</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}