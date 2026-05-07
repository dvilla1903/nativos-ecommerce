"use client";

import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice, getDiscountedPrice, getDiscountLabel } from "@/lib/products";
import Link from "next/link";

export default function CartSidebar() {
  const { items, removeFromCart, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  const discountedTotal = items.reduce(
    (sum, item) => sum + getDiscountedPrice(item.product.price, item.quantity) * item.quantity,
    0
  );

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-50 transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <ShoppingBag size={22} className="text-[#2D5016]" />
            <h2 className="text-lg font-bold text-gray-900">Tu Carrito</h2>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={48} className="text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium text-lg mb-2">Tu carrito está vacío</p>
              <p className="text-gray-400 text-sm mb-6">
                Agrega al menos 6 unidades de pulpa para comenzar
              </p>
              <Link
                href="/pulpas"
                onClick={() => setIsCartOpen(false)}
                className="bg-[#2D5016] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1a3a0a] transition-colors"
              >
                Ver Pulpas
              </Link>
            </div>
          ) : (
            <div className="space-y-6">
              {items.map((item) => {
                const discountLabel = getDiscountLabel(item.quantity);
                const discountedPrice = getDiscountedPrice(item.product.price, item.quantity);
                const hasDiscount = discountedPrice < item.product.price;

                return (
                  <div key={item.product.id} className="flex gap-4 pb-6 border-b border-gray-100">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-gray-900 text-sm">
                            {item.product.name}
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">{item.product.weight}</p>
                          {discountLabel && (
                            <span className="inline-block mt-1 text-xs font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                              {discountLabel}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="p-1 hover:bg-red-50 rounded transition-colors"
                        >
                          <Trash2 size={16} className="text-gray-400 hover:text-red-500" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2 bg-gray-100 rounded-full">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            disabled={item.quantity <= 6}
                            className="p-1.5 rounded-full hover:bg-gray-200 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1.5 rounded-full hover:bg-gray-200 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <div className="text-right">
                          {hasDiscount && (
                            <p className="text-xs text-gray-400 line-through">
                              {formatPrice(item.product.price * item.quantity)}
                            </p>
                          )}
                          <p className="font-bold text-gray-900 text-sm">
                            {formatPrice(discountedPrice * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 p-6 space-y-4">
            {discountedTotal < totalPrice && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Descuento</span>
                <span className="font-semibold text-green-600">
                  -{formatPrice(totalPrice - discountedTotal)}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center">
              <span className="text-base font-semibold text-gray-700">Total</span>
              <span className="text-xl font-bold text-gray-900">
                {formatPrice(discountedTotal)}
              </span>
            </div>
            <p className="text-xs text-gray-500 text-center">
              Envío calculado al finalizar la compra
            </p>
            <button className="w-full bg-[#2D5016] text-white py-4 rounded-full font-bold text-base hover:bg-[#1a3a0a] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg">
              Finalizar Compra
            </button>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-full text-center text-sm text-gray-500 hover:text-gray-700 py-2 transition-colors"
            >
              Continuar Comprando
            </button>
          </div>
        )}
      </div>
    </>
  );
}
