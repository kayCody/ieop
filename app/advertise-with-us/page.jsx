import React from 'react';
import Image from 'next/image';
import { pattern } from '@/public';

export default function AdvertiseWithUsPage() {
  // Sample advertising packages data
  const adPackages = [
    {
      id: 1,
      title: 'Banner Ads',
      description: 'Promote your brand with eye-catching banner ads displayed prominently across our website.',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 2,
      title: 'Sponsored Content',
      description: 'Engage our audience with custom-sponsored articles or posts tailored to your message.',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 3,
      title: 'Social Media Promotion',
      description: 'Amplify your brand through targeted promotions on our social media channels.',
      icon: 'https://via.placeholder.com/100',
    },
    {
      id: 4,
      title: 'Newsletter Ads',
      description: 'Reach our subscribers directly with dedicated ads in our weekly newsletter.',
      icon: 'https://via.placeholder.com/100',
    },
  ];

  return (
    <section className=" bg-gray-50">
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
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">Advertise with Us</h1>
            <p className="text-lg sm:text-xl max-w-2xl">
              Reach a wide and engaged audience with our advertising solutions. Partner with us to elevate your brand visibility!
            </p>
          </div>
        </div>
      </div>

      {/* Advertising Packages Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold mb-8 text-center">Our Advertising Options</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {adPackages.map((adPackage) => (
            <div
              key={adPackage.id}
              className="bg-white rounded-lg shadow-lg p-6 text-center transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <Image
                src={pattern}
                alt={adPackage.title}
                width={100}
                height={100}
                className="mx-auto mb-4"
              />
              <h3 className="text-xl font-semibold mb-2">{adPackage.title}</h3>
              <p className="text-gray-600 mb-4">{adPackage.description}</p>
              <a
                href="#"
                className="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gray-100 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-semibold mb-4">Ready to Advertise?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Get in touch with our team to discuss advertising opportunities and find the perfect solution for your brand.
          </p>
          <a
            href="/contact"
            className="inline-block bg-indigo-600 text-white py-3 px-8 rounded-md hover:bg-indigo-700 transition duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}