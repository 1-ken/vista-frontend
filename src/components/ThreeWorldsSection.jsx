
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Compass,
  Globe,
} from 'lucide-react';
import Reveal from './Reveal';

// YOUR LOCAL ASSETS
import experiencesImage from '../assets/closeup.jpg';
import journeysImage from '../assets/Maasai.jpeg';
import worldwideImage from '../assets/capp.jpg';
import bespokeImage from '../assets/Lamu Cultural Festival.jpeg';

const WORLDS = [
  {
    number: '01',
    category: 'EXPERIENCES',
    subtitle: 'Make Every Hour Count',
    title: 'Discover More. Experience More.',
    duration: '4–12 HOURS',
    description:
      'Make the most of your time with carefully planned day experiences. From Nairobi city discoveries and wildlife encounters to heritage trails, enjoy memorable experiences without committing to a multi-day holiday.',
    features: [
      'The Nairobi Experience | 12 Hours',
      'Nairobi Wildlife Escape | 6 Hours',
      'Karen Heritage & Artisan Trail | 5 Hours',
    ],
    image: experiencesImage,
    imageAlt: 'Wildlife experience in Kenya',
    link: '/tours?world=experience',
    icon: Clock,
  },
  {
    number: '02',
    category: 'JOURNEYS',
    subtitle: 'Explore Beyond the Expected',
    title: 'Africa, Beautifully Explored.',
    duration: 'MULTI-DAY JOURNEYS',
    description:
      'From the iconic plains of the Maasai Mara to Amboseli and the Kenyan coast, discover thoughtfully planned safaris and holidays that bring together exceptional destinations, accommodation and experiences.',
    features: [
      'Exclusive Maasai Mara Luxury Safari | 5 Days',
      'Amboseli: Land of Giants | 3 Days',
      'Kenya Bush & Diani Beach Escape | 7 Days',
    ],
    image: journeysImage,
    imageAlt: 'Maasai Mara safari experience',
    link: '/tours?world=journey',
    icon: Compass,
  },
  {
    number: '03',
    category: 'WORLDWIDE',
    subtitle: 'Beyond Borders',
    title: 'The World Is Within Reach.',
    duration: 'GLOBAL DESTINATIONS',
    description:
      'Discover international destinations through a considered collection of holidays, city escapes and tailor-made adventures. From Africa to the Middle East, Europe and beyond, we bring your travel ambitions closer.',
    features: [
      'South Africa: Cape Town & Kruger Expedition',
      'Dubai & Arabian Desert Retreat',
      'Rwanda: Mountain Gorilla Expedition',
    ],
    image: worldwideImage,
    imageAlt: 'International travel destination',
    link: '/tours?world=worldwide',
    icon: Globe,
  },
];

