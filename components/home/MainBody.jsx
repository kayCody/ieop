'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useState, useEffect } from 'react'

import { NewGen, PAX, MTN, DBS, construction, mechanics, pattern } from '@/public'
import { UpcomingWorkshops, carouselSettings, Courses } from '@/utils/data'

const slides = [
  {
    tag: '(SKILLED AND UNSKILLED) / INSERVICE WORKERS',
    title: 'Ready to become the best you?',
    subtitle: 'Find a training programme / course / workshop to help grow your skills and advance your career.',
  },
  {
    tag: 'PROFESSIONAL CERTIFICATIONS',
    title: 'Upgrade Your Career Path',
    subtitle: 'Industry-recognised certifications tailored for your growth.',
  },
  {
    tag: 'HANDS-ON WORKSHOPS',
    title: 'Learn by Doing',
    subtitle: 'Practical sessions led by experienced professionals.',
  },
  {
    tag: 'CAREER DEVELOPMENT',
    title: 'Build Skills That Matter',
    subtitle: 'Get equipped with modern, in-demand skills.',
  },
  {
    tag: 'COMMUNITY LEARNING',
    title: 'Grow With Others',
    subtitle: 'Collaborate, learn, and succeed together.',
  },
]



export default function MainBody() {
  
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className='space-y-10 relative'>
      
      <section className="_top_carousel-section overflow-hidden">
        {/* TOP CAROUSEL */}
        <div className="container mx-auto lg:px-[1vh] lg:py-[5svh] relative">
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ease-in-out ${
                index === activeSlide
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 absolute inset-0 translate-x-10'
              }`}
            >
              <div className="lg:space-y-4 p-4">
                <p className="font-bold text-sm w-[60svh] truncate">
                  {slide.tag}
                </p>

                <p className="lg:text-6xl text-4xl font-bold text-orange-400">
                  {slide.title}
                </p>

                <p className="truncate text-orange-400 text-2xl font-bold">
                  {slide.subtitle}
                </p>

                <p className="lg:text-lg text-gray-700 py-2">
                  Our training programmes are designed to help you develop the
                  skills you need to succeed in your field. Whether you are
                  looking to improve your technical skills or learn new skills
                  to advance your career, we have a training programme that is
                  right for you.
                </p>

                <div className="p-4 flex gap-5">
                  <Link
                    href="/who-we-are/about-us"
                    className="border border-orange-400 text-orange-400 px-4 py-2 rounded-md hover:bg-orange-200"
                  >
                    Read more
                  </Link>

                  <Link
                    href="/who-we-are/account"
                    className="bg-orange-400 text-white px-4 py-2 rounded-md hover:bg-orange-300"
                  >
                    Join for Free
                  </Link>
                </div>
              </div>
            </div>
          ))}

          {/* DOTS */}
          <div className="flex gap-2 justify-center mt-6">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`w-3 h-3 rounded-full ${
                  activeSlide === i ? 'bg-orange-400' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="bg-orange-400 py-4 text-white">
          <div className="text-center">
            <h1 className="text-3xl font-bold">
              Master New Skill with our Expert-Led Training
            </h1>
            <p>Join our hands-on workshops and take your career to the next level</p>
          </div>

          <div className="flex flex-col justify-center items-center mt-3">
            <button
              type="button"
              className="rounded-full text-orange-400 bg-white p-5 hover:bg-orange-200 font-bold"
              onClick={() =>
                document
                  .getElementById('training')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Check our Training & Workshop Section
            </button>
            <i className="fi fi-sr-angle-small-down text-4xl font-bold"></i>
          </div>
        </div>
      </section>


      {/* _about_us_section */}
      <section className="relative py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">

          {/* CONTENT CARD */}
          <div className="relative bg-gray-50 rounded-3xl px-6 py-16 sm:px-16 shadow-sm border border-gray-100">
            
            {/* ACCENT LINE */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-orange-400 rounded-full"></div>

            <div className="flex flex-col items-center text-center space-y-6">

              {/* BADGE */}
              <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold tracking-wide">
                About IEOP Ghana
              </span>

              {/* TITLE */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 leading-tight max-w-4xl">
                An Educational Centre of the Highest Quality That Meets International Standards
              </h1>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-base sm:text-lg max-w-3xl leading-relaxed">
                Excellence in education is our foundation. IEOP Ghana is an independent,
                co-educational institution committed to delivering internationally
                recognised standards through structured learning, inquiry, creativity,
                and innovation — empowering learners for global success.
              </p>

              {/* CTA */}
              <Link
                href="/about-us"
                className="group inline-flex items-center gap-3 border border-orange-400 text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-400 hover:text-white transition-all duration-300"
              >
                Learn More About IEOP Ghana
                <i className="fi fi-ts-angle-small-right text-xl group-hover:translate-x-1 transition-transform"></i>
              </Link>

            </div>
          </div>
        </div>
      </section>

      
      {/* _Courses_section */}
      <section className=''>
        <div className='container mx-auto lg:px-[1svh] py-8 rounded-lg bg-orange-100'>
          <div className='space-y-5'>
            <div className='text-center'>
              <h1 className='font-bold text-orange-300 text-3xl'>Courses/Programme offered</h1>
              <p className=''>IEOP is currently focused on the follwing programmes/course which is geared towards details and hands-on practical for its participants and holds alot of benefits</p>
            </div>

            <div className='flex flex-col lg:flex-row justify-center items-center gap-8 px-8'>
              {Courses && Courses.length > 0 ? (
                Courses.slice(0, 2).map((course, index)=>
                  <div key={index} className='bg-white hover:shadow-lg hover:rounded-lg w-[60svh] lg:w-[40svh] overflow-hidden transform transition duration-300 hover:scale-105 relative'>
                    <div className=''>
                      <Image src={course.image} alt={course.title} width={300} height={200} className="w-full h-48 object-cover"/>
                      <div className="p-4 w-full">
                        <h3 className="text-xl font-semibold text-gray-800">{course.title}</h3>
                        <p className="text-gray-600 mt-2 w-auto">{course.description}</p>
                        <Link href={course.link} className="text-orange-600 font-semibold mt-4 inline-block">Read more →</Link>
                      </div>
                    </div>
                  </div>
                )
              ):(
                <p className="text-center text-gray-600">No data found</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* _upcoming_training_workshop_section */}
      <section
        id="training"
        className="relative bg-gray-50 py-16"
      >
        <div className="container mx-auto px-4 max-w-7xl">

          {/* SECTION HEADER */}
          <div className="text-center mb-12 space-y-3">
            <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold">
              Upcoming Events
            </span>
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Training & Workshops
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hands-on training sessions and expert-led workshops designed to
              upgrade your skills and accelerate your career.
            </p>
          </div>

          {/* CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {UpcomingWorkshops && UpcomingWorkshops.length > 0 ? (
              UpcomingWorkshops.slice(0, 3).map((workshop, index) => (
                <div
                  key={index}
                  className="group bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
                >
                  {/* IMAGE */}
                  <div className="relative">
                    <Image
                      src={workshop.image}
                      alt={workshop.title}
                      width={400}
                      height={250}
                      className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* STATUS BADGE */}
                    <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-md">
                      {workshop.status}
                    </span>
                  </div>

                  {/* CONTENT */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-gray-900">
                      {workshop.title}
                    </h3>

                    <p className="text-gray-600 text-sm line-clamp-3">
                      {workshop.description}
                    </p>

                    {/* META */}
                    <div className="space-y-1 text-sm text-gray-500">
                      <p><strong>Date:</strong> {workshop.date}</p>
                      <p><strong>Time:</strong> {workshop.time}</p>
                      <p><strong>Venue:</strong> {workshop.venue}</p>
                    </div>

                    {/* CTA */}
                    <Link
                      href={`/training-workshop/${workshop.id}`}
                      className="inline-flex items-center gap-2 text-orange-600 font-semibold hover:gap-3 transition-all"
                    >
                      View details & Book
                      <i className="fi fi-rs-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center col-span-full text-gray-500">
                No workshops available at the moment.
              </p>
            )}
          </div>

          {/* VIEW ALL */}
          <div className="flex justify-center mt-14">
            <Link
              href="#courses"
              className="inline-flex items-center gap-3 bg-orange-500 text-white px-8 py-4 rounded-full font-semibold shadow-md hover:bg-orange-400 transition"
            >
              View All Training & Workshops
              <i className="fi fi-rs-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>


      {/* _hire-a-service banner section */}
      <section className="relative py-20">
        <div className="container mx-auto px-4 max-w-7xl">
          
          {/* BACKGROUND CARD */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-black via-gray-900 to-black shadow-2xl">

            {/* GLOW ACCENT */}
            <div className="absolute -top-20 -right-20 w-72 h-72 bg-orange-500/30 blur-3xl rounded-full"></div>
            <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-orange-400/20 blur-3xl rounded-full"></div>

            {/* CONTENT */}
            <div className="relative z-10 px-6 py-20 sm:px-16 text-center space-y-6">
              
              {/* BADGE */}
              <span className="inline-block text-orange-400 border border-orange-400/40 px-5 py-1 rounded-full text-sm font-semibold tracking-wide">
                Skilled & Trusted Professionals
              </span>

              {/* TITLE */}
              <h2 className="text-white text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase leading-tight">
                Hire a <span className="text-orange-500">Service</span>
              </h2>

              {/* DESCRIPTION */}
              <p className="max-w-3xl mx-auto text-white/80 text-lg sm:text-xl leading-relaxed">
                Need reliable artisans or trained professionals? Browse a curated
                list of skilled experts with proven experience to get your job done
                efficiently and professionally.
              </p>

              {/* CTA */}
              <div className="flex justify-center pt-6">
                <Link
                  href="/advertise-with-us"
                  className="group inline-flex items-center gap-3 bg-orange-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:bg-orange-400 transition-all duration-300"
                >
                  Explore Services
                  <i className="fi fi-rs-arrow-right group-hover:translate-x-1 transition-transform"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* _partners_and_sponsorship_section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">

          {/* HEADER */}
          <div className="text-center mb-14 space-y-3">
            <span className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-sm font-semibold">
              Trusted By
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
              Our Partners & Sponsors
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We collaborate with respected organisations and industry leaders to
              deliver impactful training, services, and opportunities.
            </p>
          </div>

          {/* LOGO GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 items-center">
            
            {[MTN, NewGen, PAX, DBS].map((logo, index) => (
              <div
                key={index}
                className="group flex items-center justify-center p-6 bg-gray-50 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <Image
                  src={logo}
                  alt={`Partner ${index + 1}`}
                  width={180}
                  height={100}
                  className="object-contain grayscale group-hover:grayscale-0 transition duration-300"
                />
              </div>
            ))}

          </div>
        </div>
      </section>


      <section className='fixed right-[5svh] bottom-[5svh]'>
        <div className='flex gap-x-5 items-center justify-center'>
          <button className='hover:cursor-pointer text-4xl text-orange-400'><i className="fi fi-sr-arrow-circle-up"></i></button>
          <button className='hover:cursor-pointer text-4xl text-orange-400'><i className="fi fi-br-virtual-assistant"></i></button>
        </div>
      </section>
    </div>
  )
}
