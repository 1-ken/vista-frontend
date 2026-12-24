
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import handImage from '../assets/hand.jpg';

import {
  useSEO,
  ORGANIZATION_SCHEMA,
  buildBreadcrumbSchema,
} from '../utils/seo';

// --------------------------------------------------
// PROGRAMME DATA
// --------------------------------------------------

const CATEGORIES = [
  {
    id: 'academic-competitions',
    title: 'Academic Competitions',
    description:
      'Experiences that encourage intellectual curiosity, collaboration, research and confident communication.',
    programmes: [
      'Debate Championships',
      'Model United Nations',
      'Science Fairs',
      'STEM Camps',
      'Mathematics Olympiads',
      'Robotics Competitions',
    ],
  },
  {
    id: 'geography-environment',
    title: 'Geography & Environmental Studies',
    description:
      'Field-based learning across distinctive landscapes, ecosystems and geographical features.',
    programmes: [
      'Maasai Mara Ecosystem Studies',
      'Serengeti Migration Studies',
      'Ngorongoro Crater',
      'Table Mountain',
      'Victoria Falls',
      'Mount Kilimanjaro',
    ],
  },
  {
    id: 'wildlife-conservation',
    title: 'Wildlife & Conservation',
    description:
      'Explore biodiversity, wildlife management and conservation through visits to protected areas and conservation initiatives.',
    programmes: [
      'Rhino Conservation',
      'Elephant Conservation',
      'Marine Biology',
      'National Park Studies',
      'Bird Watching',
      'Conservation Workshops',
    ],
  },
  {
    id: 'leadership-culture',
    title: 'Leadership & Cultural Exchange',
    description:
      'Opportunities to develop leadership, cultural awareness and a deeper understanding of communities.',
    programmes: [
      'Leadership Camps',
      'Cultural Exchange',
      'Community Engagement',
      'Historical Sites',
      'Museum Visits',
      'Heritage Experiences',
    ],
  },
  {
    id: 'university-visits',
    title: 'University & Career Exposure',
    description:
      'Introduce students to higher education environments, academic disciplines and future career possibilities.',
    programmes: [
      'University of Nairobi',
      'University of Cape Town',
      'Makerere University',
      'Stellenbosch University',
      'University of Pretoria',
      'Campus Experiences',
    ],
  },
  {
    id: 'debate-public-speaking',
    title: 'Debate & Public Speaking',
    description:
      'Academic forums and structured experiences that develop communication, confidence and critical thinking.',
    programmes: [
      'East Africa Debate Championship',
      'Inter-School Debates',
      'Public Speaking Workshops',
      'MUN Conferences',
    ],
  },
];

const FEATURED = [
  {
    id: 'south-africa-edu',
    title: 'South Africa Educational Experience',
    country: 'South Africa',
    duration: '7 Days',
    ageGroup: '13–18',
    priceFrom: 'KES 185,000',
    category: 'Geography & Environment',
    subjects: [
      'Geography',
      'History',
      'Environmental Science',
      'Tourism Studies',
    ],
    highlights: [
      'Table Mountain',
      'Robben Island',
      'Two Oceans Aquarium',
      'Cape Point',
      'Kirstenbosch',
      'University of Cape Town',
    ],
    outcomes: [
      'Plate tectonics',
      'Biodiversity',
      'Marine ecosystems',
      'South African history',
      'Sustainable tourism',
    ],
    image:
      'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=1000&q=85',
    featured: true,
  },
  {
    id: 'kenya-conservation',
    title: 'Kenya Wildlife Conservation Programme',
    country: 'Kenya',
    duration: '5 Days',
    ageGroup: '14–18',
    priceFrom: 'KES 95,000',
    category: 'Wildlife Conservation',
    subjects: [
      'Biology',
      'Environmental Science',
      'Geography',
    ],
    highlights: [
      'Maasai Mara',
      'Rhino Sanctuary',
      'Elephant Orphanage',
      'Nairobi National Park',
    ],
    outcomes: [
      'Ecosystem dynamics',
      'Conservation ethics',
      'Wildlife research methods',
    ],
    image:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1000&q=85',
    featured: true,
  },
  {
    id: 'east-africa-debate',
    title: 'East Africa Debate Championship',
    country: 'Kenya',
    duration: '4 Days',
    ageGroup: '13–19',
    priceFrom: 'KES 65,000',
    category: 'Academic Competitions',
    subjects: [
      'English',
      'Social Studies',
      'Critical Thinking',
    ],
    highlights: [
      'Debate coaching',
      'Championship rounds',
      'Nairobi city experience',
      'Networking dinner',
    ],
    outcomes: [
      'Public speaking',
      'Critical analysis',
      'Research skills',
      'Confidence',
    ],
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1000&q=85',
    featured: true,
  },
  {
    id: 'tanzania-serengeti',
    title: 'Tanzania Serengeti Migration Study',
    country: 'Tanzania',
    duration: '6 Days',
    ageGroup: '15–18',
    priceFrom: 'KES 145,000',
    category: 'Geography & Environment',
    subjects: [
      'Geography',
      'Biology',
      'Environmental Science',
    ],
    highlights: [
      'Serengeti National Park',
      'Ngorongoro Crater',
      'Olduvai Gorge',
      'Maasai Village',
    ],
    outcomes: [
      'Migration patterns',
      'Geological history',
      'Human evolution',
      'Ecosystem balance',
    ],
    image:
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1000&q=85',
    featured: false,
  },
];

