
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";

import wrcSafariRallyImage from "../assets/WRC - Safari 2023.jpeg";
import maasaiMaraImage from "../assets/Maasai.jpeg";
import dubaiImage from "../assets/Dubai p.jpeg";
import lamuImage from "../assets/Lamu Cultural Festival.jpeg";
import seychellesImage from "../assets/Seychelles.jpg";

const destinations = [
  {
    name: "Kenya",
    tours: "Safari & Adventure",
    image: wrcSafariRallyImage,
    link: "/destinations/kenya",
  },
  {
    name: "Maasai Mara",
    tours: "Wildlife & Safari",
    image: maasaiMaraImage,
    link: "/destinations/maasai-mara",
  },
  {
    name: "Dubai",
    tours: "Luxury & City Escapes",
    image: dubaiImage,
    link: "/destinations/dubai",
  },
  {
    name: "Lamu",
    tours: "Culture & Coastal Retreats",
    image: lamuImage,
    link: "/destinations/lamu",
  },
  {
    name: "Seychelles",
    tours: "Island & Beach Escapes",
    image: seychellesImage,
    link: "/destinations/seychelles",
  },
  {
    name: "African Safaris",
    tours: "Explore the Wild",
    image: maasaiMaraImage,
    link: "/destinations/africa",
  },
];

const luxuryDestinations = [
  {
    name: "Kenya",
    image: wrcSafariRallyImage,
    link: "/destinations/kenya",
  },
  {
    name: "Maasai Mara",
    image: maasaiMaraImage,
    link: "/destinations/maasai-mara",
  },
  {
    name: "Dubai",
    image: dubaiImage,
    link: "/destinations/dubai",
  },
  {
    name: "Lamu",
    image: lamuImage,
    link: "/destinations/lamu",
  },
  {
    name: "Seychelles",
    image: seychellesImage,
    link: "/destinations/seychelles",
  },
  {
    name: "African Safaris",
    image: maasaiMaraImage,
    link: "/destinations/africa",
  },
  {
    name: "Coastal Escapes",
    image: lamuImage,
    link: "/destinations/coastal-escapes",
  },
  {
    name: "Luxury Adventures",
    image: wrcSafariRallyImage,
    link: "/destinations/adventures",
  },
];

