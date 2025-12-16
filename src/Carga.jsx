
import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

const PantallaCarga = () => (
  <div className="fixed inset-0 bg-gradient-to-br from-pink-400 via-rose-400 to-pink-500 z-50 flex flex-col items-center justify-center">
    <div className="text-center">
      <div className="mb-8 animate-bounce">
        <Heart className="text-white mx-auto mb-4" size={80} />
        <h1 className="text-5xl md:text-7xl font-serif text-white tracking-widest">
          Pink Beauty
        </h1>
      </div>
      <div className="flex gap-2 justify-center mb-6">
        <div className="w-4 h-4 bg-white rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
        <div className="w-4 h-4 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-4 h-4 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
      </div>
      <p className="text-white text-xl font-light">Cargando belleza...</p>
    </div>
  </div>
);

const Carga = ({ children }) => {
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCargando(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (cargando) {
    return <PantallaCarga />;
  }

  return <>{children}</>;
};

export default Carga;
