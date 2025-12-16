// src/components/Pink.jsx
import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  Star,
  Sparkles,
} from 'lucide-react';

// Datos de productos
const productosData = [
  {
    id: 1,
    nombre: "Labial Rosa Intenso",
    categoria: "labiales",
    precio: 45.0,
    descripcion: "Color intenso y duradero para un look perfecto.",
    imagen:
      "https://i.pinimg.com/736x/45/24/f6/4524f6b2ec15e4e2cd223b97d8812ae5.jpg",
    destacado: true,
  },
  {
    id: 2,
    nombre: "Base de Maquillaje",
    categoria: "rostro",
    precio: 89.0,
    descripcion: "Acabado natural y cobertura perfecta para todo el día.",
    imagen:
      "https://i.pinimg.com/736x/75/24/f0/7524f051a8554c45aed82219bb651fa6.jpg",
    destacado: false,
  },
  {
    id: 3,
    nombre: "Máscara de Pestañas",
    categoria: "ojos",
    precio: 52.0,
    descripcion: "Pestañas largas, voluminosas y definidas con una sola aplicación.",
    imagen:
      "https://i.pinimg.com/736x/c5/58/ab/c558ab77c85fb92ef5a1821d39cebfa9.jpg",
    destacado: false,
  },
  {
    id: 4,
    nombre: "Paleta Sombras Rosas",
    categoria: "ojos",
    precio: 125.0,
    descripcion: "Paleta con colores vibrantes y duraderos para cada ocasión.",
    imagen:"https://i.pinimg.com/736x/39/ba/12/39ba12e50d65fc3081ca5717c4d8c19d.jpg",
    destacado: true,
  },
  {
    id: 5,
    nombre: "Rubor Corazón Coral",
    categoria: "rostro",
    precio: 58.0,
    descripcion: "Un toque natural para resaltar tus mejillas.",
    imagen: "https://i.pinimg.com/736x/26/22/ec/2622ecc3776e9a67b8cbf5aa83091fe1.jpg",
    destacado: true,
  },
  {
    id: 6,
    nombre: "Iluminador Brillante",
    categoria: "rostro",
    precio: 67.0,
    descripcion: "Brillo sutil para dar luminosidad a tu rostro.",
    imagen:
      "https://i.pinimg.com/736x/cb/7f/ad/cb7fada69f53ee918676a12670ea1b46.jpg",
    destacado: false,
  },
];

// Datos testimonios
const testimoniosData = [
  {
    id: 1,
    nombre: "Mariana C.",
    comentario:
      "¡Simplemente amo los productos! El labial dura todo el día y el rubor es perfecto.",
    rating: 5,
    imagen: "https://i.pinimg.com/736x/4a/3b/2e/4a3b2e3cbfd5232cb83f94f852720ac1.jpg",
  },
  {
    id: 2,
    nombre: "Lucía P.",
    comentario:
      "Me siento como una modelo cada vez que uso su base. La calidad es increíble.",
    rating: 5,
    imagen: "https://es.pinterest.com/pin/68961438050432931/",
  },
  {
    id: 3,
    nombre: "Camila G.",
    comentario:
      "Entrega rápida, presentación hermosa y excelente calidad. Recomendado 100%!",
    rating: 5,
    imagen: "https://es.pinterest.com/pin/68745648252/",
  },
];

// Datos equipo & habilidades
const equipoData = [
  {
    id: 1,
    nombre: "Valentina Rodríguez",
    cargo: "Maquilladora Profesional",
    especialidad: "Maquillaje de Novia",
    imagen: "https://es.pinterest.com/pin/56998751526997552/",
    descripcion: "15 años de experiencia transformando novias",
  },
  {
    id: 2,
    nombre: "Isabella Morales",
    cargo: "Especialista en Color",
    especialidad: "Editorial & Fashion",
    imagen: "https://i.pinimg.com/736x/7d/41/bd/7d41bd562e5ef6affaf4d2237fd7b326.jpg",
    descripcion: "Experta en tendencias de maquillaje internacional",
  },
  {
    id: 3,
    nombre: "Sofía Martínez",
    cargo: "Asesora de Belleza",
    especialidad: "Cuidado de la Piel",
    imagen: "https://i.pinimg.com/736x/78/fd/46/78fd4689342ae43a707323b7f7a5654f.jpg",
    descripcion: "Certificada en dermatología cosmética",
  },
];

const habilidadesData = [
  { nombre: "Maquillaje de Novia", nivel: 98, icon: "💐" },
  { nombre: "Maquillaje Editorial", nivel: 95, icon: "📸" },
  { nombre: "Eventos Sociales", nivel: 92, icon: "🎉" },
  { nombre: "Makeup Artístico", nivel: 88, icon: "🎨" },
  { nombre: "Asesoría Personalizada", nivel: 100, icon: "💄" },
];

