import React from 'react'
import Link from 'next/link'

export default function WebFooter() {
  return (
    <footer className="bg-[#1f1b1b] text-gray-300">
      <div className="max-w-7xl mx-auto px-4">

        {/* TOP FOOTER */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 py-16">

          {/* BRAND */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">IEOP – Ghana</h2>
            <p className="text-sm leading-relaxed text-gray-400">
              Intensive Educational Opportunity Programme (IEOP Ghana) is
              committed to delivering high-quality training, workshops, and
              professional development programmes that meet international
              standards.
            </p>

            {/* SOCIALS */}
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-orange-400 transition">
                <i className="fi fi-brands-facebook"></i>
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <i className="fi fi-brands-linkedin"></i>
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <i className="fi fi-brands-twitter"></i>
              </a>
              <a href="#" className="hover:text-orange-400 transition">
                <i className="fi fi-brands-instagram"></i>
              </a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about-us" className="hover:text-orange-400">About Us</Link></li>
              <li><Link href="/training-workshop" className="hover:text-orange-400">Training & Workshops</Link></li>
              <li><Link href="/hire-a-service" className="hover:text-orange-400">Hire a Service</Link></li>
              <li><Link href="/media" className="hover:text-orange-400">Media</Link></li>
              <li><Link href="/contact-us" className="hover:text-orange-400">Contact Us</Link></li>
            </ul>
          </div>

          {/* PROGRAMMES */}
          <div>
            <h3 className="text-white font-semibold mb-4">Programmes</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-orange-400">Technical Skills Training</Link></li>
              <li><Link href="#" className="hover:text-orange-400">Professional Certification</Link></li>
              <li><Link href="#" className="hover:text-orange-400">Workshops & Seminars</Link></li>
              <li><Link href="#" className="hover:text-orange-400">In-Service Training</Link></li>
              <li><Link href="#" className="hover:text-orange-400">Youth Empowerment</Link></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <i className="fi fi-rs-marker mr-2"></i>
                Kumasi, Ashanti Region, Ghana
              </li>
              <li>
                <i className="fi fi-rs-phone-call mr-2"></i>
                +233 XX XXX XXXX
              </li>
              <li>
                <i className="fi fi-rs-envelope mr-2"></i>
                info@ieopghana.org
              </li>
            </ul>
          </div>

        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-700"></div>

        {/* BOTTOM FOOTER */}
        <div className="py-6 flex flex-col sm:flex-row justify-between items-center text-xs text-gray-400 gap-4">
          <p>
            © {new Date().getFullYear()} IEOP Ghana. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-orange-400">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-orange-400">
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
