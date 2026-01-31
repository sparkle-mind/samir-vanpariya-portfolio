"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Journey", href: "#journey" },
    { name: "Skills", href: "#skills" },
    { name: "Tools", href: "#tools" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-4" : "py-6"
        }`}
    >
      <div
        className={`transition-all duration-500 ease-in-out px-4 sm:px-6 lg:px-8 ${scrolled
          ? "bg-black/80 backdrop-blur-2xl border border-white/10 rounded-full shadow-lg shadow-blue-900/10 w-[92%] max-w-7xl mx-auto"
          : "w-full max-w-7xl mx-auto bg-transparent border-transparent"
          }`}
      >
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0 w-[120px]">
            <Link href="/" className="text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity flex items-center gap-1 group">
              <span className="text-white group-hover:text-blue-400 transition-colors">
                <Image src="/images/logo-new.svg" alt="Logo" width={100} height={35} />
              </span>
              <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:animate-ping"></div>
            </Link>
          </div>

          {/* Desktop Nav - Centered */}
          <div className="hidden md:flex flex-1 justify-center">
            <div className="flex items-baseline space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] relative group"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Action Button - Right Aligned */}
          <div className="hidden md:flex w-[140px] justify-end">
            <Link href="#contact" className="relative px-6 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-bold tracking-wide transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(79,70,229,0.5)] group overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Hire Me
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 backdrop-blur-sm"></div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
            >
              <span className="sr-only">Open main menu</span>
              {!isOpen ? (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay & Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-[1000] transition-all duration-300 ease-in-out ${isOpen ? 'visible opacity-100' : 'invisible opacity-0'}`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        ></div>

        {/* Drawer (Left Side) */}
        <div
          className={`absolute top-0 left-0 w-[85%] max-w-[300px] h-full bg-[#0a0a0a] border-r border-white/10 shadow-2xl transform transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/5">
            <Link href="/" onClick={() => setIsOpen(false)} className="text-xl font-bold tracking-tighter flex items-center gap-1">
              <span className="text-white">DEV</span>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div>
            </Link>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="p-3 -mr-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors z-50"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Drawer Links */}
          <div className="flex flex-col p-4 space-y-2">
            {navLinks.map((link, idx) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="group flex items-center justify-between px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200"
                style={{ transitionDelay: `${isOpen ? idx * 50 : 0}ms` }}
              >
                <span className="font-medium text-lg">{link.name}</span>
                <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ))}
          </div>

          {/* Drawer Footer / CTA */}
          <div className="absolute bottom-6 left-4 right-4">
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="relative w-full block py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-center overflow-hidden group shadow-lg shadow-blue-900/20"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Hire Me
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </Link>
          </div>

          {/* Decorative Pattern */}
          <div className="absolute inset-0 pointer-events-none opacity-5 z-[-1]" style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }}></div>
        </div>
      </div>
    </nav>
  );
}
