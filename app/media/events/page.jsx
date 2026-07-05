import React from 'react'
import { pattern } from '@/public'
import Image from 'next/image'


export default function page() {
  return (
    <section>
      <div className=""style={{ backgroundImage: `url(${pattern.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container mx-auto px-[1svh]">
          <div className="flex flex-col items-center justify-center py-10 text-black">
            <h1 className="text-4xl font-bold text-center">Events</h1>
          </div>
        </div>
      </div>
      <div className='container mx-auto px-[1svh] py-10'>
        <div className='py-8'>
          <h1 className='text-4xl font-bold mb-4 text-gray-800'>Upcoming Events</h1>
          <p className='text-lg text-gray-600'>Stay tuned for our upcoming events designed to help you level up your skills, connect with experts, and explore new ideas. Whether you're looking to grow professionally or just curious to learn, there's something for everyone!</p>
        </div>
      </div>
        <div className=''>
          <div className='space-y-4 pb-4'>
            <div className='grid grid-col-1 lg:grid-cols-3 justify-center items-center gap-12 p-8'>
              <div className='bg-white hover:shadow-lg hover:rounded-lg border border-black p-2 overflow-hidden transform transition duration-300 hover:scale-105 relative'>
                <div className='absolute top-0 left-0 '>
                  <div className='bg-orange-400 text-white flex justify-center items-center p-5 bg-opacity shadow-2xl' width={40} height={20}>
                    <div className='bg-opacity-50'>
                      <h1 className='font-bold'>Upcoming</h1>
                    </div>
                  </div>
                </div>
                <img src="https://via.placeholder.com/300x200" alt="Event" className="w-full h-48 object-cover"/>
                <div className="p-4 w-full">
                  <h3 className="text-xl font-semibold text-gray-800">Event Title</h3>
                  <p className="text-gray-600 mt-2 w-auto">Event description goes here. This is a brief overview of the event.</p>
                  <p className="text-gray-400 mt-2">Date: 2025/01/01</p>
                  <p className="text-gray-400">Time: 10:00 AM</p>
                  <p className="text-gray-400">Venue: Event Venue</p>
                  <a href="#" className="text-orange-600 font-semibold mt-4 inline-block">Check it out & Book →</a>
                </div>
              </div>
            </div>
          </div>
          </div>
    </section>
  )
}
