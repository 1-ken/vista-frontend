
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

// ================= ASSETS =================
import rallyImage from "../assets/racing.JPG";
import maraImage from "../assets/Maasai.jpeg";
import lamuImage from "../assets/Lamu Cultural Festival.jpeg";
import afconImage from "../assets/afc.JPG";
import amboseliImage from "../assets/closeup.JPG";

const GREEN = "#0B3D2E";
const GOLD = "#C8A248";

// ================= SEASONAL EXPERIENCES =================
const seasons = [
  {
    id: "jan-feb",
    months: "JANUARY – FEBRUARY",
    title: "The Dry Season",
    category: "SAFARI & COASTAL ESCAPES",
    description:
      "Enjoy excellent wildlife viewing, warm coastal weather and outdoor adventures across Kenya during the dry season.",
    image: amboseliImage,
    imageAlt: "Amboseli wildlife and elephant encounter",
    location: "Amboseli, Tsavo & Kenya Coast",
    activities: [
      {
        name: "Amboseli National Park",
        detail: "Elephant encounters and views of Mount Kilimanjaro.",
      },
      {
        name: "Tsavo National Parks",
        detail: "Wildlife safaris across Kenya's expansive wilderness.",
      },
      {
        name: "Diani & Watamu",
        detail: "Beach holidays, marine excursions and water activities.",
      },
      {
        name: "Mount Kenya",
        detail: "Mountain trekking and scenic outdoor adventures.",
      },
      {
        name: "Magical Kenya Open",
        detail: "An international golf experience in Nairobi.",
      },
    ],
  },
  {
    id: "mar-may",
    months: "MARCH – MAY",
    title: "The Green Season",
    category: "NATURE & ADVENTURE",
    description:
      "Discover greener landscapes, dramatic scenery and rewarding experiences for photography, nature lovers and adventure travellers.",
    image: rallyImage,
    imageAlt: "WRC Safari Rally racing action",
    location: "Naivasha, Laikipia & Kenya's Parks",
    activities: [
      {
        name: "WRC Safari Rally",
        detail: "Experience world-class motorsport in Naivasha.",
      },
      {
        name: "Lake Naivasha",
        detail: "Boat excursions, birdwatching and lakeside experiences.",
      },
      {
        name: "Hell's Gate National Park",
        detail: "Cycling, hiking and dramatic volcanic landscapes.",
      },
      {
        name: "Birdwatching & Photography",
        detail: "Explore Kenya's diverse birdlife and green landscapes.",
      },
      {
        name: "Rhino Charge",
        detail: "A unique off-road conservation fundraising event.",
      },
    ],
  },
  {
    id: "jun-jul",
    months: "JUNE – JULY",
    title: "The Season of Action",
    category: "SPORT & WILDLIFE",
    description:
      "Kenya takes centre stage with major sporting events, exciting city experiences and the beginning of the Great Migration season.",
    image: afconImage,
    imageAlt: "AFCON 2027 Pamoja event artwork",
    location: "Nairobi, Kenya & Host Cities",
    activities: [
      {
        name: "AFCON PAMOJA 2027",
        detail: "Experience Africa's biggest football tournament.",
      },
      {
        name: "Lewa Safari Marathon",
        detail: "A memorable running experience in a wildlife conservancy.",
      },
      {
        name: "Maasai Mara Safaris",
        detail: "Explore the reserve as the migration season approaches.",
      },
      {
        name: "Kenya Coast Holidays",
        detail: "Enjoy coastal escapes during the cooler dry season.",
      },
      {
        name: "Nairobi City Experiences",
        detail: "Discover restaurants, culture, shopping and city attractions.",
      },
    ],
  },
  {
    id: "aug-oct",
    months: "AUGUST – OCTOBER",
    title: "The Migration Season",
    category: "WILDLIFE & CULTURE",
    description:
      "Witness one of nature's most remarkable spectacles as millions of wildebeest and other wildlife move through the Mara ecosystem.",
    image: maraImage,
    imageAlt: "Great Migration wildlife in the Maasai Mara",
    location: "Maasai Mara & Northern Kenya",
    activities: [
      {
        name: "Great Migration Safaris",
        detail: "Follow the seasonal wildlife movement in the Mara.",
      },
      {
        name: "Mara River Experiences",
        detail: "Explore the famous river crossing areas with expert guides.",
      },
      {
        name: "Maasai Cultural Experiences",
        detail: "Discover local traditions, heritage and community life.",
      },
      {
        name: "Maralal Camel Derby",
        detail: "Experience a distinctive cultural and sporting event.",
      },
      {
        name: "Nairobi Marathon",
        detail: "Take part in one of Kenya's major running events.",
      },
    ],
  },
  {
    id: "nov-dec",
    months: "NOVEMBER – DECEMBER",
    title: "The Festive Season",
    category: "CULTURE & HOLIDAY ESCAPES",
    description:
      "End the year with coastal holidays, cultural celebrations, family getaways and memorable festive experiences across Kenya.",
    image: lamuImage,
    imageAlt: "Lamu cultural festival celebrations",
    location: "Lamu, Mombasa, Kisumu & Beyond",
    activities: [
      {
        name: "Lamu Cultural Festival",
        detail: "Discover Swahili heritage, dhow sailing and local traditions.",
      },
      {
        name: "Mombasa Carnival",
        detail: "Celebrate coastal culture, music and colourful parades.",
      },
      {
        name: "Rusinga Island Festival",
        detail: "Experience the culture and heritage of the Abasuba community.",
      },
      {
        name: "Christmas at the Coast",
        detail: "Enjoy family holidays in Diani, Watamu and Mombasa.",
      },
      {
        name: "New Year Getaways",
        detail: "Welcome the new year with a safari or beach escape.",
      },
    ],
  },
];

