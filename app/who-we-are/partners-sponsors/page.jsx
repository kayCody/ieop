'use client';
import React from 'react';
import { pattern } from '@/public';

export default function PartnersAndSponsorsPage() {
  return (
    <section className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div
        className="relative py-24"
        style={{
          backgroundImage: `url(${pattern.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm"></div>

        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Trusted Partners
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            These organisations share our commitment to empowering individuals
            and strengthening communities through collaboration.
          </p>
        </div>
      </div>

      {/* Partners Section */}
      <div className="container mx-auto px-6 py-20">

        {/* Logos Grid (Placeholder Ready) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center">
          {[1, 2, 3, 4, 5].map((item) => (
            <div
              key={item}
              className="flex items-center justify-center h-28 bg-white border rounded-xl shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-400 font-medium">
                Partner Logo
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Sponsorship CTA */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Become a Partner or Sponsor
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Join us in creating meaningful impact. Partner with us to support
            education, innovation, and long-term development initiatives.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-orange-600 hover:bg-orange-700 transition font-semibold shadow-lg"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