// --------------------------------------------------
// REUSABLE COMPONENTS
// --------------------------------------------------

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
}) => (
  <div
    className={`max-w-3xl ${
      align === 'center' ? 'mx-auto text-center' : ''
    }`}
  >
    <p className="text-[#a98232] text-[11px] font-semibold uppercase tracking-[0.24em] mb-4">
      {eyebrow}
    </p>

    <h2 className="font-serif text-3xl md:text-4xl lg:text-[46px] leading-[1.12] tracking-tight text-[#0b3d2e]">
      {title}
    </h2>

    {description && (
      <p className="mt-5 text-[15px] md:text-base leading-8 text-[#555e58]">
        {description}
      </p>
    )}
  </div>
);

const CategoryCard = ({ item, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.45, delay: index * 0.06 }}
    className="group border-t border-[#d9ded9] pt-6 pb-8 hover:border-[#c8a248] transition-colors duration-300"
  >
    <p className="text-[11px] uppercase tracking-[0.2em] text-[#a98232] mb-5">
      {String(index + 1).padStart(2, '0')}
    </p>

    <h3 className="font-serif text-[23px] text-[#0b3d2e] mb-3 leading-snug">
      {item.title}
    </h3>

    <p className="text-sm text-[#626a64] leading-7 mb-6">
      {item.description}
    </p>

    <div className="space-y-2.5">
      {item.programmes.map((programme) => (
        <p
          key={programme}
          className="text-[13px] text-[#343d37] border-b border-[#edf0ed] pb-2"
        >
          {programme}
        </p>
      ))}
    </div>
  </motion.article>
);

const ProgrammeCard = ({ programme, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.45, delay: index * 0.08 }}
    className="group bg-white border border-[#e7eae7] hover:border-[#c8a248] transition-all duration-300"
  >
    <div className="relative h-[250px] overflow-hidden bg-[#e8ece8]">
      <img
        src={programme.image}
        alt={programme.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

      <div className="absolute bottom-5 left-5 right-5">
        <p className="text-white/80 text-[11px] uppercase tracking-[0.18em]">
          {programme.country}
        </p>
      </div>

      <div className="absolute top-5 left-5">
        <span className="bg-white text-[#0b3d2e] px-3 py-2 text-[10px] uppercase tracking-[0.12em] font-semibold">
          {programme.category}
        </span>
      </div>
    </div>

    <div className="p-6 md:p-7">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.12em] text-[#777f79] mb-4">
        <span>{programme.duration}</span>
        <span>Ages {programme.ageGroup}</span>
      </div>

      <h3 className="font-serif text-[23px] text-[#0b3d2e] leading-snug mb-4">
        {programme.title}
      </h3>

      <p className="text-[13px] text-[#626a64] leading-6 mb-5">
        Subject areas: {programme.subjects.join(', ')}
      </p>

      <div className="border-t border-[#e9ece9] pt-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.14em] text-[#8a918c] mb-1">
            Indicative price
          </p>

          <p className="text-[#0b3d2e] font-semibold text-base">
            {programme.priceFrom}
            <span className="text-[11px] font-normal text-[#777f79]">
              {' '}/ student
            </span>
          </p>
        </div>

        <Link
          to={`/educational-travel/package/${programme.id}`}
          className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#0b3d2e] border-b border-[#c8a248] pb-1 hover:text-[#a98232] transition-colors"
        >
          Explore programme
        </Link>
      </div>
    </div>
  </motion.article>
);

