"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Link from "next/link";

const faqs = [
  {
    question: "¿Cuál es el pedido mínimo?",
    answer:
      "El pedido mínimo es de 6 unidades de pulpa. Puedes mezclar diferentes sabores para completar tu pedido. Esto nos permite garantizar la mejor frescura y las mejores condiciones de envío.",
  },
  {
    question: "¿Las pulpas tienen conservantes o aditivos?",
    answer:
      "No. Nuestras pulpas son 100% naturales, sin conservantes, sin colorantes y sin azúcar añadida. Solo fruta real, procesada en frío para mantener todas sus propiedades.",
  },
  {
    question: "¿Cómo se conservan las pulpas?",
    answer:
      "Las pulpas deben mantenerse congeladas. Una vez descongeladas, deben consumirse dentro de las 24 horas siguientes. Cada pulpa tiene una vida útil de hasta 12 meses congelada.",
  },
  {
    question: "¿Hacen envíos a todo Colombia?",
    answer:
      "Sí, realizamos envíos a todo el territorio colombiano. Para pedidos de 12 o más unidades, el envío es completamente gratis. Los envíos se realizan en empaques térmicos para garantizar la cadena de frío.",
  },
  {
    question: "¿Qué descuentos tienen por cantidad?",
    answer:
      "Ofrecemos 15% de descuento en pedidos de 12 unidades y 20% de descuento en pedidos de 18 o más unidades. Además, los pedidos de 12+ unidades tienen envío gratis.",
  },
];

export default function HomeFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-gray-50/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-4">
            Preguntas frecuentes
          </h2>
          <p className="text-lg text-gray-500">
            Todo lo que necesitas saber sobre nuestras pulpas naturales
          </p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus size={16} className="text-gray-600" />
                  ) : (
                    <Plus size={16} className="text-gray-600" />
                  )}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-gray-500 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/faq"
            className="text-[#2D5016] font-semibold hover:underline"
          >
            Ver todas las preguntas frecuentes &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
