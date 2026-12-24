
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';
import getImageUrl from '../utils/imageUrl';

import {
  useSEO,
  ORGANIZATION_SCHEMA,
  buildBreadcrumbSchema
} from '../utils/seo';

import culture1 from '../assets/JAMAL LABELED IMAGES/CULTURE SHOT 1.jpg';
import giraffe1 from '../assets/JAMAL LABELED IMAGES/GIRAFFE CENTRE SHOT.jpg';
import giraffe2 from '../assets/JAMAL LABELED IMAGES/GIRAFFE CENTRE SHOT 2.jpg';
import giraffe3 from '../assets/JAMAL LABELED IMAGES/GIRAFFE CENTRE SHOT 3.jpg';

import mara1 from '../assets/JAMAL LABELED IMAGES/MASAI MARA SAFARI SHOT 1.jpg';
import mara2 from '../assets/JAMAL LABELED IMAGES/MASAI MARA SAFARI SHOT 2.jpg';
import mara3 from '../assets/JAMAL LABELED IMAGES/MASAI MARA SAFARI SHOT 3.jpg';
import mara4 from '../assets/JAMAL LABELED IMAGES/MASAI MARA SAFARI SHOT 4.jpg';
import mara5 from '../assets/JAMAL LABELED IMAGES/MASAI MARA SAFARI SHOT 5.jpg';
import mara6 from '../assets/JAMAL LABELED IMAGES/MASAI MARA SAFARI SHOT 6.jpg';
import mara7 from '../assets/JAMAL LABELED IMAGES/MASAI MARA SAFARI SHOT 7.jpg';

import safariShot1 from '../assets/JAMAL LABELED IMAGES/SAFARI SHOT.jpg';
import safariShot2 from '../assets/JAMAL LABELED IMAGES/SAFARI SHOT 2.jpg';
import safariShot3 from '../assets/JAMAL LABELED IMAGES/SAFARI SHOT 3.jpg';

import oleleshwaBedroom from '../assets/JAMAL LABELED IMAGES/OLELESHWA BEDROOM SHOT.jpg';
import oleleshwaPoolside from '../assets/JAMAL LABELED IMAGES/OLELESHWA POOLSIDE SHOT.jpg';
import oleleshwaBreakfast from '../assets/JAMAL LABELED IMAGES/OLELESHWA BREAKFAST SHOT.jpg';
import oleleshwaLobby from '../assets/JAMAL LABELED IMAGES/OLELESHWA LOBBY SHOT.jpg';
import oleleshwaMainLobby from '../assets/JAMAL LABELED IMAGES/OLELESHWA MAIN LOBBY SHOT.jpg';
import oleleshwaTub from '../assets/JAMAL LABELED IMAGES/OLELESHWA OUTDOOR VALENTINE TUB SHOT.jpg';
import oleleshwaLandscape from '../assets/JAMAL LABELED IMAGES/OLELESHWA VIEW FROM BALCONY SHOT.jpg';

import rubiPool from '../assets/JAMAL LABELED IMAGES/RUBI RANCH POOL SHOT.jpg';
import rubiTub from '../assets/JAMAL LABELED IMAGES/RUBI RANCH OUTDOOR TUB SHOT.jpg';
import rubiLiving from '../assets/JAMAL LABELED IMAGES/RUBI RANCH LIVING ROOM SHOT.jpg';
import rubiHorses from '../assets/JAMAL LABELED IMAGES/RUBI RANCH HORSES SHOT.jpg';

const galleryImages = [
  { id: 1, src: mara1, category: 'Safari', title: 'The Great Migration' },
  { id: 2, src: mara2, category: 'Safari', title: 'Wild Horizons' },
  { id: 3, src: mara3, category: 'Safari', title: 'Savannah Life' },
  { id: 4, src: mara4, category: 'Safari', title: 'Safari Pride' },
  // { id: 5, src: giraffe1, category: 'Wildlife', title: 'Gentle Giants' },
  // { id: 6, src: giraffe2, category: 'Wildlife', title: 'A Different Perspective' },
  { id: 7, src: culture1, category: 'Culture', title: 'The African Story' },
  { id: 8, src: safariShot1, category: 'Safari', title: 'Into the Wild' },
  { id: 9, src: oleleshwaBedroom, category: 'Luxury', title: 'Oleleshwa Suite' },
  { id: 10, src: oleleshwaPoolside, category: 'Luxury', title: 'Poolside Bliss' },
  { id: 11, src: oleleshwaBreakfast, category: 'Luxury', title: 'Bush Breakfast' },
  { id: 12, src: oleleshwaLobby, category: 'Luxury', title: 'Elegance Redefined' },
  { id: 13, src: rubiPool, category: 'Luxury', title: 'Rubi Ranch Pool' },
  { id: 14, src: rubiTub, category: 'Luxury', title: 'Outdoor Relaxation' },
  { id: 15, src: rubiLiving, category: 'Luxury', title: 'Ranch Living' },
  { id: 16, src: rubiHorses, category: 'Culture', title: 'Equestrian Spirit' },
  { id: 17, src: mara5, category: 'Safari', title: 'Hidden Treasures' },
  { id: 18, src: mara6, category: 'Safari', title: 'Plains of Gold' },
  { id: 19, src: safariShot2, category: 'Safari', title: 'Untamed Beauty' },
  { id: 20, src: safariShot3, category: 'Safari', title: 'Wilderness Pulse' },
  { id: 21, src: giraffe3, category: 'Wildlife', title: 'Tower of Giraffes' },
  { id: 22, src: oleleshwaMainLobby, category: 'Luxury', title: 'Grand Welcome' },
  { id: 23, src: oleleshwaTub, category: 'Luxury', title: 'A Private Escape' },
  { id: 24, src: oleleshwaLandscape, category: 'Luxury', title: 'Balcony Views' },
  { id: 25, src: mara7, category: 'Safari', title: 'African Sunset' }
];

