import React from 'react'
import Image from 'next/image'
import { maintenance } from '@/public'
export default function Maintenance() {
  return (
    <section className='bg-gray-100'>
      <div className=' flex items-center justify-center'>
        <div className='text-center flex flex-col justify-center items-center'>
          <Image src={maintenance} alt='maintenace logo' width={950} height={950} />
          <div className='text-3xl font-bold'>
            <h1 className='font-bold'>Site is under maintenance</h1>
            <p className='text-sm'>We are currently working on the site. Please check back later.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
