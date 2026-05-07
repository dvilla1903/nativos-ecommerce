"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Truck, UtensilsCrossed } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    step: "01",
    title: "Elige tus pulpas",
    description:
      "Selecciona tus sabores favoritos. Mínimo 6 unidades, puedes mezclar entre todas nuestras variedades.",
  },
  {
    icon: Truck,
    step: "02",
    title: "Recibe en tu puerta",
    description:
      "Enviamos a todo Colombia con cadena de frío garantizada. Envío gratis en pedidos de 12+ unidades.",
  },
  {
    icon: UtensilsCrossed,
    step: "03",
    title: "Disfruta la frescura",
    description:
      "Prepara jugos, smoothies, postres y más con el sabor auténtico de la fruta colombiana.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
            Cómo funciona
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Fruta fresca en 3 pasos
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-gradient-to-r from-transparent via-green-200 to-transparent" />

          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="text-center relative"
            >
              <div className="relative inline-flex mb-6">
                <div className="w-20 h-20 rounded-3xl bg-[#f0f7e6] flex items-center justify-center">
                  <step.icon size={32} className="text-[#2D5016]" />
                </div>
                <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#2D5016] text-white text-xs font-bold flex items-center justify-center">
                  {step.step}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {step.title}
              </h3>
              <p className="text-gray-500 leading-relaxed max-w-sm mx-auto">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
