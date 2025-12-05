import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Detecta si estás en la sección Mercadea
  const isMercadea = location.pathname.startsWith("/mercadea");

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`shadow-md sticky top-0 z-50 transition-all duration-300 
      ${isMercadea ? "bg-orange-600 text-white" : "bg-sinemBlack text-sinemYellow"}`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 py-4">

        {/* LOGO dinámico según la ruta */}
        <img
          src={isMercadea ? "/images/mercadea_logo.jpeg" : "/images/sinem_logo.png"}
          className="h-8 sm:h-10 cursor-pointer transition-transform duration-300 hover:scale-105"
          onClick={() => (window.location.href = "/")}
          alt="Logo"
        />

        {/* LINKS - Desktop */}
        <div className={`hidden md:flex space-x-6 lg:space-x-8 font-semibold`}>
          <Link
            className={`hover:opacity-80 transition ${isMercadea ? "text-white" : "text-sinemYellow"}`}
            to="/"
          >
            Inicio
          </Link>

          <Link
            className={`hover:opacity-80 transition ${isMercadea ? "text-white" : "text-sinemYellow"}`}
            to="/about-us"
          >
            Quiénes Somos
          </Link>

          <Link
            className={`hover:opacity-80 transition ${isMercadea ? "text-white" : "text-sinemYellow"}`}
            to="/our-works"
          >
            Trabajos
          </Link>

          <Link
            className={`hover:opacity-80 transition ${isMercadea ? "text-white" : "text-sinemYellow"}`}
            to="/mercadea"
          >
            Mercadea
          </Link>
        </div>

        {/* Botón Menú Hamburguesa - Mobile */}
        <button
          onClick={toggleMenu}
          className={`md:hidden p-2 rounded-md ${isMercadea ? "text-white hover:bg-orange-700" : "text-sinemYellow hover:bg-gray-800"}`}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Menú Mobile */}
      {isMenuOpen && (
        <div className={`md:hidden ${isMercadea ? "bg-orange-600" : "bg-sinemBlack"} border-t ${isMercadea ? "border-orange-500" : "border-gray-700"}`}>
          <div className="px-4 py-4 space-y-3">
            <Link
              className={`block py-2 px-4 rounded-md hover:opacity-80 transition font-semibold ${isMercadea ? "text-white hover:bg-orange-700" : "text-sinemYellow hover:bg-gray-800"}`}
              to="/"
              onClick={closeMenu}
            >
              Inicio
            </Link>

            <Link
              className={`block py-2 px-4 rounded-md hover:opacity-80 transition font-semibold ${isMercadea ? "text-white hover:bg-orange-700" : "text-sinemYellow hover:bg-gray-800"}`}
              to="/about-us"
              onClick={closeMenu}
            >
              Quiénes Somos
            </Link>

            <Link
              className={`block py-2 px-4 rounded-md hover:opacity-80 transition font-semibold ${isMercadea ? "text-white hover:bg-orange-700" : "text-sinemYellow hover:bg-gray-800"}`}
              to="/our-works"
              onClick={closeMenu}
            >
              Trabajos
            </Link>

            <Link
              className={`block py-2 px-4 rounded-md hover:opacity-80 transition font-semibold ${isMercadea ? "text-white hover:bg-orange-700" : "text-sinemYellow hover:bg-gray-800"}`}
              to="/mercadea"
              onClick={closeMenu}
            >
              Mercadea
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
