import Link from "next/link";
import { Camera, Play, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a2e0a] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold mb-3">
              Únete a la comunidad Nativos
            </h3>
            <p className="text-green-200/80 mb-8">
              Recibe recetas exclusivas, tips de salud y ofertas especiales
              directamente en tu correo.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent text-sm"
              />
              <button className="px-8 py-3.5 bg-white text-[#2D5016] rounded-full font-bold text-sm hover:bg-green-100 transition-colors whitespace-nowrap">
                Suscribirme
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src="https://pulpasnativos.com/wp-content/uploads/2025/05/Recurso-9.svg"
              alt="Nativos"
              className="h-14 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-green-200/70 text-sm leading-relaxed mb-6">
              Del campo a tu vaso. Conservamos la frescura natural de cada fruta
              sin aditivos ni conservantes.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/pulpasnativos"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Camera size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Play size={18} />
              </a>
              <a
                href="mailto:info@pulpasnativos.com"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-6">
              Tienda
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/pulpas", label: "Todas las Pulpas" },
                { href: "/pulpas?cat=exoticas", label: "Pulpas Exóticas" },
                { href: "/pulpas?cat=clasicas", label: "Pulpas Clásicas" },
                { href: "/pulpas?cat=super", label: "Superalimentos" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-green-200/70 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-6">
              Empresa
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/nosotros", label: "Nuestra Historia" },
                { href: "/faq", label: "Preguntas Frecuentes" },
                { href: "/contacto", label: "Contacto" },
                { href: "#", label: "Política de Envíos" },
                { href: "#", label: "Términos y Condiciones" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-green-200/70 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider mb-6">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-green-400 mt-1 shrink-0" />
                <span className="text-green-200/70 text-sm">
                  Colombia
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-green-400 mt-1 shrink-0" />
                <span className="text-green-200/70 text-sm">
                  WhatsApp disponible
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-green-400 mt-1 shrink-0" />
                <span className="text-green-200/70 text-sm">
                  info@pulpasnativos.com
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-green-200/50 text-xs">
              &copy; 2026 Pulpas Nativos. Todos los derechos reservados.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-green-200/50 text-xs">100% Natural</span>
              <span className="text-green-200/30">|</span>
              <span className="text-green-200/50 text-xs">Sin Conservantes</span>
              <span className="text-green-200/30">|</span>
              <span className="text-green-200/50 text-xs">Hecho en Colombia 🇨🇴</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
