
import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import { motion } from "framer-motion";

import {
  useSEO,
  ORGANIZATION_SCHEMA,
  buildBreadcrumbSchema,
} from "../utils/seo";

import {
  ArrowUpRight,
  ArrowRight,
  Plane,
  Compass,
  Globe2,
  BriefcaseBusiness,
  Hotel,
  ShieldCheck,
  Users,
  Leaf,
  HeartHandshake,
  Lightbulb,
  Award,
  GraduationCap,
  Target,
  Eye,
  Sparkles,
  TreePine,
  BookOpen,
  Heart,
} from "lucide-react";

// ================= ASSETS =================
import kenyaVideo from "../assets/kenya.MOV";

const GREEN = "#0B3D2E";
const GOLD = "#C8A248";

// ================= TRAVEL SERVICES =================
const services = [
  {
    no: "01",
    icon: BriefcaseBusiness,
    title: "Corporate Travel",
    desc: "Strategic travel management, executive itineraries, MICE arrangements and tailored business travel solutions.",
  },
  {
    no: "02",
    icon: Plane,
    title: "Air Ticketing",
    desc: "International and domestic flight reservations, travel coordination and dedicated booking assistance.",
  },
  {
    no: "03",
    icon: Compass,
    title: "African Safaris",
    desc: "Exceptional wildlife encounters, bespoke safari itineraries and immersive African destination experiences.",
  },
  {
    no: "04",
    icon: Globe2,
    title: "Destination Management",
    desc: "Inbound and outbound travel, destination experiences, leisure holidays and specialised tours.",
  },
  {
    no: "05",
    icon: Hotel,
    title: "Accommodation",
    desc: "Hotel reservations and carefully coordinated accommodation arrangements.",
  },
  {
    no: "06",
    icon: ShieldCheck,
    title: "Visa Assistance",
    desc: "Guidance on visa application processes, travel documentation and essential travel requirements.",
  },
  {
    no: "07",
    icon: Users,
    title: "Group & Family Travel",
    desc: "Thoughtfully planned holidays and group experiences for families, organisations and special-interest groups.",
  },
  {
    no: "08",
    icon: HeartHandshake,
    title: "Travel Assistance",
    desc: "Personalised travel support, transfers, travel insurance and assistance throughout your journey.",
  },
];

// ================= CORE VALUES =================
const values = [
  ["Professionalism", "Maintaining high professional standards in everything we do."],
  ["Customer-Centricity", "Placing our clients' needs and satisfaction at the centre of our work."],
  ["Teamwork", "Building meaningful collaborations for shared success."],
  ["Creativity", "Finding imaginative solutions and creating memorable experiences."],
  ["Quality", "Delivering exceptional service and enriching travel experiences."],
  ["Sustainability", "Promoting responsible tourism and environmental stewardship."],
  ["Continuous Learning", "Developing our expertise and embracing new knowledge."],
  ["Cultural Sensitivity", "Respecting cultural diversity and promoting understanding."],
  ["Innovation", "Using technology and fresh ideas to improve travel experiences."],
  ["Authenticity", "Encouraging meaningful connections with cultures and communities."],
];

