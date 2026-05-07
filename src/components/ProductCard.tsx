"use client";

import Link from "next/link";
import { Product, formatPrice } from "@/lib/products";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/pulpas/${product.slug}`} className="group block">
        <div className="relative bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-gray-200 transition-all hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 duration-300">
          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4 z-10">
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white"
                style={{ backgroundColor: product.color }}
              >
                {product.badge}
              </span>
            </div>
          )}

          {/* Image */}
          <div
            className="relative aspect-square p-8 flex items-center justify-center transition-colors duration-300"
            style={{ backgroundColor: product.lightBgColor }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-3/4 h-3/4 object-contain group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">
                  {product.category}
                </p>
                <h3 className="font-bold text-gray-900 text-lg group-hover:text-[#2D5016] transition-colors">
                  {product.name}
                </h3>
              </div>
            </div>
            <p className="text-sm text-gray-500 mb-4 line-clamp-2">
              {product.shortDescription}
            </p>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xl font-black text-gray-900">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs text-gray-400 ml-1">/ {product.weight}</span>
              </div>
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-full text-white transition-transform group-hover:scale-110"
                style={{ backgroundColor: product.color }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3 3L4 11H12L14 5H5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="5.5" cy="13.5" r="1" fill="currentColor" />
                  <circle cx="11" cy="13.5" r="1" fill="currentColor" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