const GalleryPage = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('All');
  const [dbImages, setDbImages] = useState([]);

  useSEO(
    'Safari & Luxury Travel Gallery | VistaVoyage',
    'Explore the VistaVoyage gallery featuring Kenya safaris, Maasai Mara wildlife, luxury lodges and East African travel experiences.',
    '/gallery',
    undefined,
    [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Gallery', path: '/gallery' }
      ])
    ]
  );

  // Fetch approved gallery images from the database
  useEffect(() => {
    let mounted = true;

    api.get('/gallery?status=approved')
      .then((res) => {
        const data = Array.isArray(res.data)
          ? res.data
          : res.data?.data || [];

        if (!mounted || !Array.isArray(data)) return;

        setDbImages(
          data.map((img) => ({
            id: `db-${img._id}`,
            src: getImageUrl(img.url),
            category: img.category || 'General',
            title: img.caption || 'Gallery Image',
            alt: img.caption || 'VistaVoyage gallery image'
          }))
        );
      })
      .catch(() => {});

    return () => {
      mounted = false;
    };
  }, []);

  const allImages = [...galleryImages, ...dbImages];

  const categories = [
    'All',
    ...new Set(allImages.map((img) => img.category))
  ];

  const filteredImages = filter === 'All'
    ? allImages
    : allImages.filter((img) => img.category === filter);

  const currentIndex = selectedImage
    ? filteredImages.findIndex((img) => img.id === selectedImage.id)
    : -1;

  const closeLightbox = () => setSelectedImage(null);

  const showImage = (direction) => {
    if (currentIndex < 0 || !filteredImages.length) return;

    const nextIndex =
      (currentIndex + direction + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  };

  // Keyboard navigation for the image viewer
  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showImage(1);
      if (e.key === 'ArrowLeft') showImage(-1);
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedImage, currentIndex, filteredImages]);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section className="bg-white pt-36 md:pt-44 pb-12 md:pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12">
          <p className="text-[#c8a248] text-[10px] uppercase tracking-[0.25em] mb-5">
            VistaVoyage Travel Group
          </p>

          <h1 className="font-serif text-4xl md:text-6xl text-[#0b3d2e] leading-tight">
            Our Gallery
          </h1>

          <p className="text-gray-500 text-sm md:text-base mt-5 max-w-xl leading-relaxed">
            A collection of destinations, experiences and memorable moments
            from across our journeys.
          </p>

          <div className="w-14 h-[2px] bg-[#c8a248] mt-8" />
        </div>
      </section>

      {/* GALLERY */}
      <section className="pt-4 pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10">

          {/* CATEGORY FILTERS */}
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setFilter(category);
                  setSelectedImage(null);
                }}
                className={`text-[10px] uppercase tracking-[0.18em] pb-2 border-b transition-colors duration-200 ${
                  filter === category
                    ? 'text-[#0b3d2e] border-[#c8a248] font-bold'
                    : 'text-gray-400 border-transparent hover:text-[#0b3d2e]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* IMAGE GRID */}
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image) => (
                <motion.button
                  key={image.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View ${image.title}`}
                  className="group relative aspect-[4/5] overflow-hidden bg-[#f3f3f0] text-left"
                >
                  <img
                    src={image.src}
                    alt={image.alt || image.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute bottom-0 left-0 p-4 md:p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-[#c8a248] text-[9px] uppercase tracking-widest mb-1">
                      {image.category}
                    </p>

                    <h3 className="text-white font-serif text-lg">
                      {image.title}
                    </h3>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <p className="text-center text-gray-500 py-20">
              No images available in this category.
            </p>
          )}
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-black/95 flex items-center justify-center p-5 md:p-12"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute top-5 right-5 text-white hover:text-[#c8a248] transition-colors"
            >
              <X size={27} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showImage(-1);
              }}
              aria-label="Previous image"
              className="absolute left-2 md:left-8 text-white hover:text-[#c8a248] transition-colors"
            >
              <ChevronLeft size={32} />
            </button>

            <motion.div
              key={selectedImage.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center max-w-6xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt || selectedImage.title}
                className="max-w-full max-h-[78vh] object-contain"
              />

              <div className="flex justify-between items-center w-full max-w-5xl mt-5">
                <div>
                  <p className="text-[#c8a248] text-[9px] uppercase tracking-widest mb-1">
                    {selectedImage.category}
                  </p>

                  <h3 className="text-white font-serif text-xl">
                    {selectedImage.title}
                  </h3>
                </div>

                <p className="text-white/50 text-xs">
                  {currentIndex + 1} / {filteredImages.length}
                </p>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showImage(1);
              }}
              aria-label="Next image"
              className="absolute right-2 md:right-8 text-white hover:text-[#c8a248] transition-colors"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
};

export default GalleryPage;
