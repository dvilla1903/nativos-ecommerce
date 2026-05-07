"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Tag, ArrowRight } from "lucide-react";

export default function DiscountBanner() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#2D5016] to-[#1a3a0a] relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-white blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/20">
              <Tag size={16} className="text-green-300" />
              <span className="text-sm font-semibold text-green-200">
                Ahorra más comprando más
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Descuentos por
              <br />
              <span className="text-green-300">Cantidad</span>
            </h2>
            <p className="text-green-200/80 text-lg mb-8 max-w-lg">
              Mientras más pulpas pidas, más ahorras. Nuestro mínimo de compra
              es de 6 unidades para garantizar la mejor frescura.
            </p>
            <Link
              href="/pulpas"
              className="group inline-flex items-center gap-2 bg-white text-[#2D5016] px-8 py-4 rounded-full font-bold hover:bg-green-100 transition-all transform hover:scale-105"
            >
              Comprar Ahora
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="grid gap-4"
          >
            {[
              {
                units: "6 unidades",
                discount: "Precio base",
                desc: "Pedido mínimo",
                highlight: false,
              },
              {
                units: "12 unidades",
                discount: "15% OFF",
                desc: "Envío gratis incluido",
                highlight: false,
              },
              {
                units: "18+ unidades",
                discount: "20% OFF",
                desc: "Máximo ahorro + envío gratis",
                highlight: true,
              },
            ].map((tier) => (
              <div
                key={tier.units}
                className={`flex items-center justify-between p-6 rounded-2xl border transition-all ${
                  tier.highlight
                    ? "bg-white/15 border-white/30 shadow-lg"
                    : "bg-white/5 border-white/10"
                }`}
              >
                <div>
                  <p className="font-bold text-white text-lg">{tier.units}</p>
                  <p className="text-green-200/60 text-sm">{tier.desc}</p>
                </div>
                <div
                  className={`px-5 py-2.5 rounded-full font-bold text-sm ${
                    tier.highlight
                      ? "bg-green-400 text-[#1a2e0a]"
                      : "bg-white/10 text-white"
                  }`}
                >
                  {tier.discount}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
