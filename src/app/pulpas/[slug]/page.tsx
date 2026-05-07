"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Check,
  Leaf,
  Snowflake,
  Clock,
  ChevronLeft,
  Truck,
  Shield,
  Award,
  Quote,
} from "lucide-react";
import {
  getProductBySlug,
  formatPrice,
  getDiscountedPrice,
  getDiscountLabel,
  products,
} from "@/lib/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";

const reviews = [
  {
    name: "Ana María S.",
    rating: 5,
    date: "Hace 2 semanas",
    text: "Excelente calidad, el sabor es muy natural. Se nota que es fruta de verdad. Mis hijos la aman.",
    verified: true,
  },
  {
    name: "Diego P.",
    rating: 5,
    date: "Hace 1 mes",
    text: "La mejor pulpa que he probado. Llegó perfectamente congelada y el empaque es muy bueno.",
    verified: true,
  },
  {
    name: "Camila R.",
    rating: 5,
    date: "Hace 1 mes",
    text: "Tengo una cafetería y desde que uso Nativos mis clientes notan la diferencia. 100% recomendada.",
    verified: true,
  },
  {
    name: "Roberto M.",
    rating: 4,
    date: "Hace 2 meses",
    text: "Muy buena pulpa, sabor intenso y natural. Solo desearía que tuvieran presentación de 500g también.",
    verified: true,
  },
];

const productFaqs = [
  {
    q: "¿Cómo preparo un jugo con esta pulpa?",
    a: "Simplemente mezcla 100-150g de pulpa con agua o leche al gusto, agrega endulzante si lo deseas y licúa. ¡Listo! También puedes usarla para smoothies, postres y más.",
  },
  {
    q: "¿Cuánto tiempo dura congelada?",
    a: "Nuestras pulpas tienen una vida útil de hasta 12 meses congeladas (-18°C). Una vez descongelada, debe consumirse dentro de las 24 horas.",
  },
  {
    q: "¿Contiene azúcar añadida?",
    a: "No. Nuestras pulpas son 100% fruta natural sin ningún tipo de azúcar añadida, conservantes o aditivos.",
  },
  {
    q: "¿Para cuántos jugos rinde 1kg?",
    a: "Dependiendo de tu gusto, 1kg de pulpa rinde entre 8-10 vasos de jugo de 250ml aproximadamente.",
  },
  {
    q: "¿Cómo llega el envío?",
    a: "Enviamos en empaques térmicos con gel refrigerante para mantener la cadena de frío durante el transporte. Tu pulpa llegará en perfecto estado.",
  },
];

