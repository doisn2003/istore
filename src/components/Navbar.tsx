'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Apple, ShoppingCart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/', label: 'Home' },
    { href: '/iphone', label: 'iPhone' },
    { href: '/ipad', label: 'iPad' },
    { href: '/dich-vu', label: 'Bảo Hành & Sửa Chữa' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glassmorphism border-b border-white/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Apple className="h-7 w-7 text-black" />
            <div>
              <h1 className="text-xl font-bold tracking-tight text-black leading-none">Chí Dung</h1>
              <p className="text-[10px] uppercase font-semibold text-gray-500 tracking-widest mt-0.5">Sang trọng & Mạnh mẽ</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className="text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Cart & Menu Button */}
          <div className="flex items-center space-x-4">
            <button className="text-gray-800 hover:text-blue-600 transition-colors p-2 rounded-full hover:bg-gray-100/50">
              <ShoppingCart className="h-5 w-5" />
            </button>
            <button 
              className="md:hidden text-gray-800 p-2 rounded-full hover:bg-gray-100/50"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glassmorphism border-t border-white/20 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-2 flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-gray-800 hover:text-blue-600 hover:bg-white/50 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
