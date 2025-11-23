// src/Components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full mx-auto 
                      bg-white/30 backdrop-blur-md 
                      border border-amber-200/50 
                      shadow-xl
                      px-6 py-4
                      hover:bg-white/40 transition-all duration-300">
      <div className="text-center">
        <p className="text-gray-700 text-sm md:text-base font-medium">
          Made with{' '}
          <span className="text-red-500 animate-pulse">❤️</span>{' '}
          and lots of{' '}
          <span className="bg-gradient-to-r from-amber-600 to-orange-500 bg-clip-text text-transparent font-semibold">
            coffee
          </span>{' '}
          <span role="img" aria-label="coffee">☕</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;