const AboutPage = () => {
  // ================= SEO =================
  useSEO(
    "About VistaVoyage Travel Group | Travel Management & African Safaris",
    "Discover VistaVoyage Travel Group, established in 2020. Explore our travel management services, corporate travel solutions, African safaris, mission, vision and commitment to responsible tourism.",
    "/about",
    undefined,
    [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ]
  );

  return (
    <div className="bg-white text-black overflow-hidden">
      <Navbar />

      {/* =================================================
          01. EDITORIAL HERO
      ================================================= */}

      <section className="relative bg-white pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <div className="grid lg:grid-cols-12 gap-10 items-end mb-14">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex items-center gap-4 mb-8">
                  <span className="w-12 h-px bg-[#C8A248]" />

                  <p className="text-[#0B3D2E] uppercase tracking-[0.35em] text-[10px] font-bold">
                    The Story Behind The Journey
                  </p>
                </div>

                <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[1.02] tracking-tight">
                  A World of
                  <br />
                  <span className="italic text-[#0B3D2E]">
                    Possibilities.
                  </span>
                </h1>
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <Reveal delay={0.2}>
                <p className="text-black/60 leading-relaxed text-sm md:text-base mb-7">
                  We believe travel is more than moving between
                  destinations. It is about discovering possibilities,
                  building connections and creating experiences
                  that stay with you.
                </p>

                <div className="flex items-center gap-3">
                  <span className="text-[#0B3D2E] text-[10px] font-bold uppercase tracking-[0.2em]">
                    Established 2020
                  </span>

                  <span className="w-8 h-px bg-[#C8A248]" />

                  <span className="text-black/40 text-[10px] uppercase tracking-[0.2em]">
                    Kenya, Africa
                  </span>
                </div>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.15}>
            <div className="relative h-[380px] md:h-[580px] overflow-hidden">

              {/* Kenya video replaces the original image */}
              <video
                src={kenyaVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover"
                aria-label="Kenya destination video"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-7 md:bottom-12 md:left-12 max-w-xl">
                <p className="text-[#C8A248] uppercase tracking-[0.35em] text-[9px] md:text-[10px] font-bold mb-4">
                  Our Identity
                </p>

                <p className="text-white font-serif text-3xl md:text-5xl leading-tight">
                  Navigating Dreams,
                  <br />
                  <span className="italic text-[#C8A248]">
                    Endless Vistas.
                  </span>
                </p>
              </div>

              <div className="absolute top-7 right-7 md:top-12 md:right-12 border border-white/40 px-5 py-3">
                <p className="text-white uppercase tracking-[0.3em] text-[9px]">
                  VistaVoyage Travel Group
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================
          02. COMPANY STORY
      ================================================= */}

      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <Reveal>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1472396961693-142e6e269027?q=80&w=1200"
                  alt="Wildlife in an African landscape"
                  className="w-full h-[420px] md:h-[600px] object-cover"
                />

                <div className="absolute -bottom-8 right-0 md:-right-8 bg-[#0B3D2E] text-white p-7 md:p-9 max-w-[220px]">
                  <p className="font-serif text-5xl text-[#C8A248]">
                    2020
                  </p>

                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/70 mt-3">
                    The Beginning of Our Journey
                  </p>
                </div>

                <div className="absolute -top-5 -left-5 w-24 h-24 border-t border-l border-[#C8A248]" />
              </div>
            </Reveal>

            <div className="pt-6 lg:pt-0">
              <Reveal delay={0.15}>
                <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.35em] font-bold mb-7">
                  Who We Are
                </p>

                <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-9">
                  More Than
                  <br />
                  <span className="italic text-[#0B3D2E]">
                    A Travel Company.
                  </span>
                </h2>

                <div className="space-y-6 text-black/65 text-sm md:text-base leading-relaxed">
                  <p>
                    Established in 2020, VistaVoyage Travel Group
                    is a premier Kenya-based travel management
                    company committed to creating exceptional
                    travel experiences through professional
                    expertise, personalised service and
                    meticulous planning.
                  </p>

                  <p>
                    With a well-defined organisational structure
                    and a passionate team of Travel and Destination
                    Management Consultants, we provide comprehensive
                    solutions for individuals, families, groups,
                    corporate entities and business partners.
                  </p>

                  <p>
                    Our expertise spans corporate travel management,
                    international air ticketing, African safaris,
                    destination management, hotel reservations,
                    visa assistance and tailored holiday experiences.
                  </p>

                  <p>
                    As an IATA Accredited Agent, we are committed
                    to professional travel standards and delivering
                    seamless arrangements across inbound and
                    outbound travel.
                  </p>
                </div>

                <div className="mt-10 flex items-center gap-4">
                  <span className="w-12 h-px bg-[#C8A248]" />

                  <p className="text-[#0B3D2E] font-serif italic text-xl">
                    Travel with purpose.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          03. MISSION & VISION
      ================================================= */}

      <section className="bg-[#0B3D2E] text-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <Reveal>
            <div className="mb-16">
              <p className="text-[#C8A248] text-[10px] uppercase tracking-[0.35em] font-bold mb-6">
                Our Foundation
              </p>

              <h2 className="font-serif text-4xl md:text-6xl max-w-3xl">
                Guided by Purpose.
                <br />
                <span className="italic text-[#C8A248]">
                  Driven by Possibility.
                </span>
              </h2>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 border-t border-white/20">
            <Reveal>
              <div className="py-12 md:pr-16 md:border-r border-white/20">
                <Target size={35} className="text-[#C8A248] mb-9" />

                <p className="uppercase text-[10px] tracking-[0.3em] text-[#C8A248] mb-5">
                  01 / Our Mission
                </p>

                <h3 className="font-serif text-3xl md:text-4xl mb-7">
                  Why We Exist
                </h3>

                <p className="text-white/70 text-base leading-relaxed">
                  To curate transformative travel experiences
                  to explore the world while meeting clients'
                  needs, through meticulously planned journeys,
                  exceptional service, and a commitment to
                  sustainability, with the aim of creating
                  lasting memories for every traveller.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="py-12 md:pl-16">
                <Eye size={35} className="text-[#C8A248] mb-9" />

                <p className="uppercase text-[10px] tracking-[0.3em] text-[#C8A248] mb-5">
                  02 / Our Vision
                </p>

                <h3 className="font-serif text-3xl md:text-4xl mb-7">
                  Where We Aspire To Be
                </h3>

                <p className="text-white/70 text-base leading-relaxed">
                  To be the most preferred Travel Group in
                  Africa through professional sustainable
                  practices.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================
          04. OUR EXPERTISE
      ================================================= */}

      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <Reveal>
            <div className="grid md:grid-cols-2 gap-10 items-end mb-16">
              <div>
                <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.35em] font-bold mb-6">
                  Our Travel Solutions
                </p>

                <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                  Expertise Across
                  <br />
                  <span className="italic text-[#0B3D2E]">
                    Every Journey.
                  </span>
                </h2>
              </div>

              <p className="text-black/60 text-sm md:text-base leading-relaxed max-w-lg">
                From the boardroom to the African wilderness,
                we bring together the services, expertise and
                partnerships required to make travel seamless.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-black/15">
            {services.map((service, i) => {
              const Icon = service.icon;

              return (
                <Reveal key={service.no} delay={i * 0.04}>
                  <motion.div
                    whileHover={{ backgroundColor: "#F8F8F5" }}
                    className="group grid grid-cols-12 gap-3 md:gap-8 items-center py-8 md:py-10 border-b border-black/10 transition-colors duration-300"
                  >
                    <div className="col-span-2 md:col-span-1">
                      <span className="text-[#C8A248] text-sm font-semibold">
                        {service.no}
                      </span>
                    </div>

                    <div className="col-span-2 md:col-span-1">
                      <Icon className="w-6 h-6 text-[#0B3D2E]" />
                    </div>

                    <div className="col-span-8 md:col-span-4">
                      <h3 className="font-serif text-lg md:text-2xl group-hover:text-[#0B3D2E] transition-colors">
                        {service.title}
                      </h3>
                    </div>

                    <div className="hidden md:block md:col-span-5">
                      <p className="text-black/55 text-sm leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    <div className="hidden md:flex md:col-span-1 justify-end">
                      <ArrowUpRight className="w-5 h-5 text-[#C8A248] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>

                    <div className="col-span-10 col-start-3 md:hidden">
                      <p className="text-black/55 text-xs leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================
          05. DESTINATION STORYTELLING
      ================================================= */}

      <section className="relative bg-[#F7F6F2] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <Reveal>
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.35em] font-bold mb-7">
                  Our World
                </p>

                <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                  Discover More.
                  <br />
                  <span className="italic text-[#0B3D2E]">
                    Experience Deeper.
                  </span>
                </h2>

                <p className="text-black/60 leading-relaxed text-sm md:text-base mt-7">
                  Africa offers an extraordinary world of
                  landscapes, wildlife, cultures and experiences.
                  Through our destination expertise, we help
                  travellers discover its beauty and connect
                  with the places they visit.
                </p>

                <Link
                  to="/tours"
                  className="inline-flex items-center gap-4 mt-9 text-[#0B3D2E] uppercase tracking-[0.2em] text-[10px] font-bold group"
                >
                  Explore Our Experiences
                  <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000"
                    alt="African safari"
                    className="w-full h-[250px] md:h-[340px] object-cover"
                  />

                  <p className="text-[#0B3D2E] text-[9px] uppercase tracking-[0.3em]">
                    Wildlife & Wilderness
                  </p>
                </div>

                <div className="space-y-4 pt-12">
                  <img
                    src="https://images.unsplash.com/photo-1530789253388-582c481c54b0?q=80&w=1000"
                    alt="Beautiful travel destination"
                    className="w-full h-[250px] md:h-[340px] object-cover"
                  />

                  <p className="text-[#0B3D2E] text-[9px] uppercase tracking-[0.3em]">
                    Global Experiences
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* =================================================
          06. CORE VALUES
      ================================================= */}

      <section className="py-24 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <Reveal>
            <div className="max-w-3xl mb-16">
              <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.35em] font-bold mb-6">
                What Defines Us
              </p>

              <h2 className="font-serif text-4xl md:text-6xl leading-tight">
                Our Values.
                <br />
                <span className="italic text-[#0B3D2E]">
                  Our Commitment.
                </span>
              </h2>

              <p className="text-black/55 mt-6 leading-relaxed text-sm">
                Ten guiding principles that shape our culture,
                influence our decisions and define the way
                we serve our clients.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8">
            {values.map(([title, desc], i) => (
              <Reveal key={title} delay={i * 0.04}>
                <div className="py-8 border-t border-[#C8A248]">
                  <span className="text-[#C8A248] text-xs font-bold">
                    {(i + 1).toString().padStart(2, "0")}
                  </span>

                  <h3 className="font-serif text-xl mt-6 mb-4">
                    {title}
                  </h3>

                  <p className="text-black/55 text-sm leading-relaxed">
                    {desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================
          07. CONNECT 2 IMPACT
      ================================================= */}

      <section className="bg-[#0B3D2E] text-white">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-[400px] lg:min-h-[650px]">
            <img
              src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1400"
              alt="Natural forest landscape"
              className="absolute inset-0 w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-[#0B3D2E]/30" />

            <div className="absolute bottom-10 left-8 md:left-14">
              <p className="text-[#C8A248] uppercase tracking-[0.3em] text-[10px] font-bold">
                Travel Responsibly
              </p>

              <h3 className="font-serif text-4xl md:text-5xl mt-4">
                A Better World
                <br />
                Through Travel.
              </h3>
            </div>
          </div>

          <div className="py-20 px-7 md:px-14 lg:px-20 flex flex-col justify-center">
            <Reveal>
              <p className="text-[#C8A248] text-[10px] uppercase tracking-[0.35em] font-bold mb-7">
                Our Social Responsibility
              </p>

              <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-7">
                Connect 2
                <br />
                <span className="italic text-[#C8A248]">
                  Impact.
                </span>
              </h2>

              <p className="text-white/70 text-sm leading-relaxed mb-10">
                We believe that meaningful travel should
                contribute to a better world. Through Connect 2
                Impact, VistaVoyage champions environmental
                sustainability, community development and
                youth empowerment.
              </p>

              <div className="space-y-7">
                {[
                  {
                    icon: TreePine,
                    title: "EcoScenic Vistas",
                    desc: "Environmental conservation, tree planting and responsible tourism.",
                  },
                  {
                    icon: HeartHandshake,
                    title: "Konnect Community",
                    desc: "Community development, social inclusion and local empowerment.",
                  },
                  {
                    icon: GraduationCap,
                    title: "Youth Empowerment",
                    desc: "Education, mentorship and opportunities for future generations.",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex gap-5">
                      <Icon className="w-7 h-7 text-[#C8A248] flex-shrink-0" />

                      <div>
                        <h3 className="font-serif text-xl mb-2">
                          {item.title}
                        </h3>

                        <p className="text-white/60 text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                to="/csr"
                className="inline-flex items-center gap-4 mt-12 text-[#C8A248] uppercase tracking-[0.2em] text-[10px] font-bold group"
              >
                Discover Our Impact
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =================================================
          08. PARTNERSHIPS
      ================================================= */}

      <section className="py-24 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-14">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[#0B3D2E] text-[10px] uppercase tracking-[0.35em] font-bold mb-6">
                Built on Collaboration
              </p>

              <h2 className="font-serif text-4xl md:text-6xl">
                Stronger
                <span className="italic text-[#0B3D2E]">
                  {" "}Together.
                </span>
              </h2>

              <p className="text-black/60 text-sm md:text-base leading-relaxed mt-7">
                We recognise that exceptional travel experiences
                are built through strong industry relationships.
                We collaborate with airlines, hospitality providers,
                tourism organisations, technology providers and
                destination partners to deliver comprehensive
                travel solutions.
              </p>
            </div>
          </Reveal>

          <div className="mt-14 border-t border-black/10 grid grid-cols-2 md:grid-cols-4">
            {[
              "Airline Partners",
              "Hospitality Providers",
              "Tourism Organisations",
              "Travel Technology",
            ].map((item, i) => (
              <Reveal key={item} delay={i * 0.1}>
                <div className="py-9 px-5 border-b md:border-b-0 md:border-r border-black/10 last:border-r-0">
                  <span className="text-[#C8A248] text-xs font-bold">
                    0{i + 1}
                  </span>

                  <h3 className="font-serif text-lg md:text-xl mt-5">
                    {item}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================
          09. FINAL CALL TO ACTION
      ================================================= */}

      <section className="relative bg-[#0B3D2E] py-28 md:py-40 px-6 overflow-hidden">
        <div className="absolute top-[-200px] right-[-100px] w-[500px] h-[500px] bg-[#C8A248]/10 blur-[150px] rounded-full" />

        <div className="max-w-5xl mx-auto relative z-10 text-center">
          <Reveal>
            <p className="text-[#C8A248] uppercase tracking-[0.4em] text-[10px] font-bold mb-8">
              Your Journey Starts Here
            </p>

            <h2 className="font-serif text-5xl md:text-7xl text-white leading-tight">
              The World Is
              <br />
              <span className="italic text-[#C8A248]">
                Waiting.
              </span>
            </h2>

            <p className="text-white/65 text-sm md:text-base leading-relaxed max-w-2xl mx-auto mt-8">
              Whether it is a business journey, an African safari
              or an international escape, let us help you discover
              a world of possibilities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
              <Link
                to="/appointments"
                className="inline-flex items-center justify-center gap-4 bg-[#C8A248] text-black px-9 py-5 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-white transition-all duration-500"
              >
                Plan Your Journey
                <ArrowRight size={16} />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-4 border border-white/40 text-white px-9 py-5 uppercase tracking-[0.2em] text-[10px] font-bold hover:border-[#C8A248] hover:text-[#C8A248] transition-all duration-500"
              >
                Get In Touch
                <ArrowUpRight size={16} />
              </Link>
            </div>

            <p className="text-white/35 text-[9px] uppercase tracking-[0.35em] mt-16">
              VistaVoyage Travel Group
            </p>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
