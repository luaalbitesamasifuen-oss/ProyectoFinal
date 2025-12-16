
import React from 'react';
import { Heart } from 'lucide-react';

const Inicio = () => {
  return (
    <section className="bg-gradient-to-r from-rose-300 via-pink-300 to-rose-300 py-20 px-4">
      <div className="container mx-auto text-center">
        <Heart className="mx-auto mb-6 text-white animate-pulse" size={64} />
        <h2 className="text-3xl md:text-5xl font-serif text-white mb-4">
          Realza tu Belleza Natural
        </h2>
        <p className="text-white text-lg max-w-2xl mx-auto">
          Productos de alta calidad con envío a todo el mundo
        </p>
      </div>
    </section>
  );
 
}

export default Inicio;
