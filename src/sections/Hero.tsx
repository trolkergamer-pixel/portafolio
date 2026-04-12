import { useEffect, useRef } from 'react';
import { ChevronDown, Mail, User } from 'lucide-react';

/**
 * ============================================
 * HERO SECTION
 * Sección principal con nombre, título, foto de perfil
 * y botones de navegación
 * ============================================
 */

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animación de entrada al cargar
    const content = contentRef.current;
    const image = imageRef.current;

    if (content) {
      content.style.opacity = '0';
      content.style.transform = 'translateY(30px)';
      setTimeout(() => {
        content.style.transition = 'all 1s ease-out';
        content.style.opacity = '1';
        content.style.transform = 'translateY(0)';
      }, 200);
    }

    if (image) {
      image.style.opacity = '0';
      image.style.transform = 'scale(0.9)';
      setTimeout(() => {
        image.style.transition = 'all 1s ease-out';
        image.style.opacity = '1';
        image.style.transform = 'scale(1)';
      }, 400);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={heroRef}
      id="inicio"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Fondo con gradiente y efectos */}
      <div className="absolute inset-0 bg-gradient-dark">
        {/* Círculos de luz neón */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-neon-red/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-[150px]" />
        
        {/* Grid de fondo */}
        <div className="grid-bg" />
      </div>

      {/* Contenido principal */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Texto y botones */}
          <div ref={contentRef} className="flex-1 text-center lg:text-left">
            {/* Badge de ubicación */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
              <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              <span className="text-sm text-gray-700">República Dominicana</span>
            </div>

            {/* Nombre */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-4 leading-tight">
              <span className="block">John Emilio</span>
              <span className="block text-gradient">Hernandez Menicucci</span>
            </h1>

            {/* Título profesional */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl text-neon-blue font-medium mb-6 glow-text-blue">
              Estudiante de Informática Aplicada
            </h2>
            <p className="text-lg text-gray-600 mb-2">
              Futuro Desarrollador Web
            </p>

            {/* Universidad */}
            <p className="text-sm text-gray-600 mb-8">
              Universidad Católica Nordestana (UCNE)
            </p>

            {/* Introducción corta */}
            <p className="text-base sm:text-lg text-gray-700 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              Apasionado por la tecnología y el desarrollo web. 
              Construyendo el futuro digital, una línea de código a la vez.
            </p>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('contacto')}
                className="group flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-8 py-3 font-semibold text-black shadow-sm transition-all duration-300 hover:border-black/25 hover:bg-neutral-50 hover:shadow-md"
              >
                <Mail className="h-5 w-5 text-black transition-transform group-hover:scale-110" strokeWidth={2} />
                Contacto
              </button>
              <button
                onClick={() => scrollToSection('sobre-mi')}
                className="group flex items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-8 py-3 font-semibold text-black shadow-sm transition-all duration-300 hover:border-black/25 hover:bg-neutral-50 hover:shadow-md"
              >
                <User className="h-5 w-5 text-black transition-transform group-hover:scale-110" strokeWidth={2} />
                Sobre Mí
              </button>
            </div>
          </div>

          {/* Foto de perfil */}
          <div ref={imageRef} className="flex-shrink-0">
            <div className="relative">
              {/* Anillos de halo (negro suave, ~misma intensidad que antes) */}
              <div className="absolute -inset-4 rounded-full bg-black/[0.245] blur-xl animate-pulse" />
              <div
                className="absolute -inset-8 rounded-full bg-black/[0.175] blur-2xl animate-pulse"
                style={{ animationDelay: '0.5s' }}
              />
              
              {/* Contenedor de imagen */}
              <div
                className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-2 border-black/[0.28] shadow-[0_0_20px_hsl(0_0%_0%_/_0.28),0_0_40px_hsl(0_0%_0%_/_0.14)]"
              >
                <img
                  src="/assets/profile.jpg"
                  alt="John Emilio Hernandez Menicucci"
                  className="w-full h-full object-cover"
                />
                {/* Overlay gradiente */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              </div>

              {/* Elementos decorativos */}
              <div className="absolute -top-4 -right-4 w-8 h-8 border-t-2 border-r-2 border-black/[0.35] rounded-tr-lg" />
              <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-2 border-l-2 border-black/[0.35] rounded-bl-lg" />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-xs text-gray-600">Desplaza para explorar</span>
          <ChevronDown className="w-5 h-5 text-neon-blue" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
