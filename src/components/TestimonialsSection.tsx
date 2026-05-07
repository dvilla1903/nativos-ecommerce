"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "María Alejandra R.",
    location: "Bogotá",
    rating: 5,
    text: "Las pulpas de Nativos son increíbles. El sabor es completamente natural, se nota la diferencia con las que venden en supermercado. Mis hijos aman los jugos de mora y frutos rojos.",
    product: "Pulpa de Frutos Rojos",
    verified: true,
  },
  {
    id: 2,
    name: "Carlos Andrés M.",
    location: "Medellín",
    rating: 5,
    text: "Descubrí el Camu Camu gracias a Nativos y ahora no puedo vivir sin él. La cantidad de vitamina C es impresionante. Lo uso todos los días en mi smoothie matutino.",
    product: "Pulpa de Camu Camu",
    verified: true,
  },
  {
    id: 3,
    name: "Laura Valentina P.",
    location: "Cali",
    rating: 5,
    text: "Pedí el combo de pulpas exóticas y quedé fascinada. El Copoazú tiene un sabor que no había probado nunca. La calidad es excepcional y el envío llegó perfecto.",
    product: "Pulpa de Copoazú",
    verified: true,
  },
  {
    id: 4,
    name: "Juan Sebastián G.",
    location: "Barranquilla",
    rating: 5,
    text: "Como deportista, el Borojó se ha convertido en mi aliado perfecto. Me da energía natural antes de entrenar. La pulpa de Nativos es de la mejor calidad que he probado.",
    product: "Pulpa de Borojó",
    verified: true,
  },
  {
    id: 5,
    name: "Andrea Carolina L.",
    location: "Bucaramanga",
    rating: 5,
    text: "Tengo una tienda de jugos y desde que uso pulpas Nativos mis clientes notan la diferencia. La frescura y el sabor son incomparables. 100% recomendado.",
    product: "Múltiples sabores",
    verified: true,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-[#f8faf5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={20}
                  className="text-yellow-400 fill-yellow-400"
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-600">
              4.9/5 basado en 200+ reseñas
            </span>
          </div>
        </motion.div>

        {/* Desktop: Grid View */}
        <div className="hidden lg:grid grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
            >
              <Quote size={32} className="text-[#2D5016]/20 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="border-t border-gray-100 pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-900 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-gray-500">{testimonial.location}</p>
                  </div>
                  {testimonial.verified && (
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      Verificado
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#2D5016] font-semibold mt-2">
                  {testimonial.product}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile: Carousel */}
        <div className="lg:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100"
              >
                <Quote size={32} className="text-[#2D5016]/20 mb-4" />
                <div className="flex gap-0.5 mb-4">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  &ldquo;{testimonials[current].text}&rdquo;
                </p>
                <div className="border-t border-gray-100 pt-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-gray-900">
                        {testimonials[current].name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {testimonials[current].location}
                      </p>
                    </div>
                    {testimonials[current].verified && (
                      <span className="text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-1 rounded-full">
                        Verificado
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all ${
                    i === current ? "bg-[#2D5016] w-6" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
