
import React from 'react';
import { Instagram, Mail, Phone } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="bg-gradient-to-b from-pink-50 to-white sticky top-0 z-40 shadow-md">
      <div className="container mx-auto px-4 py-6 text-center">
        <h1 className="text-4xl md:text-6xl font-serif text-gray-900 tracking-widest mb-2">
          - Pink Beauty -
        </h1>
        <p className="text-gray-600 text-sm md:text-base italic">
          Tu destino para productos que realzan tu belleza natural
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">
            <Instagram size={24} />
          </a>
          <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">
            <Mail size={24} />
          </a>
          <a href="#" className="text-gray-700 hover:text-pink-600 transition-colors">
            <Phone size={24} />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