const Pink = () => {
  const [categoriaActiva, setCategoriaActiva] = useState("todos");
  
  const categorias = ["todos", ...new Set(productosData.map(p => p.categoria))];

  const productosFiltrados =
    categoriaActiva === "todos"
      ? productosData
      : productosData.filter((p) => p.categoria === categoriaActiva);

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* SECCIÓN productos */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-serif text-center mb-4 text-gray-900">
          Nuestros Productos
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Descubre nuestra colección exclusiva de maquillaje
        </p>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                categoriaActiva === cat
                  ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 border-2 border-pink-200 hover:border-pink-400"
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {productosFiltrados.map((producto) => (
            <div
              key={producto.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-pink-200 hover:shadow-2xl transition-all hover:-translate-y-2"
            >
              <div className="relative overflow-hidden h-64 bg-pink-50">
                <img
                  src={producto.imagen}
                  alt={producto.nombre}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
                {producto.destacado && (
                  <span className="absolute top-3 right-3 bg-rose-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                    ⭐ Destacado
                  </span>
                )}
              </div>
              <div className="p-5">
                <h3 className="text-xl font-semibold text-pink-900 mb-2">
                  {producto.nombre}
                </h3>
                <p className="text-gray-600 text-sm mb-4 h-12">
                  {producto.descripcion}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-2xl font-bold text-rose-600">
                    S/ {producto.precio.toFixed(2)}
                  </span>
                  <button className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:from-pink-600 hover:to-rose-600 transition-all">
                    <ShoppingBag size={18} /> Comprar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN especialidades / habilidades */}
      <section className="bg-gradient-to-br from-pink-100 to-rose-100 py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl font-serif text-center mb-4 text-gray-900">
            Nuestras Especialidades
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Conoce en qué somos expertas
          </p>
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            {habilidadesData.map((habilidad, index) => (
              <div key={index} className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800 flex items-center gap-2">
                    <span className="text-2xl">{habilidad.icon}</span>
                    {habilidad.nombre}
                  </span>
                  <span className="text-pink-600 font-bold">
                    {habilidad.nivel}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-pink-500 to-rose-500 h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${habilidad.nivel}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN equipo */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-serif text-center mb-4 text-gray-900">
          Nuestro Equipo
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Profesionales apasionadas por la belleza
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {equipoData.map((miembro) => (
            <div
              key={miembro.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-2"
            >
              <div className="h-48 bg-gradient-to-br from-pink-200 to-rose-300 flex items-center justify-center">
                <img
                  src={miembro.imagen}
                  alt={miembro.nombre}
                  className="w-32 h-32 rounded-full border-4 border-white"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {miembro.nombre}
                </h3>
                <p className="text-pink-600 font-semibold mb-2">{miembro.cargo}</p>
                <div className="bg-pink-100 rounded-full px-3 py-1 text-sm text-pink-800 mb-3 inline-block">
                  {miembro.especialidad}
                </div>
                <p className="text-gray-600 text-sm">{miembro.descripcion}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECCIÓN testimonios */}
      <section className="bg-pink-50 py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-serif text-center mb-4 text-gray-900">
            Lo que dicen nuestras clientas 💗
          </h2>
          <p className="text-center text-gray-600 mb-12">
            Testimonios reales de clientas satisfechas
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimoniosData.map((testimonio) => (
              <div
                key={testimonio.id}
                className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonio.imagen}
                    alt={testimonio.nombre}
                    className="w-16 h-16 rounded-full border-4 border-pink-300"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonio.nombre}</h4>
                    <div className="flex gap-1">
                      {Array.from({ length: testimonio.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "{testimonio.comentario}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECCIÓN contacto */}
      <section id="contacto" className="py-16 px-4 bg-gradient-to-br from-pink-200 via-rose-200 to-pink-300">
        <div className="container mx-auto max-w-2xl">
          <form className="relative bg-gradient-to-br from-pink-50 to-rose-50 p-10 rounded-2xl shadow-2xl border-t-4 border-pink-400">
            <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent mb-8">
              💖 Contáctanos 💖
            </h2>
            <div className="mb-6">
              <label className="block mb-2 font-semibold text-gray-700 uppercase tracking-wide">
                Nombre <span className="text-pink-600">*</span>
              </label>
              <input
                type="text"
                placeholder="Tu nombre completo..."
                className="w-full px-4 py-3 border-2 rounded-lg bg-pink-50 focus:outline-none focus:bg-white focus:border-pink-500"
              />
            </div>
            <div className="mb-6">
              <label className="block mb-2 font-semibold text-gray-700 uppercase tracking-wide">
                Correo electrónico <span className="text-pink-600">*</span>
              </label>
              <input
                type="email"
                placeholder="ejemplo@correo.com"
                className="w-full px-4 py-3 border-2 rounded-lg bg-pink-50 focus:outline-none focus:bg-white focus:border-pink-500"
              />
            </div>
            <div className="mb-6">
              <label className="block mb-2 font-semibold text-gray-700 uppercase tracking-wide">
                Mensaje <span className="text-pink-600">*</span>
              </label>
              <textarea
                rows="5"
                placeholder="¿En qué podemos ayudarte?"
                className="w-full px-4 py-3 border-2 rounded-lg bg-pink-50 focus:outline-none focus:bg-white focus:border-pink-500 resize-vertical"
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 rounded-lg bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold uppercase tracking-wider hover:from-pink-600 hover:to-rose-600 transition-all"
            >
              ✉️ Enviar mensaje
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-pink-200 to-rose-200 py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-gray-700">&copy; 2025 Pink Beauty. gracias .</p>
        </div>
      </footer>

      <a
        href="#contacto"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-pink-500 to-rose-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform z-50"
      >
        💬
      </a>
    </div>
  );
};

export default Pink;
