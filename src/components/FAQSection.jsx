
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import { buildFAQSchema } from "../utils/seo";

const faqs = [
  {
    question: "What travel documents do I need when travelling internationally?",
    answer:
      "For most international trips, you will need a valid passport, with the required validity period depending on your destination. Some countries also require visas, return flight tickets, proof of accommodation, travel insurance or other supporting documents. Visa requirements depend on your nationality and destination. VistaVoyage Travel Group provides travel guidance and visa assistance to help you prepare for your journey.",
  },
  {
    question: "How can I book a Kenya safari or holiday package with VistaVoyage?",
    answer:
      "You can explore our Kenya safari packages, holiday experiences and international travel options on our website. Once you identify a journey that interests you, contact our team for availability, a personalised quotation and booking assistance. We can also create tailor-made itineraries based on your preferred destinations, travel dates, budget and interests.",
  },
  {
    question: "What is included in your Kenya safari and holiday packages?",
    answer:
      "Inclusions vary depending on the destination and package selected. Depending on your itinerary, arrangements may include accommodation, ground transportation, safari activities, park entry fees, airport transfers, selected meals and guided experiences. Your quotation will clearly outline the services included and any additional costs before you confirm your booking.",
  },
  {
    question: "Does VistaVoyage offer international holiday packages and flight bookings?",
    answer:
      "Yes. VistaVoyage assists with international holiday planning, flight arrangements, accommodation and destination experiences. Whether you are considering a Dubai holiday, a South African getaway, an island escape or another international destination, our team can help coordinate your travel arrangements and develop an itinerary suited to your preferences.",
  },
  {
    question: "Do you provide corporate travel management and conference travel services?",
    answer:
      "Yes. We support businesses, organisations and professional teams with corporate travel arrangements, including flight bookings, accommodation, conference travel, group movements and travel coordination. We work with clients to organise practical travel solutions that align with their schedules, requirements and budgets.",
  },
  {
    question: "Can VistaVoyage create a personalised or tailor-made travel itinerary?",
    answer:
      "Absolutely. Our tailor-made travel planning service is designed for travellers who want an itinerary built around their interests, travel style, dates and budget. Whether you are planning a private safari, a family holiday, a honeymoon, a group trip or an international adventure, we can help coordinate the different elements of your journey.",
  },
  {
    question: "What is the payment and booking policy for tours and travel packages?",
    answer:
      "For bookings under our standard tour payment policy, a 50% deposit is required to secure and confirm the booking, with the remaining 50% payable 30 days before the tour date. Bookings are confirmed after availability has been checked and the required deposit has been received. The deposit is non-refundable once the booking is confirmed because supplier arrangements are made on your behalf. Specific terms may vary depending on the services booked.",
  },
  {
    question: "What is VistaVoyage's cancellation and amendment policy?",
    answer:
      "Cancellation and amendment conditions depend on the destination, travel dates, accommodation providers, transport arrangements and other suppliers involved. Our standard confirmed tour deposit is non-refundable. Any additional cancellation charges or amendment conditions will be communicated before booking confirmation. We recommend reviewing the applicable booking terms and considering comprehensive travel insurance.",
  },
];