const SafariRallySection = () => {
  const [activeSeason, setActiveSeason] = useState("jan-feb");

  const selectedSeason =
    seasons.find((season) => season.id === activeSeason) || seasons[0];

  return (
    <section className="bg-[#F7F6F2] py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* SECTION INTRO */}
        <Reveal>
          <div className="grid lg:grid-cols-2 gap-8 items-end mb-10">

            <div>
              <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.3em] font-bold mb-4">
                Discover Kenya Throughout the Year
              </p>

              <h2 className="font-serif text-3xl md:text-5xl leading-tight text-[#17231D]">
                Experience Kenya,
                <br />
                <span className="italic text-[#0B3D2E]">
                  Season by Season.
                </span>
              </h2>
            </div>

            <p className="text-black/60 text-sm leading-relaxed max-w-lg lg:justify-self-end">
              From wildlife encounters and international sporting events
              to coastal escapes and cultural celebrations, discover
              experiences that make every season in Kenya memorable.
            </p>

          </div>
        </Reveal>

        {/* SEASON SELECTOR */}
        <div className="flex overflow-x-auto gap-2 pb-3 mb-7 border-b border-black/10 scrollbar-hide">
          {seasons.map((season) => (
            <button
              key={season.id}
              onClick={() => setActiveSeason(season.id)}
              className={`flex-shrink-0 px-4 py-3 text-[10px] md:text-xs uppercase tracking-[0.12em] font-semibold transition-all duration-300 border-b-2 ${
                activeSeason === season.id
                  ? "text-[#0B3D2E] border-[#C8A248]"
                  : "text-black/45 border-transparent hover:text-[#0B3D2E]"
              }`}
            >
              {season.months}
            </button>
          ))}
        </div>

        {/* SELECTED SEASON */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSeason.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-12 gap-7 lg:gap-10 items-stretch"
          >

            {/* IMAGE */}
            <div className="lg:col-span-5 relative min-h-[280px] md:min-h-[390px] overflow-hidden">
              <img
                src={selectedSeason.image}
                alt={selectedSeason.imageAlt}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[#C8A248] text-[10px] uppercase tracking-[0.25em] font-bold mb-2">
                  {selectedSeason.category}
                </p>

                <h3 className="text-white font-serif text-3xl md:text-4xl">
                  {selectedSeason.title}
                </h3>

                <div className="flex items-center gap-2 text-white/80 text-xs mt-3">
                  <MapPin size={14} />
                  {selectedSeason.location}
                </div>
              </div>
            </div>

            {/* CONTENT */}
            <div className="lg:col-span-7 flex flex-col justify-center">

              <div className="mb-6">
                <p className="text-[#C8A248] text-[10px] uppercase tracking-[0.25em] font-bold mb-3">
                  {selectedSeason.months}
                </p>

                <h3 className="font-serif text-2xl md:text-3xl text-[#17231D] mb-4">
                  {selectedSeason.title}
                </h3>

                <p className="text-black/60 text-sm leading-relaxed max-w-2xl">
                  {selectedSeason.description}
                </p>
              </div>

              {/* ACTIVITIES */}
              <div className="border-t border-black/10">
                {selectedSeason.activities.map((activity, index) => (
                  <div
                    key={activity.name}
                    className="grid grid-cols-[30px_1fr] gap-3 py-3 border-b border-black/10"
                  >
                    <span className="text-[#C8A248] text-xs font-semibold pt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div>
                      <h4 className="text-[#0B3D2E] text-sm font-semibold">
                        {activity.name}
                      </h4>

                      <p className="text-black/50 text-xs leading-relaxed mt-1">
                        {activity.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  to="/tours"
                  className="inline-flex items-center gap-3 bg-[#0B3D2E] hover:bg-[#C8A248] hover:text-[#0B3D2E] text-white px-6 py-3.5 text-[10px] uppercase tracking-[0.18em] font-semibold transition-colors duration-300"
                >
                  Explore Our Experiences
                  <ArrowRight size={15} />
                </Link>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

        {/* FOOTNOTE */}
        <p className="text-black/40 text-[10px] leading-relaxed mt-8 max-w-4xl">
          Seasonal wildlife movements and event schedules may vary.
          Sporting and cultural event dates should be confirmed before
          travel arrangements are made.
        </p>

      </div>
    </section>
  );
};

export default SafariRallySection;
