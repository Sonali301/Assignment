"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home", hasDropdown: false },
    { name: "Stats", href: "#stats", hasDropdown: false },
    { name: "Clients", href: "#clients", hasDropdown: false },
    { name: "Accredian Edge", href: "#accredianEdge", hasDropdown: false },
    { name: "CAT", href: "#cat", hasDropdown: false },
    { name: "How It Works", href: "#howItWorks", hasDropdown: false },
    { name: "FAQs", href: "#faqs", hasDropdown: false },
    { name: "Testimonials", href: "#testimonials", hasDropdown: false },
  ];

  return (
    <header className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-blue-700 tracking-tight">
              accredian
              <span className="text-xs font-semibold uppercase ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">
                Enterprise
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-blue-600 font-medium flex items-center transition-colors text-sm"
              >
                {link.name}
                {link.hasDropdown && <ChevronDown className="w-4 h-4 ml-1" />}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons (Desktop) */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="#login"
              className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
            >
              Log In
            </Link>
            <Link
              href="#book-demo"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium transition-colors shadow-sm shadow-blue-200"
            >
              Book a Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full">
          <div className="px-4 pt-2 pb-6 space-y-1 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-gray-100 space-y-3">
              <Link
                href="#login"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600"
              >
                Log In
              </Link>
              <Link
                href="#book-demo"
                onClick={() => setIsOpen(false)}
                className="block w-full text-center px-4 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-blue-600 hover:bg-blue-700"
              >
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
