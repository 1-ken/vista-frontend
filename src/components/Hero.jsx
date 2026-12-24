import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import festiveImage from "../assets/Festive.png";

const Hero = () => {
  return (
    <section className="relative min-h-[85vh] w-full overflow-hidden bg-white">
      {/* Festive Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${festiveImage})`,
        }}
      />

      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-white/20" />

      {/* Main Content */}
      <div className="relative z-10 flex min-h-[85vh] items-center justify-center px-5 py-20 text-center">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center">

          {/* Small Intro */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-5 text-xs font-semibold uppercase tracking-[0.35em] text-[#073D32] sm:text-sm"
          >
            VistaVoyage Travel Group
          </motion.p>

          {/* Christmas Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="whitespace-nowrap font-serif text-[clamp(2rem,5.5vw,6rem)] font-medium leading-[1.02] tracking-tight text-[#073D32]"
          >
            Merry{" "}
            <span className="italic text-[#B58A32]">
              Christmas
            </span>
          </motion.h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-6 max-w-2xl text-sm leading-7 text-[#073D32] sm:text-base md:text-lg"
          >
            From all of us at Vista Voyage Travel Group, may your Christmas be filled with love,
            joy, peace, and wonderful meaningful moments and the blessing of being together. 
            Wherever you are, may you feel at home in the hearts of those who love you.
            Merry Christmas to you and your loved ones. 🎄
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/tours"
              className="group inline-flex items-center gap-3 rounded-full bg-[#073D32] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:bg-[#0B5142] hover:shadow-xl"
            >
              Explore Our Journeys
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-full border border-[#073D32] bg-white/80 px-8 py-4 text-sm font-semibold text-[#073D32] backdrop-blur-sm transition-all duration-300 hover:bg-[#073D32] hover:text-white"
            >
              <CalendarDays size={18} />
              Plan Your Next Journey
            </Link>
          </motion.div>

          {/* Closing Message */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-10 font-serif text-lg italic text-[#073D32] sm:text-xl"
          >
            Travel beautifully. Celebrate meaningfully.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;