"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Link from "next/link";

const faqCategories = [
  {
    name: "Productos",
    faqs: [
      {
        q: "¿Las pulpas tienen conservantes o aditivos?",
        a: "No. Nuestras pulpas son 100% naturales, sin conservantes, sin colorantes y sin azúcar añadida. Solo fruta real, procesada en frío para mantener todas sus propiedades nutritivas.",
      },
      {
        q: "¿Cómo se conservan las pulpas?",
        a: "Las pulpas deben mantenerse congeladas a -18°C. Una vez descongeladas, deben consumirse dentro de las 24 horas siguientes. Cada pulpa tiene una vida útil de hasta 12 meses congelada.",
      },
      {
        q: "¿Qué tamaño tienen las pulpas?",
        a: "Todas nuestras pulpas vienen en presentación de 1kg, ideal para preparar entre 8-10 vasos de jugo natural.",
      },
      {
        q: "¿Las pulpas son orgánicas?",
        a: "Trabajamos con agricultores que utilizan prácticas de cultivo responsables. Si bien no todas cuentan con certificación orgánica, todas son 100% naturales y libres de químicos en su procesamiento.",
      },
      {
        q: "¿Para qué puedo usar las pulpas?",
        a: "Las pulpas son increíblemente versátiles: jugos, smoothies, batidos con leche, helados caseros, postres, mermeladas, salsas, cócteles y mucho más. Las posibilidades son infinitas.",
      },
    ],
  },
  {
    name: "Pedidos y Precios",
    faqs: [
      {
        q: "¿Cuál es el pedido mínimo?",
        a: "El pedido mínimo es de 6 unidades de pulpa. Puedes mezclar diferentes sabores para completar tu pedido.",
      },
      {
        q: "¿Qué descuentos ofrecen por cantidad?",
        a: "Ofrecemos 15% de descuento en pedidos de 12 unidades y 20% de descuento en pedidos de 18 o más unidades. Además, los pedidos de 12+ unidades incluyen envío gratis.",
      },
      {
        q: "¿Qué métodos de pago aceptan?",
        a: "Aceptamos transferencias bancarias, Nequi, Daviplata, y pagos con tarjeta de crédito y débito a través de nuestra plataforma segura.",
      },
      {
        q: "¿Puedo hacer pedidos recurrentes?",
        a: "¡Sí! Contáctanos por WhatsApp y podemos programar pedidos recurrentes con frecuencia semanal, quincenal o mensual según tus necesidades.",
      },
    ],
  },
  {
    name: "Envíos",
    faqs: [
      {
        q: "¿Hacen envíos a todo Colombia?",
        a: "Sí, realizamos envíos a todo el territorio colombiano. Los tiempos de entrega varían según la ciudad: 1-2 días para ciudades principales y 3-5 días para otras regiones.",
      },
      {
        q: "¿Cómo garantizan la cadena de frío?",
        a: "Enviamos todas las pulpas en empaques térmicos especializados con gel refrigerante que mantiene la temperatura durante todo el transporte. Tu pulpa llegará en perfecto estado.",
      },
      {
        q: "¿El envío tiene costo?",
        a: "El envío tiene un costo según tu ubicación. Sin embargo, en pedidos de 12 o más unidades, el envío es completamente GRATIS a todo Colombia.",
      },
      {
        q: "¿Qué pasa si mi pedido llega en mal estado?",
        a: "Tu satisfacción es nuestra prioridad. Si tu pedido llega en mal estado, contáctanos inmediatamente con fotos del producto y te enviaremos un reemplazo sin costo adicional.",
      },
    ],
  },
  {
    name: "Salud y Nutrición",
    faqs: [
      {
        q: "¿Las pulpas son aptas para diabéticos?",
        a: "Nuestras pulpas no tienen azúcar añadida, pero contienen los azúcares naturales propios de cada fruta. Recomendamos consultar con tu médico para determinar las frutas más adecuadas según tu plan alimenticio.",
      },
      {
        q: "¿Son aptas para niños?",
        a: "¡Absolutamente! Al ser 100% fruta natural, nuestras pulpas son perfectas para preparar jugos y batidos nutritivos para los más pequeños. Son una excelente forma de que consuman fruta de manera deliciosa.",
      },
      {
        q: "¿Contienen alérgenos?",
        a: "Nuestras pulpas son solo fruta procesada, sin adición de lácteos, gluten, soya u otros alérgenos comunes. Sin embargo, se procesan en instalaciones donde se manipulan diversas frutas.",
      },
    ],
  },
];

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-[#f0f7e6] to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block text-sm font-bold text-[#2D5016] uppercase tracking-widest mb-3">
              Ayuda
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
              Preguntas Frecuentes
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Encuentra respuestas a las preguntas más comunes sobre nuestras
              pulpas, pedidos y envíos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {faqCategories.map((cat, index) => (
              <button
                key={cat.name}
                onClick={() => {
                  setActiveCategory(index);
                  setOpenFaq(null);
                }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === index
                    ? "bg-[#2D5016] text-white shadow-lg"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-3"
            >
              {faqCategories[activeCategory].faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(openFaq === index ? null : index)
                    }
                    className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-100/50 transition-colors"
                  >
                    <span className="font-semibold text-gray-900 pr-8">
                      {faq.q}
                    </span>
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      {openFaq === index ? (
                        <Minus size={16} className="text-gray-600" />
                      ) : (
                        <Plus size={16} className="text-gray-600" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-gray-500 leading-relaxed">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Contact CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 text-center bg-[#f0f7e6] rounded-3xl p-10"
          >
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              ¿No encontraste lo que buscabas?
            </h3>
            <p className="text-gray-600 mb-6">
              Nuestro equipo está listo para ayudarte
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 bg-[#2D5016] text-white px-8 py-3 rounded-full font-bold hover:bg-[#1a3a0a] transition-all"
            >
              Contáctanos
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
