"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Shield, Truck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f0f7e6] via-[#e8f5d8] to-[#d4edbc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[85vh] py-16 lg:py-0">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-green-200">
              <Leaf size={16} className="text-[#2D5016]" />
              <span className="text-sm font-semibold text-[#2D5016]">
                100% Natural &bull; Sin Conservantes
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-gray-900 leading-[1.1] mb-6">
              Del Campo
              <br />
              <span className="text-[#2D5016]">A Tu Vaso</span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Pulpas de fruta 100% naturales, procesadas en frío para conservar
              todas sus vitaminas, antioxidantes y el sabor auténtico de Colombia.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link
                href="/pulpas"
                className="group inline-flex items-center justify-center gap-2 bg-[#2D5016] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#1a3a0a] transition-all transform hover:scale-105 shadow-lg shadow-green-900/20"
              >
                Explorar Pulpas
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
              <Link
                href="/nosotros"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#2D5016] px-8 py-4 rounded-full font-bold text-base hover:bg-green-50 transition-all border-2 border-[#2D5016]/20"
              >
                Nuestra Historia
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              {[
                { icon: Leaf, label: "100% Natural" },
                { icon: Shield, label: "Sin Aditivos" },
                { icon: Truck, label: "Envío Nacional" },
              ].map((badge) => (
                <div key={badge.label} className="flex flex-col items-center gap-2 text-center">
                  <div className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center">
                    <badge.icon size={18} className="text-[#2D5016]" />
                  </div>
                  <span className="text-xs font-semibold text-gray-600">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative order-1 lg:order-2 flex justify-center"
          >
            <div className="relative w-full max-w-lg">
              <div className="absolute inset-0 bg-[#2D5016]/10 rounded-full blur-3xl scale-110" />
              <img
                src="https://pulpasnativos.com/wp-content/uploads/2025/07/banner.png"
                alt="Pulpas Nativos - Frutas naturales"
                className="relative z-10 w-full h-auto drop-shadow-2xl"
              />
              {/* Floating fruit cards */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-4 top-1/4 bg-white rounded-2xl p-3 shadow-xl z-20 hidden sm:block"
              >
                <img
                  src="https://pulpasnativos.com/wp-content/uploads/2025/07/fresa-1.png"
                  alt="Fresa"
                  className="w-14 h-14 object-contain"
                />
              </motion.div>
              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 top-1/3 bg-white rounded-2xl p-3 shadow-xl z-20 hidden sm:block"
              >
                <img
                  src="https://pulpasnativos.com/wp-content/uploads/2025/07/camucamu.png"
                  alt="Camu Camu"
                  className="w-14 h-14 object-contain"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 50C240 90 480 10 720 50C960 90 1200 10 1440 50V100H0V50Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
