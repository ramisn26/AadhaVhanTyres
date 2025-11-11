import React, { useState, useEffect } from 'react';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#services', label: 'Services' },
    { href: '#brands', label: 'Brands' },
    { href: '#about', label: 'Why Us' },
    { href: '#contact', label: 'Contact' },
  ];

  const headerTextColor = isScrolled ? 'text-slate-800' : 'text-white';

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" aria-label="Aadhavhan TYRE Home">
            <Logo className={headerTextColor} />
          </a>
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={`text-sm font-semibold ${isScrolled ? 'text-slate-700 hover:text-orange-500' : 'text-slate-100 hover:text-lime-400'} transition-colors`}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center">
            <a href="#contact" className="hidden sm:inline-block bg-orange-500 text-white font-bold py-2 px-6 rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105">
              Book Now
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden ml-4 p-2 rounded-md ${isScrolled ? 'text-slate-700 hover:bg-slate-100' : 'text-slate-100 hover:bg-white/10'} focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-500`}
              aria-expanded={isOpen}
              aria-label="Open main menu"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-orange-500 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="block w-full text-left bg-orange-500 text-white font-bold mt-2 py-2 px-4 rounded-md hover:bg-orange-600 transition-colors">
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;