"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Camera,
  Send,
  MessageCircle,
  Clock,
} from "lucide-react";

export default function ContactoPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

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
              Contacto
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mb-4">
              Hablemos
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              ¿Tienes preguntas sobre nuestras pulpas, pedidos mayoristas o
              simplemente quieres saludarnos? Estamos aquí para ti.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Información de Contacto
              </h2>

              <div className="space-y-6 mb-10">
                {[
                  {
                    icon: MessageCircle,
                    label: "WhatsApp",
                    value: "Escríbenos por WhatsApp",
                    detail: "Respuesta inmediata",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "info@pulpasnativos.com",
                    detail: "Respondemos en 24h",
                  },
                  {
                    icon: Camera,
                    label: "Instagram",
                    value: "@pulpasnativos",
                    detail: "Síguenos para recetas y tips",
                  },
                  {
                    icon: MapPin,
                    label: "Ubicación",
                    value: "Colombia",
                    detail: "Envíos a todo el país",
                  },
                  {
                    icon: Clock,
                    label: "Horario",
                    value: "Lun - Vie: 8am - 6pm",
                    detail: "Sáb: 9am - 2pm",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#f0f7e6] flex items-center justify-center flex-shrink-0">
                      <item.icon size={20} className="text-[#2D5016]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-semibold uppercase">
                        {item.label}
                      </p>
                      <p className="font-semibold text-gray-900">{item.value}</p>
                      <p className="text-sm text-gray-500">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-green-50 rounded-2xl p-6 border border-green-100">
                <h3 className="font-bold text-gray-900 mb-2">
                  ¿Prefieres WhatsApp?
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  La forma más rápida de comunicarte con nosotros. Pedidos,
                  consultas y soporte al instante.
                </p>
                <button className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-bold text-sm hover:bg-[#20bd5a] transition-colors">
                  <MessageCircle size={18} />
                  Abrir WhatsApp
                </button>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-gray-50 rounded-3xl p-8 sm:p-10 border border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">
                  Envíanos un mensaje
                </h2>
                <p className="text-gray-500 text-sm mb-8">
                  Completa el formulario y te responderemos lo antes posible
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Send size={24} className="text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      ¡Mensaje enviado!
                    </h3>
                    <p className="text-gray-500">
                      Te responderemos lo antes posible.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Nombre
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Tu nombre"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2D5016] focus:border-transparent text-sm transition-all"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                          Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="tu@email.com"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2D5016] focus:border-transparent text-sm transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Teléfono (opcional)
                      </label>
                      <input
                        type="tel"
                        placeholder="+57 300 000 0000"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2D5016] focus:border-transparent text-sm transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Asunto
                      </label>
                      <select className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2D5016] focus:border-transparent text-sm transition-all text-gray-600">
                        <option value="">Selecciona un asunto</option>
                        <option value="pedido">Consulta sobre pedidos</option>
                        <option value="producto">Información de productos</option>
                        <option value="mayorista">Pedidos mayoristas</option>
                        <option value="envio">Seguimiento de envío</option>
                        <option value="otro">Otro</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Mensaje
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Cuéntanos en qué podemos ayudarte..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2D5016] focus:border-transparent text-sm transition-all resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-[#2D5016] text-white py-4 rounded-full font-bold text-base hover:bg-[#1a3a0a] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-green-900/20 flex items-center justify-center gap-2"
                    >
                      <Send size={18} />
                      Enviar Mensaje
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