export default function ProductPage() {
  const params = useParams();
  const product = getProductBySlug(params.slug as string);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(6);
  const [activeTab, setActiveTab] = useState<"description" | "nutrition" | "reviews">("description");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Producto no encontrado
          </h1>
          <Link
            href="/pulpas"
            className="text-[#2D5016] font-semibold hover:underline"
          >
            &larr; Volver al catálogo
          </Link>
        </div>
      </div>
    );
  }

  const discountedPrice = getDiscountedPrice(product.price, quantity);
  const discountLabel = getDiscountLabel(quantity);
  const totalPrice = discountedPrice * quantity;
  const hasDiscount = discountedPrice < product.price;

  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-gray-400 hover:text-gray-600">
              Inicio
            </Link>
            <span className="text-gray-300">/</span>
            <Link
              href="/pulpas"
              className="text-gray-400 hover:text-gray-600"
            >
              Pulpas
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-700 font-medium">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Images */}
            <div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="rounded-3xl overflow-hidden mb-4"
                style={{ backgroundColor: product.lightBgColor }}
              >
                <div className="aspect-square flex items-center justify-center p-12">
                  <img
                    src={product.gallery[selectedImage]}
                    alt={product.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </motion.div>
              {product.gallery.length > 1 && (
                <div className="flex gap-3">
                  {product.gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                        selectedImage === i
                          ? "border-[#2D5016] shadow-md"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      style={{ backgroundColor: product.lightBgColor }}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-contain p-2"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <Link
                href="/pulpas"
                className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-4 transition-colors"
              >
                <ChevronLeft size={16} />
                Volver al catálogo
              </Link>

              {product.badge && (
                <span
                  className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-4"
                  style={{ backgroundColor: product.color }}
                >
                  {product.badge}
                </span>
              )}

              <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-2">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  4.9 ({reviews.length} reseñas)
                </span>
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Benefits Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {product.benefits.map((benefit) => (
                  <span
                    key={benefit}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-green-50 text-green-700"
                  >
                    <Check size={12} />
                    {benefit}
                  </span>
                ))}
              </div>

              {/* Price & Quantity */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-6">
                <div className="flex items-baseline gap-3 mb-1">
                  <span className="text-3xl font-black text-gray-900">
                    {formatPrice(discountedPrice)}
                  </span>
                  {hasDiscount && (
                    <span className="text-lg text-gray-400 line-through">
                      {formatPrice(product.price)}
                    </span>
                  )}
                  <span className="text-sm text-gray-500">/ unidad</span>
                  {discountLabel && (
                    <span className="ml-auto px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                      {discountLabel}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mb-4">
                  {product.weight} por unidad &bull; Origen: {product.origin}
                </p>

                {/* Quantity Selector */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cantidad (mín. 6 unidades)
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center bg-white rounded-full border border-gray-200">
                      <button
                        onClick={() => setQuantity(Math.max(6, quantity - 1))}
                        disabled={quantity <= 6}
                        className="p-3 rounded-l-full hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-12 text-center font-bold text-lg">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-3 rounded-r-full hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    {/* Quick quantity buttons */}
                    <div className="flex gap-2">
                      {[6, 12, 18, 24].map((q) => (
                        <button
                          key={q}
                          onClick={() => setQuantity(q)}
                          className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                            quantity === q
                              ? "bg-[#2D5016] text-white"
                              : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Discount Tiers */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[
                    { min: 6, label: "6 uds", discount: "Precio base" },
                    { min: 12, label: "12 uds", discount: "15% OFF" },
                    { min: 18, label: "18+ uds", discount: "20% OFF" },
                  ].map((tier) => (
                    <div
                      key={tier.min}
                      className={`p-3 rounded-xl text-center text-xs border transition-all ${
                        quantity >= tier.min
                          ? "bg-green-50 border-green-200 text-green-700"
                          : "bg-white border-gray-100 text-gray-400"
                      }`}
                    >
                      <p className="font-bold">{tier.label}</p>
                      <p>{tier.discount}</p>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="flex items-center justify-between py-3 border-t border-gray-200 mb-4">
                  <span className="font-semibold text-gray-700">
                    Total ({quantity} uds)
                  </span>
                  <div className="text-right">
                    {hasDiscount && (
                      <p className="text-sm text-gray-400 line-through">
                        {formatPrice(product.price * quantity)}
                      </p>
                    )}
                    <p className="text-2xl font-black text-gray-900">
                      {formatPrice(totalPrice)}
                    </p>
                  </div>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  className={`w-full py-4 rounded-full font-bold text-base transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-2 ${
                    addedToCart
                      ? "bg-green-500 text-white"
                      : "bg-[#2D5016] text-white hover:bg-[#1a3a0a] hover:scale-[1.02] shadow-green-900/20"
                  }`}
                >
                  {addedToCart ? (
                    <>
                      <Check size={20} />
                      Agregado al Carrito
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={20} />
                      Agregar al Carrito
                    </>
                  )}
                </button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  { icon: Truck, label: "Envío nacional con cadena de frío" },
                  { icon: Shield, label: "100% natural sin conservantes" },
                  { icon: Award, label: "Satisfacción garantizada" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="flex flex-col items-center text-center gap-2 p-3"
                  >
                    <badge.icon size={20} className="text-[#2D5016]" />
                    <span className="text-xs text-gray-500 leading-tight">
                      {badge.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tab Headers */}
          <div className="flex gap-1 mb-8 bg-white rounded-2xl p-1.5 border border-gray-100 max-w-md mx-auto">
            {[
              { id: "description" as const, label: "Detalles" },
              { id: "nutrition" as const, label: "Nutrición" },
              { id: "reviews" as const, label: `Reseñas (${reviews.length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === tab.id
                    ? "bg-[#2D5016] text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === "description" && (
              <motion.div
                key="description"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Sobre {product.name}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {product.description}
                </p>
                <div className="grid sm:grid-cols-3 gap-6">
                  {[
                    { icon: Leaf, label: "Origen", value: product.origin },
                    { icon: Snowflake, label: "Conservación", value: "Mantener congelada" },
                    { icon: Clock, label: "Duración", value: "12 meses congelada" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-start gap-3 p-4 rounded-2xl bg-gray-50"
                    >
                      <item.icon size={20} className="text-[#2D5016] mt-0.5" />
                      <div>
                        <p className="text-xs text-gray-400 font-semibold uppercase">
                          {item.label}
                        </p>
                        <p className="text-sm font-semibold text-gray-900">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "nutrition" && (
              <motion.div
                key="nutrition"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Información Nutricional
                </h3>
                <p className="text-sm text-gray-500 mb-6">
                  Por porción de 100g
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: "Calorías", value: product.nutritionalInfo.calories, color: "#F59E0B" },
                    { label: "Vitamina C", value: product.nutritionalInfo.vitaminC, color: "#EF4444" },
                    { label: "Fibra", value: product.nutritionalInfo.fiber, color: "#10B981" },
                    { label: "Azúcar natural", value: product.nutritionalInfo.sugar, color: "#8B5CF6" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between p-5 rounded-2xl bg-gray-50 border border-gray-100"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                        <span className="font-medium text-gray-700">
                          {item.label}
                        </span>
                      </div>
                      <span className="font-bold text-gray-900 text-lg">
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "reviews" && (
              <motion.div
                key="reviews"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
              >
                {/* Rating Summary */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 flex flex-col sm:flex-row items-center gap-8">
                  <div className="text-center">
                    <p className="text-5xl font-black text-gray-900">4.9</p>
                    <div className="flex gap-0.5 my-2 justify-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className="text-yellow-400 fill-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-500">
                      {reviews.length} reseñas
                    </p>
                  </div>
                  <div className="flex-1 w-full space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = reviews.filter(
                        (r) => r.rating === stars
                      ).length;
                      const pct = (count / reviews.length) * 100;
                      return (
                        <div
                          key={stars}
                          className="flex items-center gap-3 text-sm"
                        >
                          <span className="w-4 text-gray-500">{stars}</span>
                          <Star size={12} className="text-yellow-400 fill-yellow-400" />
                          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-yellow-400 rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <span className="w-8 text-right text-gray-400">
                            {count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Review Cards */}
                {reviews.map((review, i) => (
                  <div
                    key={i}
                    className="bg-white rounded-2xl p-6 border border-gray-100"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex gap-0.5 mb-1">
                          {[...Array(review.rating)].map((_, j) => (
                            <Star
                              key={j}
                              size={14}
                              className="text-yellow-400 fill-yellow-400"
                            />
                          ))}
                        </div>
                        <p className="font-semibold text-gray-900 text-sm">
                          {review.name}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {review.verified && (
                          <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                            Verificado
                          </span>
                        )}
                        <span className="text-xs text-gray-400">
                          {review.date}
                        </span>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {review.text}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Product FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 text-center mb-8">
            Preguntas sobre {product.shortName}
          </h2>
          <div className="space-y-3">
            {productFaqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100"
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-100/50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4 text-sm">
                    {faq.q}
                  </span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full bg-white flex items-center justify-center transition-transform ${
                      openFaq === index ? "rotate-45" : ""
                    }`}
                  >
                    <Plus size={14} className="text-gray-600" />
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
                      <div className="px-5 pb-5 text-gray-500 text-sm leading-relaxed">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 text-center mb-10">
            También te puede gustar
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
