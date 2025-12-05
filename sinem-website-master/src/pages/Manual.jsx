import { Link } from "react-router-dom";

// ---
// --- Componente Manual ---
export default function Manual() {
  
  // ===== CONFIGURACIÓN DE IMÁGENES =====
  // Puedes añadir fácilmente imágenes a cada sección cambiando estos arrays
  // Las imágenes deben estar en la carpeta public/images/
  
  const imagenesUsuarioComun = [
    // Añade aquí las rutas de las imágenes para la sección Usuario Común
    // Ejemplo: "/images/usuario1.png",
    // Ejemplo: "/images/usuario2.jpg",
  ];

  const imagenesVendedor = [
    // Añade aquí las rutas de las imágenes para la sección Vendedor
    // Ejemplo: "/images/vendedor1.png",
    // Ejemplo: "/images/vendedor2.jpg",
  ];

  return (
    // Contenedor principal con fondo
    <div className="relative min-h-screen bg-gray-900 overflow-hidden">
      
      {/* Fondo con Imagen y Gradiente */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/image.png)", opacity: 0.15 }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/90 to-transparent"></div>

      {/* Contenido Principal */}
      <main className="relative z-10 py-12 sm:py-16 md:py-24 max-w-4xl mx-auto px-4 sm:px-6 text-white">
        
        {/* ENCABEZADO */}
        <header className="text-center mb-8 sm:mb-12 opacity-0 animate-fadeIn">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-3 leading-tight px-2">
            Manual de Usuario <span className="text-orange-500">Mercadea</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-400 mt-4 px-4">
            Guía completa para un comercio seguro.
          </p>
        </header>

        {/* SECCIÓN 1: USUARIO COMÚN */}
        <section className="mt-8 sm:mt-12 opacity-0 animate-fadeIn delay-300">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white border-b border-orange-500/50 pb-2 px-2">
            🛒 Usuario Común: Compra con Seguridad
          </h2>
          
          <div className="bg-white/5 backdrop-blur-sm p-6 sm:p-8 rounded-xl space-y-6 border border-white/10">
            
            {/* Subsección 1 */}
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-orange-500 mb-3">
                1. Proceso de Compra con Escrow
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                El monto de tu compra se retiene en una cuenta segura (Escrow) hasta que recibas y apruebes el producto. El sistema garantiza que tu dinero esté protegido en todo momento. Una vez que confirmes la recepción y calidad del producto, el pago se libera automáticamente al vendedor.
              </p>
            </div>
            
            {/* Galería de Imágenes - Usuario Común */}
            {imagenesUsuarioComun.length > 0 && (
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-orange-400 mb-4">Imágenes de Referencia</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {imagenesUsuarioComun.map((imagen, index) => (
                    <div key={index} className="relative rounded-lg overflow-hidden border border-white/20">
                      <img
                        src={imagen}
                        alt={`Usuario común ${index + 1}`}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Subsección 2 */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-semibold text-orange-500 mb-3">
                2. Búsqueda y Selección de Productos
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Navega por nuestro catálogo de productos y utiliza los filtros para encontrar exactamente lo que necesitas. Puedes comparar precios, leer descripciones detalladas y revisar información del vendedor antes de realizar tu compra.
              </p>
            </div>

            {/* Subsección 3 */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-semibold text-orange-500 mb-3">
                3. Seguridad en las Transacciones
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Todas las transacciones están protegidas por nuestro sistema de Escrow. Si hay algún problema con tu compra, puedes abrir una disputa y nuestro equipo te ayudará a resolverla de manera justa y rápida. Tu seguridad es nuestra prioridad.
              </p>
            </div>

          </div>
        </section>

        {/* SECCIÓN 2: VENDEDOR */}
        <section className="mt-8 sm:mt-12 opacity-0 animate-fadeIn delay-600">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white border-b border-orange-500/50 pb-2 px-2">
            📦 Vendedores: Vende con Confianza
          </h2>
          
          <div className="bg-white/5 backdrop-blur-sm p-6 sm:p-8 rounded-xl space-y-6 border border-white/10">
            
            {/* Subsección 1 */}
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-orange-500 mb-3">
                1. Publicación de Productos
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Asegúrate de que las fotos y la descripción del producto sean impecables y precisas. Proporciona toda la información necesaria para que los compradores puedan tomar una decisión informada. Cuanto más detallada sea tu información, más confianza generará en los compradores.
              </p>
            </div>
            
            {/* Galería de Imágenes - Vendedor */}
            {imagenesVendedor.length > 0 && (
              <div className="mt-6">
                <h4 className="text-lg font-semibold text-orange-400 mb-4">Imágenes de Referencia</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {imagenesVendedor.map((imagen, index) => (
                    <div key={index} className="relative rounded-lg overflow-hidden border border-white/20">
                      <img
                        src={imagen}
                        alt={`Vendedor ${index + 1}`}
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* Subsección 2 */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-semibold text-orange-500 mb-3">
                2. Cobro Garantizado
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Una vez que el comprador confirma la recepción del producto, tu pago se libera <strong>automáticamente</strong>. Nunca tendrás que preocuparte por no recibir el dinero. El sistema de Escrow garantiza que el pago esté seguro hasta que la transacción se complete exitosamente.
              </p>
            </div>

            {/* Subsección 3 */}
            <div className="pt-4">
              <h3 className="text-xl sm:text-2xl font-semibold text-orange-500 mb-3">
                3. Gestión de Productos
              </h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Administra tu catálogo de manera sencilla. Puedes actualizar precios, agregar o eliminar productos, y gestionar tu inventario desde tu panel de control. Mantén tu información actualizada para atraer más compradores.
              </p>
            </div>

          </div>
        </section>

        {/* SECCIÓN 3: COMPROBADOR */}
        <section className="mt-8 sm:mt-12 opacity-0 animate-fadeIn delay-900">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white border-b border-orange-500/50 pb-2 px-2">
            ✅ Comprobadores: Garantía de Confianza
          </h2>
          
          <div className="bg-white/5 backdrop-blur-sm p-6 sm:p-8 rounded-xl space-y-6 border border-white/10">
            
            <div className="text-center py-6">
              <h3 className="text-2xl sm:text-3xl font-semibold text-orange-500 mb-4">
                Capacitación Profesional
              </h3>
              <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Como Comprobador, desempeñarás un rol fundamental en nuestro ecosistema de comercio seguro. 
                <strong className="text-orange-400"> Nosotros te capacitaremos completamente</strong> para que puedas realizar tu trabajo con excelencia y confianza.
              </p>
            </div>

            <div className="space-y-4 text-gray-300">
              <p className="text-sm sm:text-base leading-relaxed">
                Recibirás entrenamiento especializado sobre los procesos de verificación de productos, evaluación de calidad, y resolución de disputas. Nuestro programa de capacitación está diseñado para equiparte con todas las herramientas y conocimientos necesarios para garantizar transacciones seguras y justas.
              </p>
              
              <p className="text-sm sm:text-base leading-relaxed">
                Serás parte de un equipo dedicado a mantener los más altos estándares de integridad y profesionalismo. Tu trabajo ayudará a proteger tanto a compradores como a vendedores, creando un ambiente de confianza mutua en nuestra plataforma.
              </p>
              
              <p className="text-sm sm:text-base leading-relaxed text-orange-400 font-semibold">
                Si estás interesado en convertirte en Comprobador, contáctanos para más información sobre nuestro proceso de selección y capacitación.
              </p>
            </div>

          </div>
        </section>
        
        {/* LLAMADA A LA ACCIÓN / VOLVER */}
        <div className="text-center mt-12 sm:mt-16 opacity-0 animate-fadeIn delay-1200 px-4">
          <Link
            to="/mercadea"
            className="inline-flex items-center justify-center bg-orange-600 text-white px-6 sm:px-8 py-3 text-base sm:text-lg font-semibold rounded-full shadow-lg hover:bg-orange-700 transition duration-300 transform hover:scale-105 w-full sm:w-auto"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
            </svg>
            Volver a la Página Principal
          </Link>
        </div>

      </main>

  
      
    </div>
  );
}