const FAQItem = ({ question, answer, isOpen, toggle, index }) => {
  const questionId = `faq-question-${index}`;
  const answerId = `faq-answer-${index}`;

  return (
    <motion.div
      layout
      transition={{
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group border-b border-black/10 py-7 md:py-8"
    >
      <button
        id={questionId}
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="w-full flex items-start justify-between gap-6 md:gap-10 text-left"
      >
        {/* QUESTION */}
        <div className="max-w-3xl">
          <h3
            className={`text-lg md:text-xl lg:text-2xl leading-[1.35] tracking-[-0.02em] font-semibold transition-colors duration-300 ${
              isOpen
                ? "text-[#0B3D2E]"
                : "text-[#17231D] group-hover:text-[#0B3D2E]"
            }`}
          >
            {question}
          </h3>
        </div>

        {/* ICON */}
        <motion.div
          animate={{
            rotate: isOpen ? 180 : 0,
          }}
          transition={{
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-1 shrink-0"
        >
          <div
            className={`w-10 h-10 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
              isOpen
                ? "bg-[#0B3D2E] text-white"
                : "bg-black/[0.04] text-[#666] group-hover:bg-[#0B3D2E] group-hover:text-white"
            }`}
          >
            <ChevronDown
              size={19}
              strokeWidth={1.8}
            />
          </div>
        </motion.div>
      </button>

      {/* ANSWER */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={answerId}
            role="region"
            aria-labelledby={questionId}
            initial={{
              opacity: 0,
              height: 0,
              y: -8,
            }}
            animate={{
              opacity: 1,
              height: "auto",
              y: 0,
            }}
            exit={{
              opacity: 0,
              height: 0,
              y: -8,
            }}
            transition={{
              duration: 0.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden"
          >
            <div className="pt-5 md:pt-6 max-w-3xl">
              <p className="text-sm md:text-base leading-[1.9] text-[#626A64]">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  useEffect(() => {
    const schema = buildFAQSchema(faqs);
    const id = "faq-schema-ld";

    let el = document.getElementById(id);

    if (!el) {
      el = document.createElement("script");
      el.id = id;
      el.type = "application/ld+json";
      document.head.appendChild(el);
    }

    el.textContent = JSON.stringify(schema);

    return () => {
      const script = document.getElementById(id);
      if (script) script.remove();
    };
  }, []);

  return (
    <section
      className="relative bg-[#F8F6F1] overflow-hidden py-20 md:py-28 lg:py-36 px-6 md:px-12 lg:px-16"
      aria-labelledby="travel-faq-heading"
    >
      {/* BACKGROUND LIGHTING */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="absolute top-[-250px] right-[-180px] w-[600px] h-[600px] rounded-full bg-[#C8A248]/10 blur-[150px]" />

        <div className="absolute bottom-[-250px] left-[-180px] w-[600px] h-[600px] rounded-full bg-[#0B3D2E]/10 blur-[150px]" />

      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-14 lg:gap-24">

          {/* LEFT SIDE */}
          <div>

            <Reveal>

              {/* SECTION LABEL */}
              <div className="flex items-center gap-4 mb-7">

                <div className="w-14 h-px bg-[#C8A248]" />

                <p className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-[#0B3D2E]">
                  Travel Information & FAQs
                </p>

              </div>

              {/* SEO HEADING */}
              <h2
                id="travel-faq-heading"
                className="text-4xl md:text-5xl lg:text-6xl leading-[1.08] tracking-[-0.035em] font-serif text-[#17231D] mb-7"
              >
                Kenya Safaris,
                <span className="block italic text-[#0B3D2E]">
                  Holidays & Travel
                </span>
                <span className="block">
                  FAQs.
                </span>
              </h2>

              {/* INTRODUCTION */}
              <p className="text-[#626A64] text-base md:text-lg leading-[1.9] max-w-lg mb-10">
                Planning a safari in Kenya, an international holiday
                or a business trip? Find answers to common questions
                about our travel services, bookings, visa assistance,
                payment terms and personalised travel planning.
              </p>

              {/* CONTACT CTA */}
              <Link
                to="/contact"
                className="group inline-flex items-center gap-5"
              >
                <span className="uppercase tracking-[0.2em] text-[11px] md:text-xs font-semibold text-[#17231D] group-hover:text-[#0B3D2E] transition-colors">
                  Speak to Our Travel Team
                </span>

                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#0B3D2E] flex items-center justify-center transition-all duration-300 group-hover:translate-x-2 group-hover:bg-[#C8A248]">

                  <ArrowUpRight
                    size={19}
                    className="text-white"
                  />

                </div>
              </Link>

            </Reveal>

          </div>

          {/* RIGHT SIDE: FAQ LIST */}
          <div>

            {faqs.map((faq, index) => (
              <Reveal
                key={index}
                delay={index * 0.06}
              >
                <FAQItem
                  {...faq}
                  index={index}
                  isOpen={openIndex === index}
                  toggle={() =>
                    setOpenIndex(
                      openIndex === index ? -1 : index
                    )
                  }
                />
              </Reveal>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default FAQSection;
