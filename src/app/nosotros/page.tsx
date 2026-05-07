"use client";

import { motion } from "framer-motion";
import { Leaf, Heart, Users, Award, TreePine, Truck } from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Leaf,
    title: "100% Natural",
    description:
      "Sin conservantes, sin colorantes, sin aditivos. Solo fruta real procesada en frío para mantener todas sus propiedades.",
  },
  {
    icon: Heart,
    title: "Pasión por la Calidad",
    description:
      "Seleccionamos las mejores frutas de los campos colombianos y mantenemos un estricto control de calidad en cada etapa.",
  },
  {
    icon: Users,
    title: "Comercio Justo",
    description:
      "Trabajamos directamente con agricultores colombianos, garantizando precios justos que benefician a las comunidades rurales.",
  },
  {
    icon: TreePine,
    title: "Sostenibilidad",
    description:
      "Comprometidos con prácticas agrícolas sostenibles que respetan la biodiversidad y protegen el medio ambiente.",
  },
  {
    icon: Award,
    title: "Tradición",
    description:
      "Recuperamos sabores ancestrales de la Amazonía y el Pacífico colombiano, preservando la riqueza frutal de nuestra tierra.",
  },
  {
    icon: Truck,
    title: "Frescura Garantizada",
    description:
      "Del campo a tu puerta con cadena de frío garantizada. Cada pulpa llega en perfectas condiciones a tu hogar.",
  },
];

const timeline = [
  {
    year: "2020",
    title: "El Inicio",
    description:
      "Nace Nativos con la misión de llevar las frutas más frescas y naturales de Colombia a cada hogar.",
  },
  {
    year: "2021",
    title: "Primeros Pasos",
    description:
      "Comenzamos con 3 sabores y un grupo de clientes apasionados que creyeron en nuestra visión.",
  },
  {
    year: "2023",
    title: "Expansión",
    description:
      "Ampliamos nuestro catálogo con frutas exóticas amazónicas: Arazá, Copoazú y Camu Camu.",
  },
  {
    year: "2026",
    title: "Hoy",
    description:
      "Más de 8 sabores, envíos a todo Colombia y miles de familias que confían en Nativos cada día.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#f0f7e6] to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
              Nuestra Historia
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-6">
              Del campo colombiano
              <br />
              <span className="text-[#2D5016]">a tu mesa</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Somos una empresa colombiana apasionada por llevar lo mejor de
              nuestras frutas tropicales a cada hogar. Creemos que la naturaleza
              ofrece todo lo que necesitamos para una vida saludable.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Image + Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl overflow-hidden"
            >
              <img
                src="https://pulpasnativos.com/wp-content/uploads/2025/07/32365-scaled.jpg"
                alt="Frutas frescas de Colombia"
                className="w-full h-[500px] object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-6">
                Conservamos la frescura natural de cada fruta
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                En Nativos creemos que las frutas no necesitan nada más que su
                propia perfección natural. Por eso procesamos cada pulpa en frío,
                conservando todas las vitaminas, antioxidantes y el sabor
                auténtico que solo la fruta colombiana puede ofrecer.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Trabajamos directamente con agricultores de la Amazonía, el
                Pacífico y los Andes colombianos, garantizando no solo la mejor
                calidad sino también un comercio justo que beneficia a las
                comunidades rurales de nuestro país.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-3xl font-black text-[#2D5016]">8+</p>
                  <p className="text-xs text-gray-500 mt-1">Sabores</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black text-[#2D5016]">100%</p>
                  <p className="text-xs text-gray-500 mt-1">Natural</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-black text-[#2D5016]">1000+</p>
                  <p className="text-xs text-gray-500 mt-1">Clientes</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
              Nuestros Valores
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Lo que nos hace diferentes
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#f0f7e6] flex items-center justify-center mb-5">
                  <value.icon size={24} className="text-[#2D5016]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
              Nuestra Trayectoria
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
              Un camino de crecimiento
            </h2>
          </motion.div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="text-2xl font-black text-[#2D5016]">
                    {item.year}
                  </span>
                </div>
                <div className="relative flex-1 pb-8 border-l-2 border-green-200 pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#2D5016]" />
                  <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#f0f7e6]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-4">
            ¿Listo para probar Nativos?
          </h2>
          <p className="text-gray-600 mb-8">
            Descubre el sabor auténtico de las frutas colombianas
          </p>
          <Link
            href="/pulpas"
            className="inline-flex items-center gap-2 bg-[#2D5016] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#1a3a0a] transition-all transform hover:scale-105 shadow-lg"
          >
            Explorar Pulpas
          </Link>
        </div>
      </section>
    </>
  );
}
