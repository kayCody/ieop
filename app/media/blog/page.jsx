import React from 'react'
import Image from 'next/image'
import { pattern } from '@/public'


export default function page() {
  return (
    <section className=''>
      <div className=""style={{ backgroundImage: `url(${pattern.src})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div className="container mx-auto px-[1svh]">
          <div className="flex flex-col items-center justify-center py-10 text-black">
            <h1 className="text-4xl font-bold text-center">Blog</h1>
          </div>
        </div>
      </div>
      <div className=''></div>
    </section>
  )
}