const AudienceCard = ({ title, description }) => (
  <div className="border-t border-white/25 pt-5">
    <h3 className="font-serif text-xl text-white mb-3">
      {title}
    </h3>

    <p className="text-sm leading-7 text-white/70">
      {description}
    </p>
  </div>
);

// --------------------------------------------------
// MAIN PAGE
// --------------------------------------------------

const EduTravelPage = () => {
  useSEO(
    'Educational Travel Programs Africa | VistaVoyage EduTravel',
    'Explore educational travel, school trips, field studies, academic competitions and learning journeys across Africa with VistaVoyage Travel Group.',
    '/educational-travel',
    undefined,
    [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Educational Travel', path: '/educational-travel' },
      ]),
    ]
  );

  return (
    <div className="min-h-screen bg-white text-[#202923]">
      <Navbar />

      {/* HERO */}
      <section className="pt-24 md:pt-28 pb-14 md:pb-20">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[0.92fr_1.08fr] gap-10 lg:gap-14 items-center">
            <div className="py-5 md:py-10">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-[#a98232] text-[11px] font-semibold uppercase tracking-[0.25em] mb-7"
              >
                VistaVoyage EduTravel
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="font-serif text-[44px] sm:text-5xl md:text-6xl xl:text-[70px] leading-[1.06] tracking-tight text-[#0b3d2e]"
              >
                Education that
                <br />
                extends beyond
                <br />
                <span className="italic text-[#a98232]">
                  the classroom.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18 }}
                className="max-w-[510px] mt-7 text-[15px] md:text-base leading-8 text-[#626a64]"
              >
                Purposeful educational journeys designed to connect learning
                with the world. From field studies and conservation experiences
                to academic exchanges and university visits, we coordinate
                meaningful travel experiences for student groups across Africa.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28 }}
                className="flex flex-wrap gap-5 mt-9"
              >
                <Link
                  to="/educational-travel/programs"
                  className="inline-flex items-center justify-center px-7 py-4 bg-[#0b3d2e] text-white text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-[#174f3e] transition-colors"
                >
                  Explore programmes
                </Link>

                <Link
                  to="/educational-travel/quote"
                  className="inline-flex items-center justify-center px-7 py-4 border border-[#0b3d2e] text-[#0b3d2e] text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-[#f5f7f4] transition-colors"
                >
                  Plan a school trip
                </Link>
              </motion.div>

              <div className="mt-12 pt-6 border-t border-[#e5e9e5] max-w-[500px]">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#858d87]">
                  Educational travel across
                </p>

                <p className="mt-2 text-sm font-medium text-[#0b3d2e]">
                  Kenya · East Africa · Southern Africa · Beyond
                </p>
              </div>
            </div>

            {/* HERO IMAGE */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.75, delay: 0.15 }}
              className="relative"
            >
              <div className="relative h-[390px] sm:h-[480px] lg:h-[590px] overflow-hidden bg-[#e7ebe7]">
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1400&q=90"
                  alt="Students participating in a shared learning experience"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0b3d2e]/35 via-transparent to-transparent" />

                <div className="absolute bottom-7 left-7 right-7">
                  <p className="text-white text-[11px] uppercase tracking-[0.2em]">
                    Learning through experience
                  </p>
                </div>
              </div>

              <div className="hidden md:block absolute -bottom-5 -left-5 w-28 h-28 border-l border-b border-[#c8a248]" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-20 md:py-28 bg-[#f6f7f4]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-24">
            <SectionHeading
              eyebrow="The EduTravel approach"
              title="Learning takes on a different meaning when experienced firsthand."
            />

            <div className="lg:pt-2">
              <p className="text-[16px] leading-8 text-[#4e5952]">
                Educational travel creates opportunities for students to
                experience subjects, places and cultures beyond their usual
                learning environment. It brings classroom discussions into
                real settings, encouraging observation, interaction and
                discovery.
              </p>

              <p className="mt-5 text-[15px] leading-8 text-[#69716b]">
                VistaVoyage EduTravel works with schools, educators and
                institutions to coordinate educational journeys. We bring
                together destination planning, accommodation, transport,
                activities and group travel arrangements around the purpose
                of each programme.
              </p>

              <Link
                to="/educational-travel/quote"
                className="inline-block mt-8 text-[11px] uppercase tracking-[0.15em] font-semibold text-[#0b3d2e] border-b border-[#c8a248] pb-2 hover:text-[#a98232] transition-colors"
              >
                Discuss an educational journey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="bg-[#0b3d2e] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24">
            <div>
              <p className="text-[#c8a248] text-[11px] font-semibold uppercase tracking-[0.23em] mb-5">
                Who we work with
              </p>

              <h2 className="font-serif text-3xl md:text-4xl lg:text-[46px] text-white leading-tight">
                Designed around the people and institutions we serve.
              </h2>

              <p className="mt-6 text-sm leading-7 text-white/65 max-w-md">
                Every group has different objectives, age ranges, expectations
                and travel requirements. Our planning begins with understanding
                those needs.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
              <AudienceCard
                title="Schools & Educational Institutions"
                description="Educational tours, academic excursions, exchange visits and customised group travel."
              />

              <AudienceCard
                title="Teachers & Educators"
                description="Travel coordination that supports teaching objectives, subject interests and group requirements."
              />

              <AudienceCard
                title="Parents & Guardians"
                description="Clear programme information, travel arrangements and preparation details for participating students."
              />

              <AudienceCard
                title="Corporate & Organisations"
                description="Educational visits, youth initiatives, institutional exchanges and organised group experiences."
              />
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATIONAL EXPERIENCES */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-7 mb-14">
            <SectionHeading
              eyebrow="Areas of experience"
              title="A range of experiences. One clear purpose: learning."
              description="Explore the different educational themes around which school trips, academic visits and student journeys can be developed."
            />

            <Link
              to="/educational-travel/programs"
              className="shrink-0 text-[11px] uppercase tracking-[0.15em] font-semibold text-[#0b3d2e] border-b border-[#c8a248] pb-2 w-fit"
            >
              View all programmes
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-9 gap-y-5">
            {CATEGORIES.map((item, index) => (
              <CategoryCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROGRAMMES */}
      <section className="py-20 md:py-28 bg-[#f6f7f4]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-7 mb-12">
            <SectionHeading
              eyebrow="Selected journeys"
              title="Explore educational programmes across Africa."
              description="A selection of experiences that bring together destinations, subject interests and opportunities for discovery."
            />

            <Link
              to="/educational-travel/programs"
              className="shrink-0 text-[11px] uppercase tracking-[0.15em] font-semibold text-[#0b3d2e] border-b border-[#c8a248] pb-2 w-fit"
            >
              Browse all programmes
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURED.filter((item) => item.featured).map(
              (programme, index) => (
                <ProgrammeCard
                  key={programme.id}
                  programme={programme}
                  index={index}
                />
              )
            )}
          </div>
        </div>
      </section>

      {/* HOW WE PLAN */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-24">
            <div>
              <SectionHeading
                eyebrow="Planning & coordination"
                title="Every journey begins with a clear understanding of its purpose."
                description="We coordinate the travel arrangements around the group's objectives, destination and practical requirements."
              />

              <Link
                to="/educational-travel/quote"
                className="inline-flex mt-8 px-7 py-4 bg-[#0b3d2e] text-white text-[11px] uppercase tracking-[0.14em] font-semibold hover:bg-[#174f3e] transition-colors"
              >
                Start planning
              </Link>
            </div>

            <div className="border-t border-[#dce1dc]">
              {[
                {
                  title: 'Understanding the brief',
                  description:
                    'We discuss the institution, intended learning experience, student profile, group size, travel dates and budget.',
                },
                {
                  title: 'Programme development',
                  description:
                    'We identify suitable destinations, visits and activities, then develop an itinerary around the group’s interests and objectives.',
                },
                {
                  title: 'Travel arrangements',
                  description:
                    'We coordinate transport, accommodation, meals where required, activity arrangements and other agreed travel services.',
                },
                {
                  title: 'Group preparation',
                  description:
                    'We provide relevant travel information and coordinate the practical arrangements required before departure.',
                },
                {
                  title: 'On-trip coordination',
                  description:
                    'The agreed travel arrangements and local service providers are coordinated in line with the confirmed programme.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 sm:grid-cols-[0.65fr_1.35fr] gap-3 sm:gap-8 py-7 border-b border-[#dce1dc]"
                >
                  <h3 className="font-serif text-xl text-[#0b3d2e]">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#68716a]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PREPARATION & STUDENT WELFARE */}
      <section className="bg-[#f6f7f4] py-20 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* HAND.JPEG ASSET */}
            <div className="relative h-[380px] md:h-[490px] overflow-hidden bg-[#e5eae5]">
              <img
                src={handImage}
                alt="Student welfare and educational travel preparation"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <SectionHeading
                eyebrow="Preparation & student welfare"
                title="Responsible planning is central to every school journey."
                description="Student travel requires careful preparation and clear communication between the travel organiser, institution, educators and parents."
              />

              <div className="mt-8 space-y-5">
                {[
                  {
                    title: 'Travel documentation',
                    description:
                      'Guidance on the travel documents and entry requirements relevant to the destination.',
                  },
                  {
                    title: 'Supervision arrangements',
                    description:
                      'Group supervision responsibilities and arrangements should be agreed with the participating institution before departure.',
                  },
                  {
                    title: 'Insurance and emergency planning',
                    description:
                      'Relevant insurance cover, emergency contacts and response arrangements should be confirmed as part of programme preparation.',
                  },
                  {
                    title: 'Clear parent communication',
                    description:
                      'Important itinerary details, travel information and agreed responsibilities should be communicated before the journey.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="border-b border-[#dce1dc] pb-5"
                  >
                    <h3 className="text-sm font-semibold text-[#0b3d2e] mb-2">
                      {item.title}
                    </h3>

                    <p className="text-sm text-[#68716a] leading-7">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* LEARNING OUTCOMES */}
      <section className="py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              eyebrow="The value of the journey"
              title="Experiences that stay with students long after the journey ends."
              description="When thoughtfully planned, educational travel can create opportunities for students to connect knowledge with real places, people and experiences."
              align="center"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {[
              {
                title: 'Applied Learning',
                description:
                  'Connect academic concepts with places, environments and practical experiences.',
              },
              {
                title: 'Cultural Awareness',
                description:
                  'Experience different communities, histories, traditions and perspectives.',
              },
              {
                title: 'Personal Development',
                description:
                  'Build confidence, independence, communication and collaboration through shared experiences.',
              },
              {
                title: 'Global Perspective',
                description:
                  'Develop a broader understanding of Africa and the wider world.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border-t-2 border-[#c8a248] pt-6"
              >
                <h3 className="font-serif text-[22px] text-[#0b3d2e] mb-3">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-[#68716a]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0b3d2e] py-20 md:py-24">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 text-center">
          <p className="text-[#c8a248] text-[11px] uppercase tracking-[0.24em] font-semibold mb-6">
            Begin the conversation
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-tight max-w-3xl mx-auto">
            Let us plan an educational journey with purpose.
          </h2>

          <p className="max-w-2xl mx-auto mt-6 text-sm md:text-base leading-8 text-white/70">
            Whether you are planning a school excursion, an academic
            competition, a university visit or an international learning
            experience, our team is ready to discuss your requirements.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <Link
              to="/educational-travel/quote"
              className="px-8 py-4 bg-[#c8a248] text-[#0b3d2e] text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
            >
              Request a proposal
            </Link>

            <Link
              to="/contact"
              className="px-8 py-4 border border-white/40 text-white text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-white/10 transition-colors"
            >
              Contact our team
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default EduTravelPage;
