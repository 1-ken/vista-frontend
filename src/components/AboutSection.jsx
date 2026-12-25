
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal';

import tanzaniaVideo from '../assets/Tanzania.mp4';
import kenyaVideo from '../assets/kenya.MOV';
import ugandaVideo from '../assets/uganda.MP4';

const AboutSection = () => {
  const services = [
    'Corporate Travel Management',
    'Luxury African Safaris',
    'Air Ticketing & Reservations',
    'Visa & Travel Assistance',
    'Destination Management',
    'Group & Family Holidays',
  ];

  return (
    <section className="bg-white py-20 md:py-28 px-6 md:px-16 overflow-hidden">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* ================= LEFT: DESTINATION VIDEOS ================= */}
        <div className="relative">

          {/* Decorative Accent */}
          <div className="absolute -top-5 -left-5 w-24 h-24 border-t-2 border-l-2 border-[#C8A248] z-0" />

          <div className="relative z-10 grid grid-cols-2 gap-4">

            {/* Kenya */}
            <Reveal>
              <div className="overflow-hidden rounded-xl h-44 md:h-52 bg-[#0B3D2E]/10">
                <video
                  src={kenyaVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Travel experiences in Kenya"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>

            {/* Tanzania */}
            <Reveal delay={0.15}>
              <div className="overflow-hidden rounded-xl row-span-2 min-h-[360px] md:min-h-[440px] bg-[#0B3D2E]/10">
                <video
                  src={tanzaniaVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Safari experiences in Tanzania"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>

            {/* Uganda */}
            <Reveal delay={0.25}>
              <div className="overflow-hidden rounded-xl h-44 md:h-52 bg-[#0B3D2E]/10">
                <video
                  src={ugandaVideo}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-label="Travel experiences in Uganda"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </Reveal>

          </div>

          {/* Bottom Accent */}
          <div className="absolute -bottom-5 -right-5 w-24 h-24 border-b-2 border-r-2 border-[#0B3D2E] z-0" />

          {/* Image Caption */}
          <div className="absolute bottom-5 left-5 z-20 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-lg shadow-lg">
            <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.2em] font-bold">
              Discover Africa
            </p>
            <p className="text-black/60 text-xs mt-1">
              Explore beyond the ordinary.
            </p>
          </div>

        </div>


        {/* ================= RIGHT: ABOUT CONTENT ================= */}
        <div className="space-y-8">

          {/* Section Heading */}
          <Reveal>
            <div className="space-y-5">

              <div className="flex items-center gap-3">
                <span className="w-10 h-[2px] bg-[#C8A248]" />
                <p className="text-[#0B3D2E] uppercase tracking-[0.35em] text-[11px] font-bold">
                  Discover VistaVoyage
                </p>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-black leading-[1.12]">
                Your Journey,
                <br />
                <span className="italic text-[#0B3D2E]">
                  Thoughtfully
                </span>
                <br />
                Managed.
              </h2>

            </div>
          </Reveal>


          {/* Company Overview */}
          <Reveal delay={0.15}>
            <div className="space-y-4">

              <p className="text-black/75 text-base md:text-lg leading-relaxed">
                Established in 2020, VistaVoyage Travel Group is a
                premier Kenya-based travel management company
                dedicated to creating exceptional travel experiences
                through professional expertise, personalised service
                and meticulous planning.
              </p>

              <p className="text-black/65 text-sm md:text-base leading-relaxed">
                From corporate travel management and international
                air ticketing to bespoke African safaris, destination
                management and tailored holiday experiences, we bring
                together the expertise and partnerships needed to
                make every journey seamless.
              </p>

              <p className="text-black/65 text-sm md:text-base leading-relaxed">
                As an IATA Accredited Agent, we serve individuals,
                families, groups and corporate clients across inbound
                and outbound travel, providing dedicated assistance
                from the planning stage to the completion of every journey.
              </p>

            </div>
          </Reveal>


          {/* Brand Statement */}
          <Reveal delay={0.25}>
            <div className="border-l-[3px] border-[#C8A248] pl-6 py-2">

              <p className="text-[#0B3D2E] font-serif text-xl md:text-2xl italic leading-relaxed">
                "Navigating dreams, endless vistas."
              </p>

              <p className="text-black/45 text-[10px] uppercase tracking-[0.25em] mt-3 font-semibold">
                Our Promise
              </p>

            </div>
          </Reveal>


          {/* Services */}
          <Reveal delay={0.3}>
            <div className="space-y-5 pt-2">

              <h3 className="text-black text-xs uppercase tracking-[0.25em] font-bold">
                Your Travel Partner Across Every Journey
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">

                {services.map((service, i) => (
                  <div key={i} className="flex items-center gap-3">

                    <CheckCircle2
                      className="w-4 h-4 text-[#C8A248] flex-shrink-0"
                    />

                    <span className="text-black/75 text-xs md:text-sm">
                      {service}
                    </span>

                  </div>
                ))}

              </div>

            </div>
          </Reveal>


          {/* CTA */}
          <Reveal delay={0.4}>
            <div className="flex flex-wrap items-center gap-6 pt-4">

              <Link
                to="/about"
                className="inline-flex items-center gap-4 bg-[#0B3D2E] text-white px-8 py-4 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-500 hover:bg-[#C8A248] hover:text-black group"
              >
                Discover Our Story

                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <span className="text-black/40 text-[10px] uppercase tracking-[0.15em]">
                Established 2020
              </span>

            </div>
          </Reveal>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
