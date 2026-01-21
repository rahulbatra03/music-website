import { motion } from "framer-motion";

export default function Roadmap() {
  const stages = [
    {
      stage: "Stage 1",
      title: "Foundations",
      desc: "Posture, finger exercises, and your very first notes.",
    },
    {
      stage: "Stage 2",
      title: "The Language",
      desc: "Reading sheet music, understanding rhythm, and timing.",
    },
    {
      stage: "Stage 3",
      title: "Harmony & Melody",
      desc: "Playing chords, scales, and creating beautiful melodies.",
    },
    {
      stage: "Stage 4",
      title: "Stagecraft",
      desc: "Building confidence, stage presence, and performance prep.",
    },
  ];

  return (
    <section
      id="roadmap"
      className="scroll-mt-20 py-12 sm:py-16 md:py-20 lg:py-28
      bg-gradient-to-b from-black/0 via-[#0b0b0f] to-black/0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading text-gold mb-10 sm:mb-14 md:mb-16 lg:mb-20 text-center">
          Your Musical Journey
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start">
          
          {/* LEFT: IMAGE */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden order-2 lg:order-1"
          >
            <img
              src="/roadmap/img1.png"
              alt="Student learning music"
              className="w-full h-64 sm:h-80 md:h-96 lg:h-[480px] xl:h-[540px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
              <h3 className="text-xl sm:text-2xl font-heading text-white mb-1">
                Music Mastery
              </h3>
              <p className="text-gray-300 text-sm sm:text-base">
                Keyboard • Guitar • Vocals • Tabla
              </p>
            </div>
          </motion.div>

          {/* RIGHT: ROADMAP */}
          <div className="relative order-1 lg:order-2">
            {/* Vertical line - Hidden on mobile */}
            <div className="hidden sm:block absolute left-3 sm:left-4 top-0 bottom-0 w-px bg-purple-500/30" />

            <div className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
              {stages.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                  className="relative flex gap-4 sm:gap-6 items-start sm:items-center group"
                >
                  {/* DOT */}
                  <div className="relative z-10 flex items-center flex-shrink-0 mt-1 sm:mt-0">
                    <div
                      className="
                        w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0b0b0f]
                        border-2 border-gold/40
                        flex items-center justify-center
                        transition-all duration-300
                        group-hover:border-gold
                        group-hover:shadow-[0_0_12px_rgba(234,179,8,0.6)]
                      "
                    >
                      <div
                        className="
                          w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gold
                          transition-transform duration-300
                          group-hover:scale-125
                        "
                      />
                    </div>
                  </div>

                  {/* CONTENT */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="
                      flex-1 bg-purple-900/20 border border-purple-500/30
                      rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 backdrop-blur
                      transition-all duration-300
                      group-hover:border-gold/60
                      group-hover:bg-purple-900/30
                      group-hover:shadow-lg group-hover:shadow-purple-500/20
                    "
                  >
                    <p className="text-xs sm:text-sm text-gold uppercase tracking-wide mb-1">
                      {s.stage}
                    </p>
                    <h4 className="text-lg sm:text-xl font-semibold mb-1 sm:mb-2 text-white">
                      {s.title}
                    </h4>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                      {s.desc}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}