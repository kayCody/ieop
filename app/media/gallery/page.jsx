'use client';

import React, { useState, useEffect } from 'react';
import { pattern } from '@/public';
import Image from 'next/image';
import { GalleryImages } from '@/utils/data';

export default function Page() {

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeAlbum, setActiveAlbum] = useState(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const categories = ["All", ...new Set(GalleryImages.map(img => img.category))];

  const filteredImages =
    selectedCategory === "All"
      ? GalleryImages
      : GalleryImages.filter(img => img.category === selectedCategory);

  const albumImages = activeAlbum
    ? GalleryImages.filter(img => img.category === activeAlbum)
    : [];

  /* Keyboard navigation */
  useEffect(() => {
    const handleKey = (e) => {
      if (!viewerOpen) return;

      if (e.key === "Escape") setViewerOpen(false);
      if (e.key === "ArrowRight")
        setCurrentIndex(i => (i + 1) % albumImages.length);
      if (e.key === "ArrowLeft")
        setCurrentIndex(i => (i - 1 + albumImages.length) % albumImages.length);
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [viewerOpen, albumImages.length]);

  return (
    <section className="relative">
      {/* Header */}
      <div
        style={{
          backgroundImage: `url(${pattern.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-[1svh]">
          <div className="flex flex-col items-center justify-center py-10 text-black">
            <h1 className="text-4xl font-bold text-center">Gallery</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Label tag */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          <p className="text-lg sm:text-xl max-w-2xl text-center">
            Explore our vibrant gallery showcasing stunning visuals from our latest projects and events.
          </p>
        </div>

        {/* Gallery grid (albums preview) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredImages.map(image => (
            <div
              key={image.id}
              className="relative overflow-hidden rounded-lg shadow-md hover:shadow-lg cursor-pointer"
              onClick={() => setActiveAlbum(image.category)}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                className="object-cover w-full h-60 hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-2">
                <h1 className="text-white uppercase text-sm">
                  {image.category}
                </h1>
              </div>
            </div>
          ))}
        </div>

        {/* Album modal */}
        {activeAlbum && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
            <div className="relative bg-white max-w-5xl w-full rounded-lg p-6 max-h-[90vh] overflow-y-auto">

              <button
                onClick={() => setActiveAlbum(null)}
                className="absolute top-4 right-4 text-xl font-bold"
              >
                ✕
              </button>

              <h2 className="text-2xl font-bold mb-6 uppercase text-center">
                {activeAlbum}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {albumImages.map((img, index) => (
                  <div key={img.id} className="overflow-hidden rounded-lg">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={600}
                      height={400}
                      className="object-cover w-full h-48 hover:scale-105 transition-transform cursor-pointer"
                      onClick={() => {
                        setCurrentIndex(index);
                        setViewerOpen(true);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Fullscreen slideshow */}
        {viewerOpen && (
          <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center">

            <button
              onClick={() => setViewerOpen(false)}
              className="absolute top-6 right-6 text-white text-3xl font-bold"
            >
              ✕
            </button>

            <button
              onClick={() =>
                setCurrentIndex(
                  (currentIndex - 1 + albumImages.length) % albumImages.length
                )
              }
              className="absolute left-4 text-white text-4xl px-4"
            >
              ‹
            </button>

            <Image
              src={albumImages[currentIndex].src}
              alt={albumImages[currentIndex].alt}
              width={1400}
              height={900}
              className="object-contain max-h-[90vh] w-auto"
            />

            <button
              onClick={() =>
                setCurrentIndex((currentIndex + 1) % albumImages.length)
              }
              className="absolute right-4 text-white text-4xl px-4"
            >
              ›
            </button>

            <p className="absolute bottom-6 text-white text-sm text-center max-w-xl">
              {albumImages[currentIndex].alt}
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
