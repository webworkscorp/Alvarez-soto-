/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

export default function App() {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="bg-white text-gray-900 antialiased overflow-x-hidden">
      {/* Sección Hero Principal */}
      <motion.header 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative w-full h-[75vh] min-h-[500px]"
      >
        {/* Imagen de fondo con superposición oscura */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('https://i.imgur.com/FtwXP2i.jpeg')",
          }}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Degradado para fusionar con la sección inferior */}
        <div className="absolute bottom-0 left-0 w-full h-24 md:h-40 bg-gradient-to-t from-white via-white/20 to-transparent pointer-events-none z-0"></div>

        {/* Navegación lateral derecha (Pegada al borde de la pantalla) */}
        <nav className="absolute top-1/4 right-8 lg:right-12 hidden lg:flex flex-col space-y-4 text-xs tracking-widest text-white/70 font-medium z-20">
          <a href="#" className="text-white hover:text-white transition">
            HOME
          </a>
          <a href="#" className="hover:text-white transition">
            PAGES
          </a>
          <a href="#" className="hover:text-white transition">
            PORTFOLIO
          </a>
          <a href="#" className="hover:text-white transition">
            BLOG
          </a>
          <a href="#" className="hover:text-white transition">
            SHOP
          </a>
          <a href="#" className="hover:text-white transition">
            LANDING
          </a>
        </nav>

        {/* Botones flotantes laterales (Pegados al borde de la pantalla) */}
        <div className="absolute top-1/2 right-0 transform -translate-y-1/2 flex flex-col z-20 shadow-md">
          {/* Facebook */}
          <a
            href="https://www.facebook.com/share/1C7VPEiv3i/?mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-2.5 text-[#003366] hover:bg-[#1877F2] hover:text-white transition flex justify-center items-center border-b border-gray-100"
            title="Facebook"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          {/* WhatsApp */}
          <a
            href="https://wa.me/50662519042"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-2.5 text-[#003366] hover:bg-[#25D366] hover:text-white transition flex justify-center items-center border-b border-gray-100"
            title="WhatsApp"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
          </a>
          {/* Gmail */}
          <a
            href="mailto:henryalvarezmadrigal@hotmail.com"
            className="bg-white p-2.5 text-[#003366] hover:bg-[#EA4335] hover:text-white transition flex justify-center items-center"
            title="Gmail"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              viewBox="0 0 24 24"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>
        </div>

        {/* Barra superior e interior del Hero */}
        <div className="relative h-full w-full px-6 lg:px-12 flex flex-col justify-between pt-2 pb-10 z-10">
          {/* Fila superior: Logo y texto pequeño */}
          <div className="flex justify-between items-start w-full">
            {/* Logo */}
            <div className="flex items-center -mt-4 md:-mt-6">
              <img 
                src="https://i.imgur.com/ftpk8GF.png" 
                alt="Logo" 
                className="h-24 md:h-32 w-auto object-contain" 
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Contenido principal inferior izquierdo */}
          <div className="max-w-lg text-white mb-8">
            <h1 className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tight mb-4">
              Su Proyecto
              <br />
              En Las Mejores
              <br />
              Manos.
            </h1>
            <p className="text-base md:text-xl text-white/90 max-w-xl mb-6">
              &bull; Cada obra es evidencia de nuestro compromiso con la excelencia.
            </p>
          </div>
        </div>
      </motion.header>

      {/* Sección de Características / Servicios */}
      <motion.section 
        {...fadeIn}
        className="py-16 px-6 lg:px-12 w-full max-w-7xl mx-auto"
      >
        {/* Título principal de la sección */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-medium tracking-tight text-gray-900 max-w-3xl leading-tight mb-12">
          Cada proyecto que firmamos lleva el respaldo de años de experiencia y la precisión que su inversión merece.
        </h2>

        {/* Cuadrícula de servicios */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Item 1: Comercial */}
          <div>
            <svg
              className="w-12 h-12 mb-4 thin-icon text-gray-800"
              viewBox="0 0 64 64"
            >
              <path d="M10 50 L10 20 Q15 15 25 20 T40 15 T54 25 L54 50 Z" />
              <path
                d="M15 25 L15 50 M25 22 L25 50 M35 19 L35 50 M45 21 L45 50"
                strokeDasharray="2 2"
              />
              <path d="M5 50 L59 50" />
            </svg>
            <h3 className="text-lg font-semibold mb-2">Commercial</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Edificios, locales y espacios empresariales construidos con los estándares técnicos y los tiempos que su negocio exige.
            </p>
          </div>

          {/* Item 2: Residencial */}
          <div>
            <svg
              className="w-12 h-12 mb-4 thin-icon text-gray-800"
              viewBox="0 0 64 64"
            >
              <rect x="16" y="24" width="32" height="26" />
              <path d="M10 24 L32 10 L54 24" />
              <rect x="28" y="34" width="8" height="16" />
              <path d="M5 50 L59 50" />
            </svg>
            <h3 className="text-lg font-semibold mb-2">Residencial</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Su hogar diseñado y construido desde cero — con planos, permisos y cada detalle bajo control.
            </p>
          </div>

          {/* Item 3: Industrial */}
          <div>
            <svg
              className="w-12 h-12 mb-4 thin-icon text-gray-800"
              viewBox="0 0 64 64"
            >
              <path d="M10 50 V28 l14 10 V22 l14 10 V16 l16 10 V50 Z" />
              <path d="M44 16 V8 h6 v12" />
              <path d="M5 50 L59 50" />
              <rect x="16" y="40" width="6" height="10" />
              <rect x="30" y="40" width="6" height="10" />
              <rect x="44" y="40" width="6" height="10" />
            </svg>
            <h3 className="text-lg font-semibold mb-2">Industrial</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Bodegas, plantas y estructuras de gran escala ejecutadas con ingeniería de alto rendimiento y precisión técnica.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Sección Sobre Nosotros */}
      <motion.section 
        {...fadeIn}
        className="py-20 px-6 lg:px-12 w-full max-w-7xl mx-auto border-t border-gray-100"
      >
        <div className="flex flex-col lg:flex-row gap-16 lg:items-start items-center">
          {/* Columna de Imagen */}
          <div className="w-full lg:w-1/2 relative">
            <div className="flex items-center justify-center">
              <img
                src="https://i.imgur.com/E5XjnN2.png"
                alt="About AS Architecture"
                className="w-[90%] md:w-[85%] lg:w-[80%] h-auto object-contain drop-shadow-2xl origin-center"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Elemento decorativo con estadísticas */}
            <div className="hidden md:flex absolute -bottom-8 -right-8 w-48 h-48 bg-[#003366] p-8 flex-col justify-center text-white shadow-xl z-10">
              <span className="text-5xl font-bold mb-2">10+</span>
              <span className="text-sm font-light opacity-90 leading-tight">años de<br/>experiencia</span>
            </div>
          </div>

          {/* Columna de Texto */}
          <div className="w-full lg:w-1/2 flex flex-col lg:pt-12 lg:pl-8">
            <h4 className="text-[#003366] text-xs font-bold tracking-widest uppercase mb-4">
              NOSOTROS
            </h4>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-gray-900 mb-6 leading-tight">
              Construimos proyectos. Acompañamos personas
            </h2>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-6">
              En Álvarez & Soto Ingeniería y Construcción somos una empresa costarricense especializada en soluciones integrales para proyectos constructivos — desde el primer plano hasta la entrega final.
            </p>
            <p className="text-gray-600 text-lg md:text-xl leading-relaxed mb-10">
              Cada cliente recibe acompañamiento personalizado en cada etapa. No solo construimos — asesoramos, gestionamos y nos aseguramos de que su inversión esté protegida en todo momento.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Sección Nuestros Servicios */}
      <motion.section 
        {...fadeIn}
        className="py-20 px-6 lg:px-12 w-full max-w-7xl mx-auto border-t border-gray-100"
      >
        <div className="text-center mb-16">
          <h4 className="text-[#003366] text-xs font-bold tracking-widest uppercase mb-4">
            NUESTROS SERVICIOS
          </h4>
          <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-gray-900 mb-4">
            Soluciones integrales para cada etapa de su proyecto.
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg md:text-xl">
            Todo lo que necesita, en un solo lugar — desde el diseño hasta la entrega.
          </p>
        </div>

        <div className="flex justify-center">
          {/* Package 2 - Highlighted (Now the only one) */}
          <div className="w-full max-w-md border-2 border-[#003366] p-8 flex flex-col bg-[#003366] text-white shadow-xl relative mt-8">
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-[#003366] text-xs font-bold tracking-widest uppercase py-1 px-4 border border-[#003366]">SERVICIO COMPLETO</div>
            <ul className="flex flex-col gap-4 mb-8 text-sm text-blue-50 mt-4">
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Trámite de planos ante el CFIA</li>
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Trámite de bonos de vivienda</li>
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Diseños arquitectónicos</li>
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Construcción en general</li>
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Construcción comercial, residencial e industrial</li>
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Ampliaciones y remodelaciones</li>
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Gestión de permisos municipales</li>
              <li className="flex items-start gap-3"><svg className="w-5 h-5 text-white shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg> Asesorías personalizadas gratuitas</li>
            </ul>
          </div>
        </div>
      </motion.section>

      {/* Sección Previsualización de Proyectos */}
      <motion.section 
        {...fadeIn}
        className="bg-[#fafafa] py-16 px-6 lg:px-12"
      >
        <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          {/* Columna Izquierda: Título y controles */}
          <div className="lg:w-1/4 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-medium tracking-tight mb-3">
                Nuestros Proyectos
              </h2>
            </div>

            {/* Indicadores de Slider inferiores */}
            <div className="hidden lg:flex space-x-2 mt-auto pb-4">
              <div className="w-1 h-1 bg-black rounded-none"></div>
              <div className="w-1 h-1 border border-black rounded-none"></div>
              <div className="w-1 h-1 border border-black rounded-none"></div>
            </div>
          </div>

          {/* Columna Derecha: Galería de imágenes (Grid) */}
          <div className="lg:w-3/4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {/* Proyecto 1 */}
            <div className="overflow-hidden group bg-gray-100 aspect-[4/3] flex items-center justify-center border border-gray-200">
              <span className="text-5xl text-gray-300 font-light">?</span>
            </div>
            {/* Proyecto 2 */}
            <div className="overflow-hidden group bg-gray-100 aspect-[4/3] flex items-center justify-center border border-gray-200">
              <span className="text-5xl text-gray-300 font-light">?</span>
            </div>
            {/* Proyecto 3 */}
            <div className="overflow-hidden group bg-gray-100 aspect-[4/3] flex items-center justify-center border border-gray-200">
              <span className="text-5xl text-gray-300 font-light">?</span>
            </div>
            {/* Proyecto 4 */}
            <div className="overflow-hidden group bg-gray-100 aspect-[4/3] flex items-center justify-center border border-gray-200">
              <span className="text-5xl text-gray-300 font-light">?</span>
            </div>
            {/* Proyecto 5 */}
            <div className="overflow-hidden group bg-gray-100 aspect-[4/3] flex items-center justify-center border border-gray-200">
              <span className="text-5xl text-gray-300 font-light">?</span>
            </div>
            {/* Proyecto 6 */}
            <div className="overflow-hidden group bg-gray-100 aspect-[4/3] flex items-center justify-center border border-gray-200">
              <span className="text-5xl text-gray-300 font-light">?</span>
            </div>
          </div>

          {/* Indicadores de Slider para Móvil */}
          <div className="flex lg:hidden space-x-2 mt-6">
            <div className="w-1.5 h-1.5 bg-black rounded-none"></div>
            <div className="w-1.5 h-1.5 border border-black rounded-none"></div>
            <div className="w-1.5 h-1.5 border border-black rounded-none"></div>
          </div>
        </div>
      </motion.section>

      {/* Sección Contacto / Formulario Rediseñada */}
      <motion.section 
        {...fadeIn}
        className="py-24 px-6 lg:px-12 bg-white"
      >
        <div className="w-full max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h4 className="text-[#003366] text-xs font-bold tracking-[0.2em] uppercase mb-4">
              CONTACTO
            </h4>
            <h2 className="text-3xl md:text-4xl font-light tracking-tight text-gray-900">
              Su proyecto empieza con una conversación.
            </h2>
          </div>

          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 gap-8">
              <div className="relative group">
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder=" "
                  className="peer w-full bg-transparent border-b border-gray-300 py-3 text-gray-900 focus:outline-none focus:border-[#003366] transition-colors placeholder-transparent"
                  required
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[#003366] peer-focus:text-xs pointer-events-none"
                >
                  Nombre
                </label>
              </div>

              <div className="relative group">
                <textarea 
                  id="message" 
                  name="message" 
                  rows={4}
                  placeholder=" "
                  className="peer w-full bg-transparent border-b border-gray-300 py-3 text-gray-900 focus:outline-none focus:border-[#003366] transition-colors placeholder-transparent resize-none"
                  required
                ></textarea>
                <label 
                  htmlFor="message" 
                  className="absolute left-0 -top-3.5 text-gray-500 text-xs transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-[#003366] peer-focus:text-xs pointer-events-none"
                >
                  Detalle de la consulta
                </label>
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <button 
                type="submit"
                className="group relative inline-flex items-center justify-center px-12 py-4 bg-[#003366] text-white text-xs font-bold tracking-widest uppercase overflow-hidden transition-all hover:bg-[#002244]"
              >
                <span className="relative z-10">Solicitar asesoría gratis</span>
              </button>
            </div>
          </form>
        </div>
      </motion.section>

      {/* Footer / Pie de Página */}
      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="bg-[#0a0a0a] text-white py-20 px-6 lg:px-12"
      >
        <div className="w-full max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
            {/* Logo y Descripción */}
            <div className="md:col-span-1">
              <div className="mb-6">
                <img 
                  src="https://i.imgur.com/eXxADzq.png" 
                  alt="AS Architecture Logo" 
                  className="h-20 w-auto object-contain brightness-0 invert"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-gray-500 text-xs leading-relaxed max-w-xs">
                Construimos proyectos que perduran. Cada obra refleja nuestro compromiso con la ingeniería de calidad y la confianza de nuestros clientes.
              </p>
            </div>

            {/* Contacto */}
            <div>
              <h5 className="text-xs font-bold tracking-widest uppercase mb-6 text-gray-400">CONTACTO</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li>
                  <a href="mailto:henryalvarezmadrigal@hotmail.com" className="hover:text-white transition-colors">henryalvarezmadrigal@hotmail.com</a>
                </li>
                <li>
                  <a href="tel:+50662519042" className="hover:text-white transition-colors">+506 6251 9042</a>
                </li>
                <li className="flex items-center gap-2 text-gray-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </li>
              </ul>
            </div>

            {/* Redes Sociales */}
            <div>
              <h5 className="text-xs font-bold tracking-widest uppercase mb-6 text-gray-400">Follow Us</h5>
              <div className="flex gap-6 text-gray-500">
                <a href="https://www.facebook.com/share/1C7VPEiv3i/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="Facebook">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a href="https://wa.me/50662519042" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors" title="WhatsApp">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
                <a href="mailto:henryalvarezmadrigal@hotmail.com" className="hover:text-white transition-colors" title="Gmail">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Derechos Reservados */}
          <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[10px] text-gray-600 tracking-widest uppercase">
              © 2026 Álvarez & Soto ingeniería y construcción
            </p>
            <div className="flex gap-8 text-[10px] text-gray-600 tracking-widest uppercase">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
