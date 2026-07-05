import React from 'react'
import { UpcomingWorkshops, carouselSettings, Courses } from '@/utils/data'

export default function page({params}) {
  const {id} = params;
  const UpcomingWorkshops = UpcomingWorkshops.find((w) => w.id === id);

  if (!UpcomingWorkshops) {
    return notFound(); // If no workshop found, show 404
  }
  return (
    <section className=''>
      <div className="max-w-3xl mx-auto py-10">
        <h1 className="text-4xl font-bold mb-6">{UpcomingWorkshops.title}</h1>
        <p>Details about the workshop will go here...</p>
      </div>
    </section>
  )
}
