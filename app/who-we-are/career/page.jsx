import React from 'react';
import Image from 'next/image';
import { pattern } from '@/public';

export default function CareerPage() {
  // Sample job openings data
  const jobOpenings = [
    {
      id: 1,
      title: 'Frontend Developer',
      description: 'Join our team to build responsive and user-friendly web applications using React and Next.js.',
      location: 'Remote',
      type: 'Full-Time',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 2,
      title: 'Backend Engineer',
      description: 'Develop scalable server-side solutions and APIs to power our innovative platforms.',
      location: 'San Francisco, CA',
      type: 'Full-Time',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 3,
      title: 'UI/UX Designer',
      description: 'Create intuitive and visually stunning designs to enhance user experiences across our products.',
      location: 'Remote',
      type: 'Part-Time',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 4,
      title: 'Marketing Specialist',
      description: 'Drive our brand’s growth through creative campaigns and strategic marketing initiatives.',
      location: 'New York, NY',
      type: 'Full-Time',
      icon: 'https://via.placeholder.com/100',
    },
  ];

  return (
    <section className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Pattern */}
      <div
        className="relative py-20"
        style={{
          backgroundImage: `url(${pattern.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center text-center text-black">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Careers</h1>
            <p className="text-lg sm:text-xl max-w-2xl">
              Join our dynamic team and help shape the future. Explore open positions and start your journey with us today!
            </p>
          </div>
        </div>
      </div>

      {/* Job Openings Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold mb-8 text-center">Open Positions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {jobOpenings.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-lg shadow-lg p-6 text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <Image
                src={pattern}
                alt={job.title}
                width={100}
                height={100}
                className="mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{job.title}</h3>
              <p className="text-gray-600 mb-2">{job.description}</p>
              <p className="text-sm text-gray-500 mb-1">Location: {job.location}</p>
              <p className="text-sm text-gray-500 mb-4">Type: {job.type}</p>
              <a
                href="#"
                className="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Apply Now →
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Why Join Us?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We offer a collaborative environment, competitive benefits, and opportunities for growth. Contact us to learn more about our culture and open roles.
          </p>
          <a
            href="/contact"
            className="inline-block bg-indigo-600 text-white py-3 px-8 rounded-md hover:bg-indigo-700 transition duration-300"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}