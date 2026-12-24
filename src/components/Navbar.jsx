
import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Logo from "./Logo";

// TOUR COLLECTION
const REAL_WORLDS = [
  {
    id: "experience",
    title: "Experiences",
    tagline: "Day Escapes · 4–12 Hours",
    explorePath: "/tours?world=experience",
    items: [
      {
        name: "The Nairobi Experience",
        tag: "12 Hours",
        price: "From $350",
        path: "/travel/the-nairobi-experience",
        desc: "Rhino dawn safari, Giraffe Centre, Karen lunch, coffee & culture",
      },
      {
        name: "Nairobi Wildlife Escape",
        tag: "6 Hours",
        price: "From $240",
        path: "/travel/nairobi-wildlife-escape-6h",
        desc: "Morning national park game drive & Giraffe Sanctuary",
      },
      {
        name: "The Karen Heritage Trail",
        tag: "5 Hours",
        price: "From $195",
        path: "/travel/the-karen-experience-5h",
        desc: "Giraffe Centre, Kazuri Beads workshop & Karen Blixen Museum",
      },
    ],
  },
  {
    id: "journey",
    title: "Journeys",
    tagline: "Signature Safaris & Escapes",
    explorePath: "/tours?world=journey",
    items: [
      {
        name: "Exclusive Maasai Mara Safari",
        tag: "5 Days / 4 Nights",
        price: "From $2,850",
        path: "/travel/exclusive-maasai-mara-safari",
        desc: "Premier luxury tented camp, big cats & Mara conservancies",
      },
      {
        name: "Amboseli: Land of Giants",
        tag: "3 Days / 2 Nights",
        price: "From $1,650",
        path: "/travel/amboseli-kilimanjaro-safari",
        desc: "Elephant herds in the shadow of Mount Kilimanjaro",
      },
      {
        name: "Kenya Bush & Diani Beach",
        tag: "7 Days / 6 Nights",
        price: "From $3,400",
        path: "/travel/kenya-bush-and-beach-escape",
        desc: "Maasai Mara safari paired with Indian Ocean beach relaxation",
      },
    ],
  },
  {
    id: "worldwide",
    title: "Worldwide",
    tagline: "International Travel Collection",
    explorePath: "/tours?world=worldwide",
    items: [
      {
        name: "South Africa: Cape & Kruger",
        tag: "8 Days / 7 Nights",
        price: "From $4,950",
        path: "/travel/south-africa-cape-kruger",
        desc: "Cape Town, Winelands & private Sabi Sands leopard safari",
      },
      {
        name: "Dubai & Arabian Desert",
        tag: "5 Days / 4 Nights",
        price: "From $2,200",
        path: "/travel/dubai-and-arabian-desert-retreat",
        desc: "Private yacht cruise, Burj Khalifa & desert retreat",
      },
      {
        name: "Rwanda: Gorilla Sanctuary",
        tag: "4 Days / 3 Nights",
        price: "From $3,900",
        path: "/travel/rwanda-gorilla-sanctuary-expedition",
        desc: "Mountain gorilla trekking and luxury lodges",
      },
    ],
  },
];

// EDUTRAVEL LINKS
const EDU_LINKS = [
  {
    name: "Browse Programs",
    path: "/educational-travel/programs",
    description: "Explore our educational travel programmes.",
  },
  {
    name: "Academic Competitions",
    path: "/educational-travel?cat=competitions",
    description: "International academic events and competitions.",
  },
  {
    name: "Wildlife Conservation",
    path: "/educational-travel?cat=conservation",
    description: "Educational conservation experiences.",
  },
  {
    name: "Request School Quote",
    path: "/educational-travel/quote",
    description: "Plan an educational group journey.",
  },
];

