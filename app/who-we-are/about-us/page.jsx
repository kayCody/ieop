'use client';
import React, { useState } from 'react';
import { pattern } from '@/public';

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'Overview' },
    { id: 'mission', label: 'Mission' },
    { id: 'vision', label: 'Vision' },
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
            About IEOP
          </h1>
          <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            The Intensive Educational Opportunity Programme is committed to empowering
            artisans and tradesmen through structured, modern, and practical technical education.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3">
          <div className="sticky top-24 bg-white rounded-2xl shadow-sm border p-4">
            <nav className="flex flex-col">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left px-5 py-4 rounded-xl font-medium transition-all
                    ${
                      activeTab === tab.id
                        ? 'bg-orange-50 text-orange-600 border-l-4 border-orange-500'
                        : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9 space-y-10">
          {/* ABOUT */}
          {activeTab === 'about' && (
            <section className="bg-white rounded-2xl shadow-sm border p-10">
              <h2 className="text-3xl font-semibold text-gray-900 mb-6">
                Programme Overview
              </h2>

              <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
                <p>
                  <strong className="text-gray-900">
                    The Intensive Educational Opportunity Programme (IEOP)
                  </strong>{' '}
                  is a specialised initiative affiliated with the Ghana TVET Service,
                  designed to upgrade the technical capacity of artisans and in-service
                  tradesmen across the construction and mechanical industries.
                </p>

                <p>
                  IEOP delivers structured practical training, short courses, workshops,
                  and seminars that focus on modern construction methods, mechanical
                  technologies, productivity improvement, and professional ethics.
                </p>

                <p>
                  Through industry–professional linkages, the programme supports quality
                  assurance, reduces construction malpractices, and contributes to national
                  socio-economic development.
                </p>
              </div>

              {/* Objectives */}
              <div className="mt-12">
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Core Objectives
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    'Upgrade technical skills of artisans and tradesmen',
                    'Introduce modern construction and mechanical practices',
                    'Improve productivity, quality control, and professionalism',
                    'Promote entrepreneurship and teamwork',
                    'Link artisans with industry professionals',
                    'Support compliance with planning and development regulations',
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-4 bg-gray-50 rounded-xl p-5 border"
                    >
                      <span className="w-2 h-2 mt-2 bg-orange-500 rounded-full"></span>
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* MISSION */}
          {activeTab === 'mission' && (
            <section className="bg-white rounded-2xl shadow-sm border p-10">
              <h2 className="text-3xl font-semibold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To deliver high-quality, practical, and industry-relevant technical
                education that enhances the productivity, professionalism, and economic
                empowerment of artisans and tradesmen across Ghana.
              </p>
            </section>
          )}

          {/* VISION */}
          {activeTab === 'vision' && (
            <section className="bg-white rounded-2xl shadow-sm border p-10">
              <h2 className="text-3xl font-semibold text-gray-900 mb-6">
                Our Vision
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                To become a leading technical capacity-building programme producing
                highly skilled artisans equipped with modern construction and mechanical
                expertise, contributing to sustainable national development.
              </p>
            </section>
          )}
        </main>
      </div>
    </section>
  );
}
