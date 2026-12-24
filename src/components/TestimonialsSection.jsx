
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Reveal from './Reveal';
import api from '../api/axios';

const TestimonialsSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);

  // Fetch genuine published testimonials
  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await api.get('/testimonials');

        const data = response.data;

        const reviews = Array.isArray(data)
          ? data
          : data?.testimonials ||
            data?.data?.testimonials ||
            data?.data ||
            [];

        const publishedReviews = reviews.filter(
          (review) =>
            review.status === 'published' ||
            review.isPublished === true ||
            review.status === undefined
        );

        setTestimonials(publishedReviews);
      } catch (error) {
        console.error('Unable to fetch testimonials:', error);
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  const next = () => {
    setCurrent((previous) => (previous + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent(
      (previous) =>
        (previous - 1 + testimonials.length) % testimonials.length
    );
  };

  // Do not display fabricated or empty testimonials
  if (loading || testimonials.length === 0) {
    return null;
  }

  const testimonial = testimonials[current];

  return (
    <section className="py-20 px-6 md:px-16 bg-[#fafafa]">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <Reveal>
          <div className="text-center mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-[#C8A248] mb-4">
              Client Experiences
            </p>

            <h2 className="text-3xl md:text-4xl font-serif text-[#0B3D2E]">
              What Our Clients Say
            </h2>

            <p className="text-gray-500 text-sm mt-4 max-w-xl mx-auto">
              Genuine experiences shared by clients who have travelled
              with VistaVoyage.
            </p>
          </div>
        </Reveal>

        {/* TESTIMONIAL */}
        <div className="relative bg-white border border-gray-100 shadow-sm p-8 md:p-12">

          <AnimatePresence mode="wait">
            <motion.div
              key={testimonial._id || testimonial.id || current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <div className="flex flex-col md:flex-row items-center gap-8">

                {/* CLIENT IMAGE */}
                {testimonial.image || testimonial.photo ? (
                  <img
                    src={testimonial.image || testimonial.photo}
                    alt={testimonial.name || 'VistaVoyage client'}
                    className="w-20 h-20 rounded-full object-cover shrink-0"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-[#0B3D2E] text-white flex items-center justify-center shrink-0">
                    <Quote size={30} />
                  </div>
                )}

                {/* REVIEW */}
                <div className="text-center md:text-left flex-1">

                  <Quote
                    size={28}
                    className="text-[#C8A248] mb-4 mx-auto md:mx-0"
                  />

                  <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                    "{testimonial.content || testimonial.review || testimonial.message}"
                  </p>

                  <div>
                    <h4 className="text-[#0B3D2E] font-semibold">
                      {testimonial.name || testimonial.clientName}
                    </h4>

                    {(testimonial.role || testimonial.experience) && (
                      <p className="text-xs uppercase tracking-wider text-gray-400 mt-1">
                        {testimonial.role || testimonial.experience}
                      </p>
                    )}
                  </div>

                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* NAVIGATION */}
          {testimonials.length > 1 && (
            <div className="flex items-center justify-between mt-10 pt-6 border-t border-gray-100">

              <p className="text-xs text-gray-400 tracking-wider">
                {String(current + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white transition"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  onClick={next}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-[#0B3D2E] hover:bg-[#0B3D2E] hover:text-white transition"
                >
                  <ChevronRight size={18} />
                </button>
              </div>

            </div>
          )}

        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
