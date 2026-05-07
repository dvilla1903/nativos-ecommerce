"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Truck, Shield, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, getDiscountedPrice, getDiscountLabel } from "@/lib/products";

export default function CarritoPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();

  const discountedTotal = items.reduce(
    (sum, item) => sum + getDiscountedPrice(item.product.price, item.quantity) * item.quantity,
    0
  );
  const totalSavings = totalPrice - discountedTotal;
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const freeShipping = totalUnits >= 12;

  if (items.length === 0) {
    return (
      <section className="py-24 bg-white min-h-[60vh] flex items-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <ShoppingBag size={64} className="text-gray-200 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            Tu carrito está vacío
          </h1>
          <p className="text-gray-500 mb-8">
            Agrega al menos 6 unidades de pulpa para comenzar tu pedido
          </p>
          <Link
            href="/pulpas"
            className="inline-flex items-center gap-2 bg-[#2D5016] text-white px-8 py-4 rounded-full font-bold hover:bg-[#1a3a0a] transition-all"
          >
            Ver Pulpas
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="py-12 bg-white min-h-[60vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Link
                href="/pulpas"
                className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-gray-600 mb-2 transition-colors"
              >
                <ArrowLeft size={16} />
                Continuar comprando
              </Link>
              <h1 className="text-3xl font-black text-gray-900">Tu Carrito</h1>
            </div>
            <button
              onClick={clearCart}
              className="text-sm text-red-400 hover:text-red-600 font-medium transition-colors"
            >
              Vaciar carrito
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => {
                const discountLabel = getDiscountLabel(item.quantity);
                const discountedPrice = getDiscountedPrice(item.product.price, item.quantity);
                const hasDiscount = discountedPrice < item.product.price;

                return (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex gap-6 p-6 bg-gray-50 rounded-2xl border border-gray-100"
                  >
                    <Link
                      href={`/pulpas/${item.product.slug}`}
                      className="w-24 h-24 rounded-xl flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: item.product.lightBgColor }}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain p-2"
                      />
                    </Link>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <Link
                            href={`/pulpas/${item.product.slug}`}
                            className="font-bold text-gray-900 hover:text-[#2D5016] transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-sm text-gray-500">
                            {item.product.weight} &bull; {item.product.origin}
                          </p>
                          {discountLabel && (
                            <span className="inline-block mt-1 text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                              {discountLabel}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} className="text-gray-400 hover:text-red-500" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-2 bg-white rounded-full border border-gray-200">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            disabled={item.quantity <= 6}
                            className="p-2 rounded-l-full hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-10 text-center font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-2 rounded-r-full hover:bg-gray-50 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="text-right">
                          {hasDiscount && (
                            <p className="text-sm text-gray-400 line-through">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                          )}
                          <p className="font-bold text-gray-900">
                            {formatPrice(discountedPrice * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100 sticky top-24">
                <h2 className="font-bold text-lg text-gray-900 mb-6">
                  Resumen del pedido
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">
                      Subtotal ({totalUnits} uds)
                    </span>
                    <span className="font-medium text-gray-700">
                      {formatPrice(totalPrice)}
                    </span>
                  </div>
                  {totalSavings > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-green-600 flex items-center gap-1">
                        <Tag size={14} />
                        Descuento
                      </span>
                      <span className="font-semibold text-green-600">
                        -{formatPrice(totalSavings)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Envío</span>
                    <span
                      className={`font-medium ${
                        freeShipping ? "text-green-600" : "text-gray-700"
                      }`}
                    >
                      {freeShipping ? "GRATIS" : "Calculado al checkout"}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900 text-lg">
                      Total
                    </span>
                    <span className="font-black text-2xl text-gray-900">
                      {formatPrice(discountedTotal)}
                    </span>
                  </div>
                </div>

                <button className="w-full bg-[#2D5016] text-white py-4 rounded-full font-bold text-base hover:bg-[#1a3a0a] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-green-900/20">
                  Finalizar Compra
                </button>

                {!freeShipping && (
                  <div className="mt-4 p-3 bg-green-50 rounded-xl text-center">
                    <p className="text-xs text-green-700 font-medium">
                      Agrega {12 - totalUnits} unidades más para envío gratis
                    </p>
                  </div>
                )}

                <div className="mt-6 space-y-3">
                  {[
                    { icon: Truck, text: "Envío con cadena de frío" },
                    { icon: Shield, text: "Compra segura y garantizada" },
                  ].map((item) => (
                    <div
                      key={item.text}
                      className="flex items-center gap-2 text-xs text-gray-500"
                    >
                      <item.icon size={14} className="text-gray-400" />
                      {item.text}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
