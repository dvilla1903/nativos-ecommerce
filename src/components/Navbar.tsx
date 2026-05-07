"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag, Menu, X, Search } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#2D5016] text-white text-center py-2.5 px-4 text-sm font-medium tracking-wide">
        <p>
          ENVÍO GRATIS en pedidos de 12+ unidades | Mínimo de compra: 6
          unidades 🍃
        </p>
      </div>

      {/* Main Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-3">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <img
                src="https://pulpasnativos.com/wp-content/uploads/2025/05/Recurso-9.svg"
                alt="Nativos"
                className="h-12 w-auto"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <Link
                href="/"
                className="text-sm font-semibold text-gray-700 hover:text-[#2D5016] transition-colors tracking-wide uppercase"
              >
                Inicio
              </Link>
              <Link
                href="/pulpas"
                className="text-sm font-semibold text-gray-700 hover:text-[#2D5016] transition-colors tracking-wide uppercase"
              >
                Nuestras Pulpas
              </Link>
              <Link
                href="/nosotros"
                className="text-sm font-semibold text-gray-700 hover:text-[#2D5016] transition-colors tracking-wide uppercase"
              >
                Nosotros
              </Link>
              <Link
                href="/faq"
                className="text-sm font-semibold text-gray-700 hover:text-[#2D5016] transition-colors tracking-wide uppercase"
              >
                FAQ
              </Link>
              <Link
                href="/contacto"
                className="text-sm font-semibold text-gray-700 hover:text-[#2D5016] transition-colors tracking-wide uppercase"
              >
                Contacto
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button className="hidden sm:flex p-2 rounded-lg hover:bg-gray-100 transition-colors" aria-label="Search">
                <Search size={20} className="text-gray-600" />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} className="text-gray-600" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#2D5016] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-4 py-6 space-y-1">
              {[
                { href: "/", label: "Inicio" },
                { href: "/pulpas", label: "Nuestras Pulpas" },
                { href: "/nosotros", label: "Nosotros" },
                { href: "/faq", label: "FAQ" },
                { href: "/contacto", label: "Contacto" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 px-4 text-base font-semibold text-gray-700 hover:text-[#2D5016] hover:bg-green-50 rounded-lg transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
