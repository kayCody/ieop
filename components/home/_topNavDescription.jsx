import React from 'react'

export default function _topNavDescription() {
  return (
    <section className='py-1 bg-[#1f1b1b] text-[#a5a5a5] text-[10px]'>
      <div className='container mx-auto px-[1svh]'>
        <div className='flex gap-1.5 items-center p-2 text-xs'>
          <i className="fi fi-rr-lightbulb-on text-orange-300 text-xl"></i>
          <strong className='flex gap-x-4 text-xs items-center'>This page contains post covid-19 information, and uses cookies to know your users experienceses are like with the website!<span className='text-orange-400 hover:text-orange-600 mr-5 underline text-[8px]'><a href="#"> Find out more</a></span></strong>
        </div>
      </div>
    </section>
  )
}