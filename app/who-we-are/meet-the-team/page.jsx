'use client';
import React from 'react';
import { pattern } from '@/public';

export default function MeetTheTeamPage() {
  const teamMembers = [
    {
      id: 1,
      name: 'Stephenson Anane Boateng',
      role: 'Chief Executive Officer & Founder',
      bio: 'Provides strategic leadership and direction for the programme, ensuring innovation, sustainability, and institutional growth.',
    },
    {
      id: 2,
      name: 'Ophelia Yaa Asantewaa',
      role: 'Chief Technology Officer',
      bio: 'Leads technical strategy and digital innovation, ensuring the programme remains aligned with modern technological standards.',
    },
    {
      id: 3,
      name: 'Emily Johnson',
      role: 'Head of Marketing & Communications',
      bio: 'Oversees brand positioning, outreach, and stakeholder engagement to strengthen programme visibility and impact.',
    },
    {
      id: 4,
      name: 'Michael Brown',
      role: 'Lead Design & Experience',
      bio: 'Responsible for user experience, visual communication, and ensuring clarity across all digital platforms.',
    },
  ];

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div
        className="relative py-28"
        style={{
          backgroundImage: `url(${pattern.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm"></div>

        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
            Our Leadership & Team
          </h1>
          <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated professionals guiding the Intensive Educational Opportunity
            Programme towards excellence in technical education and skills development.
          </p>
        </div>
      </div>

      {/* Team Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl border shadow-sm hover:shadow-md transition-all duration-300 p-8 text-center"
            >
              {/* Avatar Placeholder */}
              <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-orange-50 flex items-center justify-center border">
                <span className="text-3xl font-semibold text-orange-600">
                  {member.name.charAt(0)}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-gray-900">
                {member.name}
              </h3>

              <p className="mt-1 text-sm font-medium text-orange-600">
                {member.role}
              </p>

              <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-semibold mb-4">
            Partner With Our Team
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Interested in collaboration, partnerships, or learning more about our work?
            Get in touch with us to explore opportunities.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-orange-600 hover:bg-orange-700 transition font-semibold shadow-lg"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}
