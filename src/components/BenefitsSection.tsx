"use client";

import { motion } from "framer-motion";
import { Droplets, Sun, Heart, Zap, Shield, Leaf } from "lucide-react";

const benefits = [
  {
    icon: Droplets,
    title: "Hidratación Saludable",
    description: "Frutas ricas en agua y electrolitos naturales para una hidratación superior.",
    color: "#3B82F6",
    bg: "#EFF6FF",
  },
  {
    icon: Sun,
    title: "Vitaminas Esenciales",
    description: "Vitaminas C, A y complejo B preservadas gracias a nuestro proceso en frío.",
    color: "#F59E0B",
    bg: "#FFFBEB",
  },
  {
    icon: Heart,
    title: "Salud Cardiovascular",
    description: "Antioxidantes naturales que protegen y fortalecen tu corazón.",
    color: "#EF4444",
    bg: "#FEF2F2",
  },
  {
    icon: Zap,
    title: "Energía Natural",
    description: "Azúcares naturales de la fruta que te dan energía sin altibajos.",
    color: "#8B5CF6",
    bg: "#F5F3FF",
  },
  {
    icon: Shield,
    title: "Sistema Inmune",
    description: "Fortalece tus defensas con el poder de las frutas colombianas.",
    color: "#10B981",
    bg: "#ECFDF5",
  },
  {
    icon: Leaf,
    title: "100% Natural",
    description: "Sin conservantes, sin aditivos, sin colorantes. Solo fruta real.",
    color: "#2D5016",
    bg: "#F0F7E6",
  },
];

export default function BenefitsSection() {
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
            Beneficios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Nutrición que se siente
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Cada pulpa Nativos está cargada de beneficios naturales que tu
            cuerpo agradecerá desde el primer sorbo.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-3xl border border-gray-100 hover:border-transparent hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 bg-white"
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform"
                style={{ backgroundColor: benefit.bg }}
              >
                <benefit.icon size={24} style={{ color: benefit.color }} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {benefit.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