// NAVIGATION LINKS
const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Tours", path: "/tours", hasMega: true },
  { name: "EduTravel", path: "/educational-travel", hasMega: true },
  { name: "Trends", path: "/trends" },
  { name: "Partners", path: "/partners" },
  { name: "Careers", path: "/careers" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

// TOURS DROPDOWN
const ToursMegaMenu = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 5 }}
      transition={{ duration: 0.18 }}
      className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[820px] max-w-[94vw] z-[120]"
    >
      <div className="bg-white border border-black/10 shadow-[0_12px_35px_rgba(0,0,0,0.09)]">

        <div className="grid grid-cols-3 divide-x divide-black/10">

          {REAL_WORLDS.map((world) => (
            <div key={world.id} className="px-8 py-7">

              <h3 className="text-black text-[13px] font-semibold mb-1">
                {world.title}
              </h3>

              <p className="text-black/45 text-[11px] mb-6">
                {world.tagline}
              </p>

              <div className="space-y-5">
                {world.items.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={onClose}
                    className="block group"
                  >
                    <p className="text-black/75 text-[13px] leading-5 group-hover:text-[#A4833F] transition-colors">
                      {item.name}
                    </p>

                    <p className="text-black/40 text-[11px] mt-1">
                      {item.tag}
                    </p>
                  </Link>
                ))}
              </div>

              <Link
                to={world.explorePath}
                onClick={onClose}
                className="inline-block mt-7 pt-4 border-t border-black/10 w-full text-[11px] font-semibold text-black hover:text-[#A4833F] transition-colors"
              >
                View all {world.title}
              </Link>

            </div>
          ))}

        </div>

        <div className="border-t border-black/10 px-8 py-4 flex items-center justify-between gap-4">
          <p className="text-black/45 text-[11px]">
            Discover our complete collection of travel experiences.
          </p>

          <Link
            to="/contact"
            onClick={onClose}
            className="text-black text-[11px] font-semibold hover:text-[#A4833F] transition-colors whitespace-nowrap"
          >
            Make an enquiry
          </Link>
        </div>

      </div>
    </motion.div>
  );
};

// EDUTRAVEL DROPDOWN
const EduTravelMegaMenu = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 5 }}
      transition={{ duration: 0.18 }}
      className="absolute top-full left-1/2 -translate-x-1/2 pt-3 w-[560px] max-w-[94vw] z-[120]"
    >
      <div className="bg-white border border-black/10 shadow-[0_12px_35px_rgba(0,0,0,0.09)]">

        <div className="px-8 py-7">

          <div className="mb-6">
            <h3 className="text-black text-[15px] font-semibold mb-2">
              Educational Travel
            </h3>

            <p className="text-black/50 text-xs leading-6 max-w-md">
              International learning experiences, academic programmes
              and educational journeys for schools and student groups.
            </p>
          </div>

          <div className="border-t border-black/10">
            {EDU_LINKS.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={onClose}
                className="flex items-center justify-between gap-5 py-4 border-b border-black/10 last:border-0 group"
              >
                <div>
                  <span className="text-black/75 text-[13px] group-hover:text-[#A4833F] transition-colors">
                    {item.name}
                  </span>

                  <p className="text-black/40 text-[11px] mt-1">
                    {item.description}
                  </p>
                </div>

                <span className="text-black/35 text-[11px] group-hover:text-[#A4833F] transition-colors">
                  View
                </span>
              </Link>
            ))}
          </div>

        </div>

      </div>
    </motion.div>
  );
};

