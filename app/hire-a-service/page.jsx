'use client';
import React from 'react';
import Image from 'next/image';
import { pattern } from '@/public';

export default function HireServicePage() {
  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Build responsive, high-performance websites tailored to your business needs using the latest technologies.',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 2,
      title: 'Mobile App Development',
      description: 'Create intuitive and engaging mobile applications for iOS and Android to reach your audience on the go.',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 3,
      title: 'UI/UX Design',
      description: 'Design user-friendly interfaces and seamless experiences that captivate and retain your customers.',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 4,
      title: 'Cloud Solutions',
      description: 'Leverage scalable cloud infrastructure to optimize your operations and enhance data security.',
      icon: 'https://via.placeholder.com/100',
    },
  ];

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
          <h1 className="text-5xl md:text-6xl font-extrabold text-orange-600 drop-shadow-md mb-4">
            Hire a Service
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto">
            Discover our range of professional services designed to help your business thrive. Let’s bring your vision to life!
          </p>
        </div>
      </div>

      {/* Services Section */}
      <div className="container mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-gray-800">
          Our Services
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-lg p-8 text-center transform transition-all duration-500 hover:scale-105 hover:shadow-2xl"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden bg-orange-50 flex items-center justify-center">
                {/* <Image
                  src={service.icon}
                  alt={service.title}
                  width={80}
                  height={80}
                  className="object-contain"
                /> */}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              <a
                href="#"
                className="inline-block text-orange-600 font-semibold hover:text-orange-800 transition duration-300"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-orange-600 to-black py-20">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Get Our Artisan Service App</h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Download our app to easily hire artisans and track services from anywhere. Available on Google Play Store and App Store.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="https://play.google.com/store/apps/details?id=yourapp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-orange-600 font-semibold px-6 py-3 rounded-full shadow hover:scale-105 transition transform duration-300"
            >
              <Image src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" width={24} height={24} className="mr-3" alt="Google Play"/>
              Google Play
            </a>
            <a
              href="https://apps.apple.com/app/yourapp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-orange-600 font-semibold px-6 py-3 rounded-full shadow hover:scale-105 transition transform duration-300"
            >
              <Image src="https://upload.wikimedia.org/wikipedia/commons/6/67/App_Store_(iOS).svg" width={24} height={24} className="mr-3" alt="App Store"/>
              App Store
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
