
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {
  useSEO,
  ORGANIZATION_SCHEMA,
  buildBreadcrumbSchema
} from '../utils/seo';

const CULTURE = [
  {
    number: '01',
    title: 'A world beyond the ordinary',
    description:
      'Be part of an industry that connects people, cultures and destinations. Our work is centred on creating meaningful travel experiences across Africa and beyond.'
  },
  {
    number: '02',
    title: 'A culture of collaboration',
    description:
      'Great journeys are built through teamwork. We value shared ideas, open communication and the contribution each individual brings to the wider team.'
  },
  {
    number: '03',
    title: 'Room to develop',
    description:
      'The travel industry is constantly evolving. We encourage curiosity, continuous learning and the development of skills that strengthen both individual and collective performance.'
  },
  {
    number: '04',
    title: 'Purposeful experiences',
    description:
      'Every itinerary, destination and client interaction is an opportunity to create something memorable and contribute to a more connected world.'
  }
];

const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1800&q=90',
  culture: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1400&q=85',
  team: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=85'
};

const formatDeadline = (deadline) => {
  if (!deadline) return null;

  const date = new Date(deadline);

  if (Number.isNaN(date.getTime())) return null;

  return date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

const isJobActive = (job, now) => {
  if (!job.deadline) return true;

  const deadline = new Date(job.deadline);

  if (Number.isNaN(deadline.getTime())) return true;

  return deadline >= now;
};

const SectionLabel = ({ children }) => (
  <p className="text-[#a98742] text-[10px] md:text-xs font-semibold uppercase tracking-[0.28em] mb-4">
    {children}
  </p>
);

const SectionTitle = ({ children, light = false }) => (
  <h2
    className={`font-serif text-3xl md:text-4xl lg:text-[48px] leading-[1.15] tracking-[-0.035em] ${
      light ? 'text-white' : 'text-[#171b18]'
    }`}
  >
    {children}
  </h2>
);

const CultureItem = ({ item }) => (
  <div className="border-t border-[#0b3d2e]/15 pt-6 pb-7">
    <div className="flex items-start gap-5">
      <span className="text-[#a98742] text-[11px] tracking-widest pt-1">
        {item.number}
      </span>

      <div>
        <h3 className="text-[#171b18] text-lg font-medium mb-3">
          {item.title}
        </h3>

        <p className="text-[#666b66] text-sm leading-7 max-w-xl">
          {item.description}
        </p>
      </div>
    </div>
  </div>
);

const JobRow = ({ job }) => {
  const deadline = formatDeadline(job.deadline);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      className="group border-t border-[#e7e8e4] py-7 md:py-9"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr_auto] gap-5 lg:gap-10 items-center">

        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#a98742] mb-3">
            {job.department || 'Career opportunity'}
          </p>

          <h3 className="text-xl md:text-2xl font-serif text-[#171b18] leading-snug group-hover:text-[#0b3d2e] transition-colors">
            {job.title}
          </h3>

          {job.description && (
            <p className="text-sm text-[#747974] leading-6 mt-3 max-w-xl line-clamp-2">
              {job.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#747974]">
          {job.location && (
            <span>{job.location}</span>
          )}

          {job.employmentType && (
            <span>{job.employmentType}</span>
          )}

          {job.experience && (
            <span>{job.experience}</span>
          )}

          {job.salary && (
            <span className="text-[#0b3d2e] font-semibold">
              {job.salary}
            </span>
          )}

          {deadline && (
            <span className="w-full text-[#999e98]">
              Application closes {deadline}
            </span>
          )}
        </div>

        <div className="flex items-center gap-5 lg:justify-end">
          <Link
            to={`/careers/${job._id}`}
            className="text-xs font-semibold text-[#555c56] hover:text-[#0b3d2e] transition-colors whitespace-nowrap"
          >
            View details
          </Link>

          <Link
            to={`/careers/apply?jobId=${job._id}`}
            className="inline-flex items-center justify-center bg-[#0b3d2e] text-white px-6 py-3 text-xs font-semibold tracking-wide hover:bg-[#a98742] hover:text-[#171b18] transition-all duration-300 whitespace-nowrap"
          >
            Apply now
          </Link>
        </div>

      </div>
    </motion.article>
  );
};

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDept] = useState('All');
  const [typeFilter, setType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  useSEO(
    'Careers at VistaVoyage | Travel Careers in Nairobi, Kenya',
    'Explore career opportunities at VistaVoyage Travel Group. Discover opportunities in travel, tourism, safari operations, sales, marketing and more.',
    '/careers',
    undefined,
    [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Careers', path: '/careers' }
      ])
    ]
  );

  useEffect(() => {
    let isMounted = true;

    const loadJobs = async () => {
      try {
        const response = await fetch('/api/careers/jobs?status=published');

        if (!response.ok) {
          throw new Error('Unable to retrieve vacancies.');
        }

        const data = await response.json();

        if (isMounted) {
          setJobs(Array.isArray(data) ? data : []);
          setLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          setJobs([]);
          setLoading(false);
        }
      }
    };

    loadJobs();

    const interval = setInterval(loadJobs, 60000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const now = new Date();

  const activeJobs = jobs.filter((job) => isJobActive(job, now));

  const departments = [
    'All',
    ...new Set(
      activeJobs
        .map((job) => job.department)
        .filter(Boolean)
    )
  ];

  const types = [
    'All',
    ...new Set(
      activeJobs
        .map((job) => job.employmentType)
        .filter(Boolean)
    )
  ];

  const filtered = activeJobs.filter((job) => {
    const searchTerm = search.toLowerCase();

    const matchSearch =
      !searchTerm ||
      job.title?.toLowerCase().includes(searchTerm) ||
      job.department?.toLowerCase().includes(searchTerm) ||
      job.location?.toLowerCase().includes(searchTerm);

    const matchDept =
      deptFilter === 'All' || job.department === deptFilter;

    const matchType =
      typeFilter === 'All' || job.employmentType === typeFilter;

    return matchSearch && matchDept && matchType;
  });

  const clearFilters = () => {
    setSearch('');
    setDept('All');
    setType('All');
  };

  return (
    <div className="min-h-screen bg-white font-sans overflow-hidden">
      <Navbar />

      {/* HERO */}
      <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_0.9fr] gap-14 lg:gap-20 items-center">

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <SectionLabel>
                Careers at VistaVoyage
              </SectionLabel>

              <h1 className="font-serif text-[43px] sm:text-5xl md:text-6xl lg:text-[76px] leading-[1.05] tracking-[-0.045em] text-[#171b18] mb-8">
                Be part of
                <br />
                <span className="italic text-[#0b3d2e]">
                  something
                </span>
                <br />
                extraordinary.
              </h1>

              <p className="text-[#686e68] text-base md:text-lg leading-8 max-w-xl mb-10">
                A career in travel is an opportunity to connect people
                with places, create meaningful experiences and help
                shape the way the world is explored.
              </p>

              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#positions"
                  className="inline-flex items-center justify-center bg-[#0b3d2e] text-white px-8 py-4 text-xs font-semibold tracking-widest uppercase hover:bg-[#a98742] hover:text-[#171b18] transition-all duration-300"
                >
                  Explore opportunities
                </a>

                <a
                  href="#our-culture"
                  className="text-xs uppercase tracking-widest font-semibold text-[#454b45] hover:text-[#a98742] transition-colors"
                >
                  Discover our culture
                </a>
              </div>

              <div className="mt-14 pt-7 border-t border-[#e8e9e5] max-w-md">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#a98742] mb-2">
                  Our perspective
                </p>

                <p className="font-serif text-xl text-[#252b26]">
                  Where passion for travel meets purpose.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative"
            >
              <div className="relative h-[380px] md:h-[520px] overflow-hidden">
                <img
                  src={IMAGES.hero}
                  alt="Professionals collaborating in a modern workplace"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                />
              </div>

              <div className="absolute -bottom-7 left-5 md:-left-8 bg-[#0b3d2e] text-white p-6 md:p-8 max-w-[250px]">
                <p className="font-serif text-2xl md:text-3xl leading-tight mb-3">
                  Every journey begins with people.
                </p>

                <div className="w-12 h-[2px] bg-[#c8a248]" />
              </div>

              <div className="absolute top-6 right-6 w-16 h-16 border border-white/50 pointer-events-none" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="py-24 md:py-32 bg-[#f7f7f4]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-24">

            <div>
              <SectionLabel>
                The VistaVoyage approach
              </SectionLabel>

              <SectionTitle>
                Travel is our industry.
                <span className="italic text-[#0b3d2e]">
                  {" "}People are our foundation.
                </span>
              </SectionTitle>
            </div>

            <div className="lg:pt-10">
              <p className="text-[#606660] text-base md:text-lg leading-8 mb-6">
                At VistaVoyage Travel Group, we believe exceptional
                travel experiences begin with people who care about
                the details, understand the value of service and
                take pride in their work.
              </p>

              <p className="text-[#777d77] text-sm md:text-base leading-8">
                From destination planning and client relations to
                travel operations and business development, every
                role contributes to the experiences we create and
                the relationships we build.
              </p>

              <div className="mt-9 w-20 h-[2px] bg-[#c8a248]" />
            </div>

          </div>
        </div>
      </section>

      {/* CULTURE */}
      <section
        id="our-culture"
        className="py-24 md:py-32 bg-white scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-24">

            <div>
              <SectionLabel>
                Life at VistaVoyage
              </SectionLabel>

              <SectionTitle>
                A workplace shaped by curiosity, collaboration and ambition.
              </SectionTitle>

              <p className="text-[#747a74] text-sm leading-7 mt-7 max-w-md">
                We are building an environment where people can
                contribute, exchange ideas and develop alongside
                a growing travel business.
              </p>

              <div className="mt-10 h-[320px] md:h-[430px] overflow-hidden">
                <img
                  src={IMAGES.culture}
                  alt="Contemporary professional workspace"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:pt-8">
              {CULTURE.map((item) => (
                <CultureItem
                  key={item.number}
                  item={item}
                />
              ))}

              <div className="mt-8 bg-[#f7f7f4] p-7 md:p-9">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#a98742] mb-3">
                  What matters to us
                </p>

                <p className="font-serif text-2xl md:text-3xl text-[#171b18] leading-snug">
                  Thoughtful service. Shared ambition. Meaningful journeys.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* VISUAL STORYTELLING */}
      <section className="relative h-[360px] md:h-[500px] overflow-hidden">
        <img
          src={IMAGES.team}
          alt="Colleagues working together"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0b3d2e]/65" />

        <div className="relative z-10 max-w-7xl mx-auto h-full px-6 md:px-10 lg:px-16 flex items-center">
          <div className="max-w-2xl">
            <SectionLabel>
              The people behind the journeys
            </SectionLabel>

            <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight">
              Good journeys are never created alone.
            </h2>

            <p className="text-white/75 text-sm md:text-base leading-7 mt-6 max-w-lg">
              It takes different perspectives, shared knowledge
              and a commitment to getting the details right.
            </p>
          </div>
        </div>
      </section>

      {/* OPEN POSITIONS */}
      <section
        id="positions"
        className="py-24 md:py-32 bg-white scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">

            <div className="max-w-2xl">
              <SectionLabel>
                Opportunities
              </SectionLabel>

              <SectionTitle>
                Find your place in our journey.
              </SectionTitle>

              <p className="text-[#777d77] text-sm md:text-base leading-7 mt-5 max-w-xl">
                Explore current opportunities and discover where
                your experience, ideas and ambitions could take you.
              </p>
            </div>

            <div className="text-left md:text-right">
              <p className="font-serif text-4xl text-[#0b3d2e]">
                {loading ? '...' : filtered.length}
              </p>

              <p className="text-[10px] uppercase tracking-[0.2em] text-[#888e88] mt-1">
                {loading ? 'Checking opportunities' : 'Available positions'}
              </p>
            </div>

          </div>

          {/* SEARCH AND FILTERS */}
          <div className="border-y border-[#e7e8e4] py-5 mb-2">

            <div className="flex flex-col md:flex-row gap-4 md:items-center justify-between">

              <div className="flex-1 max-w-xl">
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by position, department or location"
                  aria-label="Search job vacancies"
                  className="w-full bg-transparent border-b border-[#dfe1dc] py-3 text-sm text-[#252b26] outline-none placeholder:text-[#a1a6a0] focus:border-[#0b3d2e] transition-colors"
                />
              </div>

              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                aria-expanded={showFilters}
                className="text-xs uppercase tracking-widest font-semibold text-[#0b3d2e] hover:text-[#a98742] transition-colors text-left md:text-right"
              >
                {showFilters ? 'Close filters' : 'Refine search'}
                <span className="ml-3 text-[#a98742]">
                  {showFilters ? '−' : '+'}
                </span>
              </button>

            </div>

            <AnimatePresence>
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 pb-4">

                    <div>
                      <label
                        htmlFor="department-filter"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#888e88] mb-3"
                      >
                        Department
                      </label>

                      <select
                        id="department-filter"
                        value={deptFilter}
                        onChange={(e) => setDept(e.target.value)}
                        className="w-full max-w-sm bg-white border-b border-[#dfe1dc] py-3 text-sm text-[#252b26] outline-none focus:border-[#0b3d2e]"
                      >
                        {departments.map((department) => (
                          <option key={department} value={department}>
                            {department === 'All' ? 'All departments' : department}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="employment-filter"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#888e88] mb-3"
                      >
                        Employment type
                      </label>

                      <select
                        id="employment-filter"
                        value={typeFilter}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full max-w-sm bg-white border-b border-[#dfe1dc] py-3 text-sm text-[#252b26] outline-none focus:border-[#0b3d2e]"
                      >
                        {types.map((type) => (
                          <option key={type} value={type}>
                            {type === 'All' ? 'All employment types' : type}
                          </option>
                        ))}
                      </select>
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* JOB RESULTS */}
          <div className="mt-7">

            {loading ? (
              <div className="space-y-8 py-6">
                {[1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className="border-t border-[#e7e8e4] py-8 animate-pulse"
                  >
                    <div className="h-3 w-28 bg-[#eeeeea] mb-5" />
                    <div className="h-7 w-2/3 bg-[#eeeeea] mb-4" />
                    <div className="h-3 w-1/3 bg-[#eeeeea]" />
                  </div>
                ))}
              </div>
            ) : filtered.length > 0 ? (
              <>
                {filtered.map((job) => (
                  <JobRow
                    key={job._id}
                    job={job}
                  />
                ))}

                <div className="border-t border-[#e7e8e4]" />
              </>
            ) : (
              <div className="py-24 text-center border-t border-[#e7e8e4]">

                <p className="font-serif text-2xl md:text-3xl text-[#252b26] mb-4">
                  {activeJobs.length === 0 && !search && deptFilter === 'All' && typeFilter === 'All'
                    ? 'No current vacancies.'
                    : 'No matching opportunities.'}
                </p>

                <p className="text-sm text-[#888e88] leading-7 max-w-md mx-auto mb-7">
                  {activeJobs.length === 0 && !search && deptFilter === 'All' && typeFilter === 'All'
                    ? 'There are no published positions at the moment. We welcome you to check back for future opportunities.'
                    : 'Try adjusting your search or clearing the filters to see other available positions.'}
                </p>

                {(search || deptFilter !== 'All' || typeFilter !== 'All') && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="text-xs uppercase tracking-widest font-semibold text-[#0b3d2e] border-b border-[#c8a248] pb-2 hover:text-[#a98742] transition-colors"
                  >
                    Clear search filters
                  </button>
                )}

              </div>
            )}

          </div>

          <p className="text-[10px] text-[#a0a59f] mt-8">
            Published opportunities are refreshed automatically.
          </p>

        </div>
      </section>

      {/* SPECULATIVE APPLICATION */}
      <section className="bg-[#f7f7f4] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16">

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-10 items-center">

            <div>
              <SectionLabel>
                Stay connected
              </SectionLabel>

              <SectionTitle>
                Don't see the right opportunity?
              </SectionTitle>

              <p className="text-[#737973] text-sm md:text-base leading-7 max-w-2xl mt-5">
                We recognise that great talent does not always align
                with an advertised vacancy. If you believe your
                experience and interests could contribute to
                VistaVoyage, we welcome you to get in touch.
              </p>
            </div>

            <div>
              <Link
                to="/careers/apply"
                className="inline-flex items-center justify-center bg-[#0b3d2e] text-white px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[#a98742] hover:text-[#171b18] transition-all duration-300"
              >
                Submit an enquiry
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#0b3d2e] py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <SectionLabel>
            Your next chapter
          </SectionLabel>

          <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight mb-7">
            Let's create journeys
            <br />
            <span className="italic text-[#c8a248]">
              worth remembering.
            </span>
          </h2>

          <p className="text-white/65 text-sm md:text-base leading-7 max-w-xl mx-auto mb-9">
            Explore opportunities to become part of a team
            passionate about travel, people and exceptional experiences.
          </p>

          <a
            href="#positions"
            className="inline-flex items-center justify-center bg-[#c8a248] text-[#171b18] px-9 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors duration-300"
          >
            Explore open positions
          </a>

        </div>
      </section>

      <Footer />
    </div>
  );
}