const DestinationsGrid = () => {
  return (
    <section className="bg-[#f7f5f1] py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">

        {/* MAIN SECTION INTRODUCTION */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14 md:mb-16">

            <div className="max-w-2xl">
              <p className="text-[#C8A248] uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold mb-4">
                Explore Luxury Travel Destinations
              </p>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#0B3D2E] leading-[1.12]">
                Discover the World's Finest
                <span className="block italic text-[#C8A248]">
                  Travel Destinations
                </span>
              </h2>
            </div>

            <div className="max-w-xl lg:pb-2">
              <p className="text-gray-600 text-sm md:text-base leading-[1.9]">
                Explore unforgettable Kenya safaris, luxury African holidays,
                coastal escapes and international travel destinations.
                Discover carefully curated holiday packages and tailor-made
                journeys designed around your interests.
              </p>
            </div>

          </div>
        </Reveal>

        {/* DESTINATION COLLECTION */}
        <Reveal>
          <div className="relative mb-24">

            <div className="flex items-center justify-between mb-7">
              <div>
                <p className="text-[#C8A248] uppercase tracking-[0.2em] text-xs font-semibold mb-2">
                  Where to next?
                </p>

                <h3 className="text-2xl md:text-3xl font-serif text-[#0B3D2E]">
                  Explore Our Destinations
                </h3>
              </div>

              <Link
                to="/destinations"
                className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D2E] hover:text-[#C8A248] transition-colors"
              >
                View All Destinations
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {destinations.map((dest, index) => (
                <motion.div
                  key={dest.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                >
                  <Link
                    to={dest.link}
                    className="group relative block h-[360px] md:h-[410px] overflow-hidden rounded-sm"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/10" />

                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">

                      <p className="text-white/90 text-xs uppercase tracking-[0.2em] mb-3">
                        {dest.tours}
                      </p>

                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <span className="block text-[#C8A248] text-[10px] uppercase tracking-[0.25em] mb-2">
                            VistaVoyage
                          </span>

                          <h3 className="!text-white text-3xl md:text-4xl font-serif font-semibold">
                            {dest.name}
                          </h3>
                        </div>

                        <span className="w-11 h-11 shrink-0 rounded-full border border-white/70 flex items-center justify-center text-white group-hover:bg-[#C8A248] group-hover:border-[#C8A248] transition-all duration-300">
                          <ArrowUpRight size={20} />
                        </span>
                      </div>

                      <div className="w-12 h-[2px] bg-[#C8A248] mt-5 group-hover:w-20 transition-all duration-500" />

                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <Link
              to="/destinations"
              className="md:hidden inline-flex items-center gap-2 mt-7 text-sm font-semibold text-[#0B3D2E]"
            >
              View All Destinations
              <ArrowRight size={17} />
            </Link>

          </div>
        </Reveal>

        {/* LUXURY DESTINATION COLLECTION */}
        <Reveal>
          <div className="mb-10">

            {/* SECOND SECTION INTRODUCTION */}
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">

              <div className="max-w-2xl">
                <p className="text-[#C8A248] uppercase tracking-[0.25em] text-[10px] md:text-xs font-semibold mb-4">
                  Curated Safari & Holiday Experiences
                </p>

                <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-[#0B3D2E] leading-[1.15]">
                  Explore Exceptional
                  <span className="block italic text-[#C8A248]">
                    Safari & Holiday Destinations
                  </span>
                </h3>
              </div>

              <div className="max-w-xl lg:pb-1">
                <p className="text-gray-600 text-sm md:text-base leading-[1.9]">
                  Discover unforgettable African safari holidays, luxury
                  beach escapes and international travel experiences.
                  From the Maasai Mara and Kenya's coastline to destinations
                  around the world, explore journeys selected for
                  exceptional travel experiences.
                </p>
              </div>

            </div>

            {/* DESTINATION GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {luxuryDestinations.map((dest, index) => (
                <motion.div
                  key={`${dest.name}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                >
                  <Link
                    to={dest.link}
                    className="group relative block h-[280px] md:h-[320px] overflow-hidden rounded-sm"
                  >
                    <img
                      src={dest.image}
                      alt={dest.name}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

                    <div className="absolute inset-0 flex flex-col justify-end p-6">

                      <span className="text-[#C8A248] uppercase tracking-[0.2em] text-[10px] mb-2">
                        Discover
                      </span>

                      <h4 className="!text-white text-2xl font-serif font-semibold">
                        {dest.name}
                      </h4>

                      <div className="flex items-center justify-between mt-4">
                        <span className="w-10 h-[2px] bg-[#C8A248] group-hover:w-16 transition-all duration-500" />

                        <span className="text-white">
                          <ArrowUpRight size={20} />
                        </span>
                      </div>

                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

          </div>
        </Reveal>

        {/* CALL TO ACTION */}
        <Reveal>
          <div className="relative bg-[#0B3D2E] px-7 py-12 md:px-14 md:py-14 mt-20 overflow-hidden">

            <div className="absolute top-0 right-0 w-64 h-64 rounded-full border border-white/10 translate-x-1/3 -translate-y-1/3" />

            <div className="absolute bottom-0 right-20 w-40 h-40 rounded-full border border-[#C8A248]/20 translate-y-1/2" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">

              <div className="text-center md:text-left max-w-2xl">
                <p className="text-[#C8A248] uppercase tracking-[0.25em] text-xs font-semibold mb-3">
                  Your Journey Begins Here
                </p>

                <h3 className="text-white text-3xl md:text-4xl font-serif mb-4">
                  Let Us Curate Your Next Escape
                </h3>

                <p className="text-white/80 text-sm md:text-base leading-relaxed">
                  Tell us what inspires you. We will take care of the details
                  and create a journey worth remembering.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-[#C8A248] text-[#0B3D2E] px-7 py-4 text-sm font-semibold tracking-wide hover:bg-white transition-colors duration-300 whitespace-nowrap"
              >
                Plan Your Journey
                <ArrowRight size={18} />
              </Link>

            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default DestinationsGrid;