// MAIN NAVBAR
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileToursOpen, setMobileToursOpen] = useState(false);
  const [mobileEduOpen, setMobileEduOpen] = useState(false);

  const closeTimer = useRef(null);
  const location = useLocation();

  // CLOSE MENUS WHEN ROUTE CHANGES
  useEffect(() => {
    setActiveDropdown(null);
    setIsOpen(false);
    setMobileToursOpen(false);
    setMobileEduOpen(false);
  }, [location.pathname, location.search]);

  // CLEAR TIMER ON UNMOUNT
  useEffect(() => {
    return () => clearTimeout(closeTimer.current);
  }, []);

  const openMenu = (name) => {
    clearTimeout(closeTimer.current);
    setActiveDropdown(name);
  };

  const closeMenu = () => {
    clearTimeout(closeTimer.current);

    closeTimer.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 180);
  };

  const toggleMenu = (name) => {
    clearTimeout(closeTimer.current);

    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  const isActive = (link) => {
    if (link.name === "Tours") {
      return (
        location.pathname.startsWith("/tours") ||
        location.pathname.startsWith("/travel")
      );
    }

    if (link.name === "EduTravel") {
      return location.pathname.startsWith("/educational-travel");
    }

    return location.pathname === link.path;
  };

  return (
    <header className="sticky top-0 z-[100] w-full bg-white border-b border-black/10">

      {/* DESKTOP NAVBAR */}
      <div className="max-w-[1600px] mx-auto px-5 md:px-8 xl:px-12">

        <div className="h-[82px] flex items-center justify-between gap-6">

          {/* LOGO */}
          <Link
            to="/"
            aria-label="VistaVoyage home"
            className="shrink-0 flex items-center"
          >
            <Logo
              height={76}
              width={245}
              className="-translate-x-1"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-center gap-0.5 2xl:gap-1"
          >
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() =>
                  link.hasMega && openMenu(link.name)
                }
                onMouseLeave={() =>
                  link.hasMega && closeMenu()
                }
                onFocus={() =>
                  link.hasMega && openMenu(link.name)
                }
              >
                <div className="flex items-center">

                  <Link
                    to={link.path}
                    className={`relative px-3 py-3 text-[11px] uppercase tracking-[0.08em] font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive(link)
                        ? "text-black"
                        : "text-black/65 hover:text-black"
                    }`}
                  >
                    {link.name}

                    <span
                      className={`absolute bottom-0 left-3 right-3 h-px transition-colors ${
                        isActive(link)
                          ? "bg-[#C8A248]"
                          : "bg-transparent"
                      }`}
                    />
                  </Link>

                  {link.hasMega && (
                    <button
                      type="button"
                      onClick={() => toggleMenu(link.name)}
                      aria-label={`Toggle ${link.name} menu`}
                      aria-expanded={activeDropdown === link.name}
                      className="pr-2 py-3 text-black/50 hover:text-black transition-colors"
                    >
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          activeDropdown === link.name
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>
                  )}

                </div>

                <AnimatePresence>
                  {link.name === "Tours" &&
                    activeDropdown === "Tours" && (
                      <ToursMegaMenu
                        onClose={() => setActiveDropdown(null)}
                      />
                    )}

                  {link.name === "EduTravel" &&
                    activeDropdown === "EduTravel" && (
                      <EduTravelMegaMenu
                        onClose={() => setActiveDropdown(null)}
                      />
                    )}
                </AnimatePresence>

              </div>
            ))}
          </nav>

          {/* DESKTOP BOOKING BUTTON */}
          <Link
            to="/appointments"
            className="hidden xl:inline-flex shrink-0 items-center bg-[#0B3D2E] hover:bg-[#174D3C] text-white px-5 py-3 text-[10px] uppercase tracking-[0.12em] font-semibold transition-colors duration-300"
          >
            Book Now
          </Link>

          {/* MOBILE CONTROLS */}
          <div className="xl:hidden flex items-center gap-3">

            <Link
              to="/appointments"
              className="hidden sm:inline-flex bg-[#0B3D2E] text-white px-4 py-3 text-[10px] uppercase tracking-[0.1em] font-semibold"
            >
              Book Now
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              className="w-10 h-10 flex flex-col items-center justify-center gap-[5px] border border-black/15"
            >
              <span className="w-5 h-px bg-black" />
              <span className="w-5 h-px bg-black" />
              <span className="w-5 h-px bg-black" />
            </button>

          </div>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation overlay"
              className="xl:hidden fixed inset-0 bg-black/30 z-[110]"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="xl:hidden fixed top-0 right-0 bottom-0 w-full max-w-[420px] bg-white z-[120] overflow-y-auto"
            >

              {/* MOBILE HEADER */}
              <div className="h-[82px] px-6 flex items-center justify-between border-b border-black/10">

                <Link to="/" onClick={() => setIsOpen(false)}>
                  <Logo height={65} width={205} />
                </Link>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 flex items-center justify-center border border-black/15 text-black text-2xl font-light"
                >
                  ×
                </button>

              </div>

              {/* MOBILE LINKS */}
              <nav
                aria-label="Mobile navigation"
                className="px-6 py-6"
              >

                {navLinks.map((link) => (
                  <div
                    key={link.name}
                    className="border-b border-black/10"
                  >

                    {link.hasMega ? (
                      <div>

                        <div className="flex items-center justify-between py-4">

                          <Link
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`text-[16px] font-medium ${
                              isActive(link)
                                ? "text-black"
                                : "text-black/70"
                            }`}
                          >
                            {link.name}
                          </Link>

                          <button
                            type="button"
                            onClick={() => {
                              if (link.name === "Tours") {
                                setMobileToursOpen((value) => !value);
                                setMobileEduOpen(false);
                              } else {
                                setMobileEduOpen((value) => !value);
                                setMobileToursOpen(false);
                              }
                            }}
                            aria-label={`Expand ${link.name}`}
                            aria-expanded={
                              link.name === "Tours"
                                ? mobileToursOpen
                                : mobileEduOpen
                            }
                            className="w-9 h-9 flex items-center justify-center text-black/60"
                          >
                            <ChevronDown
                              size={16}
                              className={`transition-transform duration-200 ${
                                (
                                  link.name === "Tours"
                                    ? mobileToursOpen
                                    : mobileEduOpen
                                )
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>

                        </div>

                        {/* MOBILE TOURS */}
                        <AnimatePresence>
                          {link.name === "Tours" &&
                            mobileToursOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <div className="pb-5 space-y-6">

                                  {REAL_WORLDS.map((world) => (
                                    <div key={world.id}>

                                      <h3 className="text-black text-[12px] font-semibold mb-3">
                                        {world.title}
                                      </h3>

                                      <div className="pl-3 border-l border-black/10 space-y-3">

                                        {world.items.map((item) => (
                                          <Link
                                            key={item.name}
                                            to={item.path}
                                            onClick={() => setIsOpen(false)}
                                            className="block text-black/65 text-[13px] hover:text-[#A4833F] transition-colors"
                                          >
                                            {item.name}
                                            <span className="block text-black/40 text-[11px] mt-1">
                                              {item.tag}
                                            </span>
                                          </Link>
                                        ))}

                                      </div>

                                      <Link
                                        to={world.explorePath}
                                        onClick={() => setIsOpen(false)}
                                        className="inline-block mt-3 text-[#A4833F] text-[11px] font-semibold"
                                      >
                                        View all {world.title}
                                      </Link>

                                    </div>
                                  ))}

                                </div>
                              </motion.div>
                            )}
                        </AnimatePresence>

                        {/* MOBILE EDUTRAVEL */}
                        <AnimatePresence>
                          {link.name === "EduTravel" &&
                            mobileEduOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.22 }}
                                className="overflow-hidden"
                              >
                                <div className="pb-5 pl-3 space-y-4">

                                  {EDU_LINKS.map((item) => (
                                    <Link
                                      key={item.name}
                                      to={item.path}
                                      onClick={() => setIsOpen(false)}
                                      className="block text-black/65 text-[13px] hover:text-[#A4833F] transition-colors"
                                    >
                                      {item.name}

                                      <span className="block text-black/40 text-[11px] mt-1">
                                        {item.description}
                                      </span>
                                    </Link>
                                  ))}

                                </div>
                              </motion.div>
                            )}
                        </AnimatePresence>

                      </div>
                    ) : (
                      <Link
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={`block py-4 text-[16px] font-medium transition-colors ${
                          isActive(link)
                            ? "text-black"
                            : "text-black/70 hover:text-black"
                        }`}
                      >
                        {link.name}
                      </Link>
                    )}

                  </div>
                ))}

                {/* MOBILE BOOKING CTA */}
                <div className="pt-7">
                  <Link
                    to="/appointments"
                    onClick={() => setIsOpen(false)}
                    className="block w-full text-center bg-[#0B3D2E] text-white py-4 text-[11px] uppercase tracking-[0.14em] font-semibold"
                  >
                    Book an Appointment
                  </Link>
                </div>

              </nav>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </header>
  );
};

export default Navbar;
