'use client'

import Link from 'next/link'
import { useState } from 'react'
import { navLinks } from '../lib/data'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center h-14 gap-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg text-gray-900 mr-4 shrink-0">
            <span className="flex items-center justify-center w-7 h-7 bg-brand rounded-md">
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4">
                <path d="M4 7l6 6 6-6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            Excel-bro
          </Link>

          {/* Desktop nav links */}
          <nav className="text-lg hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="nav-link">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className=" ml-auto flex items-center gap-2">
            <Link href="/cart" className="hidden sm:flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 px-2 py-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </Link>
            <Link href="/login" className="btn-outline hidden sm:inline-flex">ចូល</Link>
            <Link href="/training" className="btn-primary">បណ្តុះបណ្តាល</Link>

            {/* Mobile hamburger */}
            <button
              className="md:hidden ml-1 p-1.5 rounded-md text-gray-600 hover:bg-gray-100"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <nav className="md:hidden border-t border-gray-100 py-2 pb-3 flex flex-col gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link block"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-2 px-2">
              <Link href="/login" className="btn-outline flex-1 text-center">ចូល</Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
