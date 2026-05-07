"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTABanner() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-[#f0f7e6] to-[#d4edbc] rounded-[2rem] p-12 lg:p-16 text-center overflow-hidden"
        >
          <div className="absolute inset-0 opacity-5">
            <div className="absolute -top-20 -left-20 w-60 h-60 rounded-full bg-[#2D5016]" />
            <div className="absolute -bottom-20 -right-20 w-80 h-80 rounded-full bg-[#2D5016]" />
          </div>
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
              ¿Listo para probar la
              <br />
              <span className="text-[#2D5016]">diferencia natural?</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto">
              Únete a miles de familias colombianas que ya disfrutan de nuestras
              pulpas 100% naturales. Tu primer pedido comienza aquí.
            </p>
            <Link
              href="/pulpas"
              className="group inline-flex items-center gap-2 bg-[#2D5016] text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-[#1a3a0a] transition-all transform hover:scale-105 shadow-xl shadow-green-900/20"
            >
              Comprar Ahora
              <ArrowRight
                size={20}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
