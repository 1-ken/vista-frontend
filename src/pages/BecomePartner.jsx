
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import sarovaLogo from "../assets/saro.jpg";
import serenaLogo from "../assets/serena hotel.png";
import kenyaAirwaysLogo from "../assets/kenya airways.jfif";
import magicalKenyaLogo from "../assets/Magical kenya.jpeg";
import kataLogo from "../assets/kata.png";
import toskLogo from "../assets/tosk.jfif";
import iataLogo from "../assets/IATAa.jfif";
import africaTravelSistersLogo from "../assets/ats.jpeg";

const partners = [
  {
    name: "Sarova Hotels",
    logo: sarovaLogo,
    url: "https://www.sarovahotels.com",
  },
  {
    name: "Serena Hotels",
    logo: serenaLogo,
    url: "https://www.serenahotels.com",
  },
  {
    name: "Kenya Airways",
    logo: kenyaAirwaysLogo,
    url: "https://www.kenya-airways.com",
  },
  {
    name: "Magical Kenya",
    logo: magicalKenyaLogo,
    url: "https://magicalkenya.com",
  },
  {
    name: "IATA",
    logo: iataLogo,
    url: "https://www.iata.org",
  },
  {
    name: "KATA",
    logo: kataLogo,
    url: "https://katakenya.org",
  },
  {
    name: "TOSK",
    logo: toskLogo,
    url: "https://tosk.or.ke",
  },
  {
    name: "Africa Travel Sisters",
    logo: africaTravelSistersLogo,
    url: "https://africatravelsisters.com/",
  },
];

const partnerCategories = [
  "Hotels and Resorts",
  "Airlines and Aviation",
  "Tour Operators and Destination Management Companies",
  "Transport and Mobility Providers",
  "Experiences and Attractions",
  "Corporate Organisations",
];

const BecomePartner = () => {
  return (
    <main className="bg-white text-[#202522]">
      {/* Hero */}
      <section className="px-6 md:px-16 lg:px-24 pt-36 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <p className="text-[#c8a248] uppercase tracking-[0.28em] text-xs font-semibold mb-7">
              Partnerships
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl leading-[1.08] tracking-tight font-light text-[#0b3d2e]">
              Strong partnerships.
              <br />
              <span className="font-semibold">
                Exceptional journeys.
              </span>
            </h1>

            <p className="mt-8 text-base md:text-lg leading-8 text-gray-600 max-w-2xl">
              We believe meaningful travel experiences are built through
              strong relationships. At VistaVoyage, we work with trusted
              industry partners to deliver thoughtful travel solutions and
              memorable experiences.
            </p>

            <Link
              to="/partners/apply"
              className="inline-flex items-center gap-4 mt-10 bg-[#0b3d2e] text-white px-8 py-4 text-sm tracking-wide hover:bg-[#145541] transition-colors duration-300"
            >
              Become a Partner
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Existing Partners */}
      <section className="px-6 md:px-16 lg:px-24 py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-[#c8a248] uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Our Network
            </p>

            <h2 className="text-3xl md:text-4xl font-light text-[#0b3d2e] leading-tight">
              Partners and industry affiliations
            </h2>

            <p className="mt-5 text-gray-600 leading-7">
              We value the relationships and industry connections that
              strengthen our ability to serve travellers. These are some of
              the organisations within our network.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
            {partners.map((partner) => (
              <a
                key={partner.name}
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${partner.name} website`}
                className="group flex flex-col items-center justify-center min-h-[150px] border border-gray-100 px-5 py-7 hover:border-[#c8a248]/60 transition-colors duration-300"
              >
                <div className="h-20 w-full flex items-center justify-center">
                  <img
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    className="max-h-16 max-w-[85%] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex items-center gap-2 mt-5">
                  <span className="text-sm text-gray-700 font-medium">
                    {partner.name}
                  </span>
                  <ArrowUpRight
                    size={13}
                    className="text-[#c8a248] opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Approach */}
      <section className="px-6 md:px-16 lg:px-24 py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-24">
          <div>
            <p className="text-[#c8a248] uppercase tracking-[0.25em] text-xs font-semibold mb-5">
              Working Together
            </p>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-light text-[#0b3d2e] leading-tight">
              A network built on shared ambition.
            </h2>
          </div>

          <div className="flex flex-col justify-center">
            <p className="text-gray-600 leading-8">
              Our approach to partnerships is rooted in professionalism,
              reliability and a shared commitment to quality. We seek
              relationships that create value, encourage collaboration and
              contribute to better travel experiences.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
              Whether you represent an established hospitality brand, a
              destination management company or a specialist travel service,
              we welcome opportunities to build meaningful working
              relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="px-6 md:px-16 lg:px-24 py-20 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-[#c8a248] uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Collaboration
            </p>

            <h2 className="text-3xl md:text-4xl font-light text-[#0b3d2e]">
              Who we work with
            </h2>

            <p className="mt-5 text-gray-600 leading-7">
              We are open to collaborating with established and emerging
              businesses across the travel and hospitality industry.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-12">
            {partnerCategories.map((category, index) => (
              <div
                key={category}
                className="py-6 border-b border-gray-200 flex items-center gap-5"
              >
                <span className="text-xs text-[#c8a248] tabular-nums">
                  0{index + 1}
                </span>

                <p className="text-base text-gray-700">{category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Standards */}
      <section className="px-6 md:px-16 lg:px-24 py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 lg:gap-24">
          <div>
            <p className="text-[#c8a248] uppercase tracking-[0.25em] text-xs font-semibold mb-5">
              Our Standards
            </p>

            <h2 className="text-3xl md:text-4xl font-light text-[#0b3d2e] leading-tight">
              Partnerships grounded in trust and professionalism.
            </h2>
          </div>

          <div>
            <p className="text-gray-600 leading-8">
              We value partners who demonstrate professionalism, transparent
              business practices and a commitment to delivering quality
              services.
            </p>

            <p className="text-gray-600 leading-8 mt-5">
              Our aim is to establish dependable relationships that support
              efficient operations, excellent service delivery and lasting
              business growth.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 md:px-16 lg:px-24 py-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div className="max-w-2xl">
            <p className="text-[#c8a248] uppercase tracking-[0.25em] text-xs font-semibold mb-5">
              Let's Connect
            </p>

            <h2 className="text-3xl md:text-5xl font-light text-[#0b3d2e] leading-tight">
              Let's build something meaningful together.
            </h2>

            <p className="mt-6 text-gray-600 leading-7 max-w-xl">
              Get in touch with our team and explore opportunities to work
              together.
            </p>
          </div>

          <Link
            to="/partners/apply"
            className="inline-flex items-center justify-center gap-4 bg-[#0b3d2e] text-white px-8 py-4 text-sm tracking-wide hover:bg-[#145541] transition-colors duration-300 shrink-0"
          >
            Apply to Partner
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default BecomePartner;
