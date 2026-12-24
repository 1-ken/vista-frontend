
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  MapPin,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import getImageUrl from "../utils/imageUrl";
import api from "../api/axios";

// Extract tour arrays from common API response structures
const extractTours = (response) => {
  const data = response?.data;

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.tours)) return data.tours;
  if (Array.isArray(data?.results)) return data.results;

  return [];
};

const getTourId = (tour) =>
  tour?._id ? String(tour._id) : tour?.id ? String(tour.id) : "";

const formatPrice = (price) => {
  const amount = Number(price);

  if (!Number.isFinite(amount) || amount <= 0) return null;

  return amount.toLocaleString("en-US");
};

const FeaturedTours = () => {
  const navigate = useNavigate();

  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchFeaturedTours = async () => {
      setLoading(true);
      setError(false);

      try {
        let tours = [];

        // First preference: dedicated featured tours endpoint
        try {
          const response = await api.get("/tours/featured");
          tours = extractTours(response);
        } catch {
          tours = [];
        }

        // Second preference: published tours marked as featured
        if (!tours.length) {
          try {
            const response = await api.get(
              "/tours?limit=6&status=published&featured=true"
            );
            tours = extractTours(response);
          } catch {
            tours = [];
          }
        }

        // Final fallback: latest published tours
        if (!tours.length) {
          const response = await api.get(
            "/tours?limit=6&status=published"
          );
          tours = extractTours(response);
        }

        if (isMounted) {
          // Only use real tours returned by the backend.
          // No hardcoded package cards or sample prices.
          setFeatured(
            tours
              .filter((tour) => getTourId(tour))
              .slice(0, 6)
          );
        }
      } catch (err) {
        console.error("Unable to load featured tours:", err);

        if (isMounted) {
          setFeatured([]);
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedTours();

    return () => {
      isMounted = false;
    };
  }, []);

  const openTour = (id) => {
    if (id) navigate(`/travel/${id}`);
  };

  return (
    <section className="relative overflow-hidden bg-[#f7f5f0] py-20 md:py-28 px-6 md:px-12">

      {/* Background Details */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-[#c8a248]/[0.06] blur-[120px]" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#0b3d2e]/[0.04] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 md:mb-16">

          <div className="max-w-2xl">
            <Reveal>
              <div className="inline-flex items-center gap-2 mb-5">
                <Sparkles size={15} className="text-[#c8a248]" />

                <span className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-[#0b3d2e]">
                  The VistaVoyage Collection
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-4xl md:text-6xl font-serif leading-[1.05] text-[#0b3d2e]">
                Journeys Worth
                <br />
                <span className="italic text-[#c8a248]">
                  Remembering
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="max-w-md">
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed mb-6">
                Explore our handpicked collection of experiences, from
                unforgettable safaris to exceptional escapes.
              </p>

              <button
                onClick={() => navigate("/tours")}
                className="inline-flex items-center gap-3 text-[#0b3d2e] font-semibold text-xs uppercase tracking-[0.18em] group"
              >
                Explore All Packages

                <span className="w-9 h-9 rounded-full border border-[#0b3d2e]/20 flex items-center justify-center group-hover:bg-[#0b3d2e] group-hover:text-white transition-all duration-300">
                  <ArrowRight size={15} />
                </span>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-[460px] bg-white rounded-sm overflow-hidden animate-pulse"
              >
                <div className="h-[330px] bg-neutral-200" />
                <div className="p-6 space-y-3">
                  <div className="h-4 w-1/3 bg-neutral-200 rounded" />
                  <div className="h-5 w-3/4 bg-neutral-200 rounded" />
                  <div className="h-3 w-full bg-neutral-200 rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Dynamic Tour Cards */}
        {!loading && featured.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {featured.map((tour, index) => {
              const id = getTourId(tour);
              const price = formatPrice(tour.price);
              const currency = tour.currency || "USD";
              const location =
                tour.destination || tour.location || "";

              return (
                <Reveal key={id} delay={index * 0.1}>
                  <motion.article
                    whileHover={{ y: -7 }}
                    transition={{ duration: 0.35 }}
                    onClick={() => openTour(id)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        openTour(id);
                      }
                    }}
                    role="link"
                    tabIndex={0}
                    aria-label={`Explore ${tour.title}`}
                    className="group relative bg-white overflow-hidden cursor-pointer border border-[#e8e3d9] hover:shadow-[0_25px_60px_rgba(0,0,0,0.10)] transition-shadow duration-500"
                  >

                    {/* Package Image */}
                    <div className="relative h-[350px] md:h-[380px] overflow-hidden">

                      <img
                        src={getImageUrl(tour.image)}
                        alt={tour.title || "VistaVoyage travel experience"}
                        onError={(event) => {
                          event.currentTarget.onerror = null;
                          event.currentTarget.src = getImageUrl(null);
                        }}
                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/10" />

                      {/* Featured Label */}
                      <div className="absolute top-5 left-5">
                        <span className="inline-flex items-center gap-2 bg-[#0b3d2e]/90 backdrop-blur-md text-white px-4 py-2 text-[9px] uppercase tracking-[0.2em] font-semibold">
                          <Sparkles size={11} className="text-[#c8a248]" />
                          {tour.tag || "Featured Experience"}
                        </span>
                      </div>

                      {/* Price */}
                      {price && (
                        <div className="absolute top-5 right-5 bg-black/40 backdrop-blur-md border border-white/20 px-4 py-2">
                          <span className="text-white text-xs font-semibold">
                            {currency} {price}
                          </span>
                        </div>
                      )}

                      {/* Image Content */}
                      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7">

                        {location && (
                          <div className="flex items-center gap-2 text-white/90 text-xs mb-3">
                            <MapPin
                              size={13}
                              className="text-[#c8a248]"
                            />
                            <span>{location}</span>
                          </div>
                        )}

                        <h3 className="!text-white text-2xl md:text-3xl font-serif leading-tight mb-4">
                          {tour.title}
                        </h3>

                        <div className="flex items-center justify-between gap-4">
                          {tour.duration && (
                            <div className="flex items-center gap-2 text-white/90 text-xs">
                              <Clock
                                size={13}
                                className="text-[#c8a248]"
                              />
                              {tour.duration}
                            </div>
                          )}

                          <span className="ml-auto w-10 h-10 rounded-full bg-[#c8a248] text-[#0b3d2e] flex items-center justify-center group-hover:bg-white transition-colors duration-300">
                            <ArrowUpRight size={18} />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Package Description */}
                    <div className="px-6 py-5">
                      <p className="text-neutral-600 text-sm leading-relaxed line-clamp-2 min-h-[42px]">
                        {tour.description ||
                          "Discover this experience with VistaVoyage. Contact us for more details."}
                      </p>

                      <div className="flex items-center justify-between mt-5 pt-4 border-t border-neutral-100">
                        <span className="text-[#0b3d2e] text-[10px] uppercase tracking-[0.2em] font-semibold">
                          Explore Journey
                        </span>

                        <span className="text-[#c8a248]">
                          <ArrowRight size={16} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        )}

        {/* Empty State */}
        {!loading && featured.length === 0 && (
          <div className="text-center py-16 px-6 border border-[#e8e3d9] bg-white">
            <Sparkles
              size={28}
              className="text-[#c8a248] mx-auto mb-5"
            />

            <h3 className="text-2xl font-serif text-[#0b3d2e] mb-3">
              New Journeys Coming Soon
            </h3>

            <p className="text-neutral-500 text-sm max-w-md mx-auto mb-7">
              We are preparing exceptional travel experiences.
              Get in touch with our team to start planning your next journey.
            </p>

            <button
              onClick={() => navigate("/contact")}
              className="inline-flex items-center gap-3 bg-[#0b3d2e] text-white px-7 py-3 uppercase tracking-[0.15em] text-xs font-semibold hover:bg-[#c8a248] hover:text-[#0b3d2e] transition-colors"
            >
              Plan Your Journey
              <ArrowRight size={16} />
            </button>

            {error && (
              <p className="text-xs text-neutral-400 mt-5">
                Our package collection is temporarily unavailable.
                Please try again later.
              </p>
            )}
          </div>
        )}

        {/* View All Packages */}
        {!loading && featured.length > 0 && (
          <Reveal delay={0.3}>
            <div className="text-center mt-12">
              <button
                onClick={() => navigate("/tours")}
                className="inline-flex items-center gap-4 bg-[#0b3d2e] text-white px-8 py-4 text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#c8a248] hover:text-[#0b3d2e] transition-all duration-300"
              >
                Discover All Packages
                <ArrowRight size={17} />
              </button>
            </div>
          </Reveal>
        )}

        {/* Bespoke Travel CTA */}
        <Reveal delay={0.2}>
          <div className="relative mt-24 md:mt-28 bg-[#0b3d2e] overflow-hidden">

            <div className="absolute top-0 right-0 w-80 h-80 rounded-full border border-white/[0.08] translate-x-1/3 -translate-y-1/3" />

            <div className="absolute bottom-0 right-1/4 w-56 h-56 rounded-full border border-[#c8a248]/20 translate-y-1/2" />

            <div className="relative z-10 px-7 py-14 md:px-16 md:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <ShieldCheck
                    size={18}
                    className="text-[#c8a248]"
                  />

                  <span className="text-[#c8a248] uppercase tracking-[0.25em] text-[10px] font-semibold">
                    Your Journey, Your Way
                  </span>
                </div>

                <h3 className="text-white text-3xl md:text-5xl font-serif leading-tight mb-5">
                  Something More
                  <br />
                  <span className="italic text-[#c8a248]">
                    Personal?
                  </span>
                </h3>

                <p className="text-white/75 text-sm md:text-base leading-relaxed max-w-xl">
                  Every traveller is different. Let our travel
                  connoisseurs create a journey around your interests,
                  preferences and pace.
                </p>
              </div>

              <button
                onClick={() => navigate("/contact")}
                className="group inline-flex items-center justify-center gap-4 bg-[#c8a248] text-[#0b3d2e] px-8 py-5 text-xs uppercase tracking-[0.18em] font-bold hover:bg-white transition-colors duration-300 whitespace-nowrap"
              >
                Create Your Journey

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default FeaturedTours;
