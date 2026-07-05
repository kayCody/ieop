'use client'
import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { logo } from '@/public'
import { NavLinks } from '@/utils/data'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-orange-400 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-[85px]">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3">
            <Image src={logo} alt="logo" width={45} height={45} priority />
            <div className="leading-tight">
              <h1 className="text-sm lg:text-lg font-bold text-amber-500">
                INTENSIVE
              </h1>
              <h2 className="text-[10px] font-semibold">
                EDUCATIONAL OPPORTUNITY PROGRAMME
              </h2>
              <div className="border-b-2 border-amber-500 w-10 my-1"></div>
              <small className="text-[10px] text-gray-600 hidden lg:block">
                In collaboration with Ghana TVET Service
              </small>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-6">
            {NavLinks.map((link, index) => (
              <div key={index} className="relative group">
                <Link
                  href={link.link}
                  className="font-medium text-gray-700 hover:text-orange-500 transition"
                >
                  {link.title}
                </Link>

                {/* DROPDOWN */}
                {link.subLinks && (
                  <div className="absolute top-full left-0 mt-3 w-52 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    {link.subLinks.map((sub, i) => (
                      <Link
                        key={i}
                        href={sub.link}
                        className="block px-4 py-2 text-sm hover:bg-orange-50 hover:text-orange-500 transition"
                      >
                        {sub.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* ICONS */}
            <div className="flex items-center gap-3 border-l pl-4">
              <button className="nav_btn">
                <i className="fi fi-br-search"></i>
              </button>
              <button className="nav_btn">
                <i className="fi fi-ss-user"></i>
              </button>
            </div>
          </nav>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden text-2xl focus:outline-none"
          >
            <i className={`fi ${open ? 'fi-br-cross' : 'fi-rr-menu-burger'}`}></i>
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`lg:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6 space-y-6">
          {NavLinks.map((link, index) => (
            <div key={index}>
              <Link
                href={link.link}
                onClick={() => setOpen(false)}
                className="block text-lg font-semibold text-gray-800 hover:text-orange-500"
              >
                {link.title}
              </Link>

              {link.subLinks && (
                <div className="ml-4 mt-2 space-y-2">
                  {link.subLinks.map((sub, i) => (
                    <Link
                      key={i}
                      href={sub.link}
                      onClick={() => setOpen(false)}
                      className="block text-sm text-gray-600 hover:text-orange-400"
                    >
                      {sub.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* MOBILE ACTIONS */}
          <div className="flex gap-4 pt-6 border-t">
            <button className="flex-1 bg-orange-400 text-white py-2 rounded-md">
              Login
            </button>
            <button className="flex-1 border border-orange-400 text-orange-400 py-2 rounded-md">
              Search
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
