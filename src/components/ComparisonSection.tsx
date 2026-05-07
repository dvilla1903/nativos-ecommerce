"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const comparisons = [
  { feature: "100% fruta natural", nativos: true, others: false },
  { feature: "Sin conservantes", nativos: true, others: false },
  { feature: "Sin colorantes artificiales", nativos: true, others: false },
  { feature: "Procesado en frío", nativos: true, others: false },
  { feature: "Sin azúcar añadida", nativos: true, others: false },
  { feature: "Origen colombiano trazable", nativos: true, others: false },
  { feature: "Presentación de 1kg", nativos: true, others: true },
  { feature: "Frutas exóticas amazónicas", nativos: true, others: false },
];

export default function ComparisonSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
            Comparativa
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            ¿Por qué Nativos?
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            No todas las pulpas son iguales. Compara y descubre la diferencia
            Nativos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="overflow-hidden rounded-3xl border border-gray-200 shadow-sm"
        >
          {/* Header */}
          <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-200">
            <div className="p-5 text-sm font-bold text-gray-500 uppercase tracking-wider">
              Característica
            </div>
            <div className="p-5 text-center">
              <div className="inline-flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#2D5016] flex items-center justify-center">
                  <span className="text-white text-xs font-bold">N</span>
                </div>
                <span className="text-sm font-bold text-gray-900">Nativos</span>
              </div>
            </div>
            <div className="p-5 text-center text-sm font-bold text-gray-400">
              Otras marcas
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, index) => (
            <div
              key={row.feature}
              className={`grid grid-cols-3 ${
                index !== comparisons.length - 1 ? "border-b border-gray-100" : ""
              } ${index % 2 === 0 ? "bg-white" : "bg-gray-50/50"}`}
            >
              <div className="p-4 sm:p-5 text-sm font-medium text-gray-700 flex items-center">
                {row.feature}
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-center">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                  <Check size={18} className="text-green-600" />
                </div>
              </div>
              <div className="p-4 sm:p-5 flex items-center justify-center">
                {row.others ? (
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <Check size={18} className="text-green-600" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center">
                    <X size={18} className="text-red-400" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
