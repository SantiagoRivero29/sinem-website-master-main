import React from "react";
// Si vas a usar enlaces a los proyectos:
import { Link } from "react-router-dom"; 

export default function OurWorks() {
  const works = [
    { 
      title: "Mercadea",
      description: "Plataforma móvil para fábricas, distribuidores y vendedores mayoristas. Permite publicar productos, administrar ventas y conectar proveedores con compradores.",
      image: "/images/mercadea_logo.jpeg",
      accent: "orange", // Color de acento para la tarjeta
      link: "/proyectos/mercadea"
    },
    { 
      title: "Sistema de Inventarios SH",
      description: "Sistema web avanzado para control de inventario para una tienda de suplementos, Proyecto Integrador Ganador 2 Semestre 2024.",
      image: "/images/shlogo.png",
      accent: "yellow", // Color de acento para la tarjeta
      link: "/proyectos/inventarios-sh"
    },
    // Puedes añadir más proyectos aquí
  ];

  const getAccentColor = (accent) => {
    return accent === 'orange' ? 'border-orange-500 text-orange-400' : 'border-yellow-500 text-yellow-400';
  }

  return (
    <div
      className="relative min-h-screen bg-gray-900 flex items-center py-8 sm:py-12 md:py-20 overflow-hidden"
    >       
      {/* IMAGEN DE FONDO (Opcional, la mostramos con baja opacidad y tinte oscuro) */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/YellowBackgrounds.png)", opacity: 0.1 }}
      ></div>
      {/* Gradiente Oscuro para unificar el fondo */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full">
        
        {/* TÍTULO PRINCIPAL (Fade-in 0) */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-center mb-8 sm:mb-12 md:mb-16 tracking-tight text-white opacity-0 animate-fadeIn px-4">
          Nuestros <span className="text-yellow-400">Proyectos Destacados</span>
        </h2>

        {/* LISTA DE TRABAJOS */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
          {works.map((work, index) => (
            <div
              key={index}
              className={`
                bg-white/5 backdrop-blur-md rounded-2xl shadow-2xl p-4 sm:p-6 
                overflow-hidden ${getAccentColor(work.accent)} border border-white/20
                hover:scale-[1.02] hover:shadow-yellow-500/20
                transition-all duration-300 opacity-0 animate-fadeIn
              `}
              style={{ animationDelay: `${0.3 + index * 0.3}s` }} 
            >
              <div className="flex flex-col md:flex-row gap-4 sm:gap-6">
                
                {/* Contenedor de Imagen/Logo - Mejorado para móviles */}
                <div className="flex-shrink-0 w-full md:w-32 md:h-32 flex items-center justify-center bg-gray-800/50 rounded-lg shadow-lg overflow-hidden min-h-[150px] sm:min-h-[180px] md:min-h-0 mx-auto md:mx-0 max-w-xs md:max-w-none">
                  <img 
                    src={work.image}
                    alt={work.title}
                    className="w-auto h-auto max-w-full max-h-[140px] sm:max-h-[160px] md:max-w-full md:max-h-32 md:w-full md:h-full object-contain p-4 sm:p-5 md:p-2 transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                  />
                </div>
                
                {/* Contenido de Texto */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-white">
                    {work.title}
                  </h3>
                  <p className={`text-xs sm:text-sm font-semibold mb-2 sm:mb-3 ${getAccentColor(work.accent)}`}>
                    {work.accent === 'orange' ? 'Plataforma B2B' : 'Sistema Empresarial'}
                  </p>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4">
                    {work.description}
                  </p>
                  
              
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}