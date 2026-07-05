'use client';
import React from 'react';
import Image from 'next/image';
import { pattern } from '@/public';

export default function NewsPage() {
  const newsArticles = [
    {
      id: 1,
      title: 'Introducing Our Latest Product Innovation',
      excerpt:
        'We’re thrilled to announce the launch of our groundbreaking product, designed to revolutionize the industry with cutting-edge technology.',
      date: 'May 5, 2025',
      image: 'https://via.placeholder.com/800x500',
      featured: true,
    },
    {
      id: 2,
      title: 'Company Expands to New Markets',
      excerpt:
        'Our team is excited to share that we’ve expanded operations into three new regions, bringing our services closer to customers worldwide.',
      date: 'April 28, 2025',
      image: 'https://via.placeholder.com/600x400',
    },
    {
      id: 3,
      title: 'Awarded Best Workplace of 2025',
      excerpt:
        'We’re honored to be recognized as one of the top workplaces, reflecting our commitment to fostering a positive and inclusive culture.',
      date: 'April 15, 2025',
      image: 'https://via.placeholder.com/600x400',
    },
    {
      id: 4,
      title: 'Sustainability Goals Achieved Ahead of Schedule',
      excerpt:
        'Our dedication to the environment has paid off, as we’ve met our 2030 sustainability targets five years early.',
      date: 'April 10, 2025',
      image: 'https://via.placeholder.com/600x400',
    },
  ];

  const featuredArticle = newsArticles.find(a => a.featured);
  const otherArticles = newsArticles.filter(a => !a.featured);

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
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />
        <div className="relative container mx-auto px-6 text-center">
          <span className="uppercase tracking-widest text-sm text-orange-600 font-semibold">
            News & Updates
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mt-3">
            Latest News
          </h1>
          <p className="mt-5 text-lg text-gray-600 max-w-3xl mx-auto">
            Stay informed with official announcements, achievements, and stories
            from our organisation.
          </p>
        </div>
      </div>

      {/* Featured Article */}
      {featuredArticle && (
        <div className="container mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="relative h-80 lg:h-full">
              <Image
                src={pattern}
                alt={featuredArticle.title}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-10">
              <p className="text-sm text-gray-500 mb-3">
                {featuredArticle.date}
              </p>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {featuredArticle.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {featuredArticle.excerpt}
              </p>
              <a
                href="#"
                className="inline-flex items-center font-semibold text-orange-600 hover:text-orange-700 transition"
              >
                Read full story →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* News Grid */}
      <div className="container mx-auto px-6 pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {otherArticles.map(article => (
            <article
              key={article.id}
              className="bg-white rounded-2xl border shadow-sm hover:shadow-lg transition overflow-hidden"
            >
              <div className="relative h-52">
                <Image
                  src={pattern}
                  alt={article.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-2">
                  {article.date}
                </p>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {article.title}
                </h3>
                <p className="text-gray-600 mb-5 leading-relaxed">
                  {article.excerpt}
                </p>
                <a
                  href="#"
                  className="font-semibold text-indigo-600 hover:text-indigo-700 transition"
                >
                  Read more →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Newsletter CTA */}
      <div className="bg-gray-900 py-20">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl font-semibold mb-4">
            Stay Informed
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Subscribe to receive our latest news, announcements, and insights
            directly in your inbox.
          </p>

          <div className="max-w-md mx-auto flex bg-white rounded-full overflow-hidden shadow-lg">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 text-gray-800 focus:outline-none"
            />
            <button className="bg-orange-600 hover:bg-orange-700 px-8 font-semibold transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
