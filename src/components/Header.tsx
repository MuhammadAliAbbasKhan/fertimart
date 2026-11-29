"use client";

import Link from "next/link";
import { useState } from "react";
import { FaSearch, FaBars, FaTimes, FaShoppingCart, FaUser } from "react-icons/fa";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const topLinks = [
    { name: "The Fert Shop", href: "/products" },
    { name: "The Fert Club", href: "/register" },
    { name: "Help & Advice", href: "/help" },
    { name: "About Us", href: "/about" },
  ];

  const categoryLinks = [
    { name: "CONVENTIONAL FERT", href: "/category/conventional" },
    { name: "BIO-STIMULANTS", href: "/category/bio-stimulants" },
    { name: "ORGANIC", href: "/category/organic" },
    { name: "FISH-BASED", href: "/category/fish-based" },
    { name: "ANIMAL HEALTH/MINERALS", href: "/category/animal-health" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 shadow-md">
      {/* Top Bar - Green */}
      <div className="bg-[#6db341] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-4xl md:text-5xl font-black text-white tracking-tighter drop-shadow-sm">
              FERT<span className="text-[#363795]">Mart</span>
            </span>
          </Link>

          {/* Top Navigation Links - Desktop */}
          <nav className="hidden lg:flex items-center space-x-8">
            {topLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white font-bold text-lg hover:text-[#363795] transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="flex items-center space-x-4 ml-4">
               <Link href="/cart" className="text-white hover:text-[#363795]">
                <FaShoppingCart size={22} />
              </Link>
              <Link href="/login" className="text-white hover:text-[#363795]">
                <FaUser size={22} />
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
          </button>
        </div>
      </div>

      {/* Bottom Bar - Dark Navy */}
      <div className="bg-[#1a1a2e] hidden lg:block py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-center items-center relative">
          <nav className="flex space-x-8">
            {categoryLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-white font-bold text-sm tracking-wide hover:text-[#6db341] transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>
          <div className="absolute right-0 flex items-center">
            <button className="text-white hover:text-[#6db341] transition-colors">
              <FaSearch size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white fixed inset-0 top-[88px] z-40 overflow-y-auto">
          <div className="p-6 space-y-8">
            <div className="space-y-4">
              <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">Navigation</h3>
              {topLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-2xl font-bold text-gray-900 hover:text-[#6db341]"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">Categories</h3>
              {categoryLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-lg font-bold text-gray-700 hover:text-[#6db341]"
                >
                  {link.name}
                </Link>
              ))}
            </div>
            <div className="pt-8 flex flex-col space-y-4">
              <Link
                href="/login"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-4 text-center font-bold text-gray-900 border-2 border-gray-900 rounded-xl"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setIsMenuOpen(false)}
                className="w-full py-4 text-center font-bold text-white bg-[#6db341] rounded-xl"
              >
                Join The Club
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