export default function ThreeWorldsSection() {
  return (
    <section className="relative bg-white py-20 md:py-28 px-6 overflow-hidden">

      <div className="max-w-7xl mx-auto">

        {/* SECTION INTRODUCTION */}
        <Reveal>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 items-end mb-14 md:mb-20">

            <div>
              <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.3em] font-semibold mb-5">
                THE VISTAVOYAGE COLLECTION
              </p>

              <h2 className="font-serif text-4xl md:text-5xl lg:text-[3.8rem] text-[#17231D] leading-[1.12]">
                Travel that moves
                <span className="block italic text-[#0B3D2E]">
                  you forward.
                </span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="text-[#515D55] text-sm md:text-base leading-[1.9] max-w-xl">
                From executive travel and carefully planned escapes to
                extraordinary safaris and international holidays,
                VistaVoyage brings together the expertise, connections
                and attention to detail that make every journey count.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-3 mt-6 text-[#0B3D2E] text-[10px] uppercase tracking-[0.2em] font-semibold border-b border-[#C8A248] pb-2 hover:text-[#A17B31] transition-colors"
              >
                Start Planning
                <ArrowRight size={15} />
              </Link>
            </div>

          </div>
        </Reveal>

        {/* TRAVEL COLLECTIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">

          {WORLDS.map((world, index) => (
            <Reveal key={world.category} delay={index * 0.12}>

              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3 }}
                className="group h-full flex flex-col bg-white border border-[#E7E4DC] hover:border-[#C8A248]/60 transition-colors duration-300"
              >

                {/* IMAGE */}
                <div className="relative h-[270px] md:h-[300px] overflow-hidden">

                  <img
                    src={world.image}
                    alt={world.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20" />

                  {/* IMAGE LABELS */}
                  <div className="absolute top-5 left-5 right-5 flex items-center justify-between">

                    <span className="text-white text-[10px] font-semibold tracking-[0.22em]">
                      {world.number} / {world.category}
                    </span>

                    <span className="text-white text-[9px] uppercase tracking-[0.15em] border border-white/70 px-3 py-2">
                      {world.duration}
                    </span>

                  </div>

                  {/* IMAGE HEADING */}
                  <div className="absolute bottom-6 left-6 right-6">

                    <p className="text-white text-[10px] uppercase tracking-[0.22em] font-semibold mb-3">
                      {world.subtitle}
                    </p>

                    <h3 className="font-serif text-white text-2xl md:text-[1.8rem] leading-tight">
                      {world.title}
                    </h3>

                  </div>

                </div>

                {/* CARD CONTENT */}
                <div className="flex-1 flex flex-col p-6 md:p-7">

                  <p className="text-[#59645C] text-sm leading-[1.85] mb-7">
                    {world.description}
                  </p>

                  {/* FEATURED ITINERARIES */}
                  <div className="border-t border-[#EAE8E1] pt-5 mb-7 flex-1">

                    <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.2em] font-semibold mb-5">
                      Selected Experiences
                    </p>

                    <div className="space-y-4">

                      {world.features.map((item, i) => (
                        <div
                          key={i}
                          className="flex items-start gap-3"
                        >

                          <span className="text-[#C8A248] text-[10px] font-semibold mt-0.5">
                            0{i + 1}
                          </span>

                          <p className="text-[#27352D] text-xs leading-relaxed font-medium">
                            {item}
                          </p>

                        </div>
                      ))}

                    </div>

                  </div>

                  {/* CARD CTA */}
                  <Link
                    to={world.link}
                    className="flex items-center justify-between border-t border-[#EAE8E1] pt-5 text-[#0B3D2E] group/link"
                  >

                    <span className="text-[10px] uppercase tracking-[0.18em] font-semibold">
                      Explore {world.category.toLowerCase()}
                    </span>

                    <span className="w-9 h-9 flex items-center justify-center border border-[#D9DED8] group-hover/link:bg-[#0B3D2E] group-hover/link:text-white group-hover/link:border-[#0B3D2E] transition-all duration-300">
                      <ArrowRight size={15} />
                    </span>

                  </Link>

                </div>

              </motion.article>

            </Reveal>
          ))}

        </div>

        {/* BESPOKE TRAVEL FEATURE */}
        <Reveal delay={0.2}>
          <div className="relative mt-10 md:mt-14 min-h-[340px] md:min-h-[390px] overflow-hidden">

            <img
              src={bespokeImage}
              alt="Lamu and the Kenyan coast"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-black/55" />

            <div className="relative z-10 min-h-[340px] md:min-h-[390px] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 p-8 md:p-12 lg:p-16">

              <div className="max-w-2xl">

                <p className="text-white text-[10px] uppercase tracking-[0.3em] font-semibold mb-5">
                  PERSONALISED TRAVEL PLANNING
                </p>

                {/* VIVID RED BESPOKE HEADING */}
                <h3 className="font-serif text-3xl md:text-5xl leading-tight mb-5">
                  <span className="block !text-[#FF0000]">
                    Some journeys deserve
                  </span>
                  <span className="block italic !text-[#FF0000]">
                    a different approach.
                  </span>
                </h3>

                <p className="text-white text-sm md:text-base leading-[1.9] max-w-xl">
                  Have a destination in mind or a particular experience
                  you would like to create? Let us bring your ideas
                  together into a journey planned around your
                  preferences, priorities and travel style.
                </p>

              </div>

              <div className="flex-shrink-0">

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-4 bg-white hover:bg-[#C8A248] text-[#0B3D2E] px-7 py-4 text-[10px] uppercase tracking-[0.2em] font-semibold transition-all duration-300 group"
                >
                  Discuss Your Plans

                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>

              </div>

            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
