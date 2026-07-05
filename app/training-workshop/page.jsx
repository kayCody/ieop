'use client';
import React from 'react';
import { pattern } from '@/public';
import { UpcomingWorkshops } from '@/utils/data';
import Image from 'next/image';
import Link from 'next/link';

export default function TrainingWorkshopPage() {
  return (
    <section className="bg-gray-50">
      {/* Hero Section */}
      <div
        className="relative py-24 bg-gradient-to-b from-orange-50 via-orange-100 to-orange-50"
        style={{
          backgroundImage: `url(${pattern.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-orange-600 drop-shadow-md">
            Training & Workshops
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            Empower your skills with our professional workshops, designed to connect you with experts and innovative ideas.
          </p>
        </div>
      </div>

      {/* Upcoming Workshops Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Upcoming Workshops</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay tuned for our upcoming workshops designed to help you level up your skills, connect with experts, and explore new ideas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {UpcomingWorkshops && UpcomingWorkshops.length > 0 ? (
            UpcomingWorkshops.map((workshop, index) => (
              <div
                key={index}
                className="relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              >
                {/* Status Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-orange-400 to-orange-500 text-white font-semibold px-4 py-2 rounded-full text-sm shadow-md z-10">
                  {workshop.status}
                </div>

                {/* Workshop Image */}
                <div className="w-full h-56 relative">
                  <Image
                    src={workshop.image}
                    alt={workshop.title}
                    fill
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Workshop Info */}
                <div className="p-6">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-2">{workshop.title}</h3>
                  <p className="text-gray-600 mb-4">{workshop.description}</p>
                  <div className="text-gray-500 text-sm space-y-1 mb-4">
                    <p><span className="font-medium">Date:</span> {workshop.date}</p>
                    <p><span className="font-medium">Time:</span> {workshop.time}</p>
                    <p><span className="font-medium">Venue:</span> {workshop.venue}</p>
                  </div>
                  <Link
                    href={workshop.link}
                    className="inline-block bg-orange-500 text-white font-semibold px-6 py-3 rounded-lg shadow hover:bg-orange-600 transition duration-300"
                  >
                    Check it out & Book →
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600 col-span-full">No workshops found.</p>
          )}
        </div>
      </div>
    </section>
  );
}
