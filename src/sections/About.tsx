import { useEffect, useRef, useState } from 'react';
import { Code, Lightbulb, Target, GraduationCap } from 'lucide-react';

/**
 * ============================================
 * SOBRE MÍ SECTION
 * Descripción profesional, intereses y objetivos
 * ============================================
 */

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: Code,
      title: 'Desarrollo Web',
      description: 'Aprendiendo tecnologías modernas para crear experiencias digitales increíbles.',
      color: 'blue',
    },
    {
      icon: Lightbulb,
      title: 'Tecnología',
      description: 'Apasionado por explorar nuevas herramientas y soluciones digitales.',
      color: 'green',
    },
    {
      icon: Target,
      title: 'Objetivo',
      description: 'Convertirme en un desarrollador profesional de clase mundial.',
      color: 'red',
    },
    {
      icon: GraduationCap,
      title: 'Aprendizaje',
      description: 'Mejora continua y crecimiento constante en el mundo tech.',
      color: 'purple',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="sobre-mi"
      className="section relative overflow-hidden"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon-blue/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full glass text-neon-blue text-sm font-medium mb-4">
            Conóceme
          </span>
          <h2 className="section-title">
            Sobre <span className="text-gradient">Mí</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Contenido principal */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Descripción profesional */}
          <div className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="group relative overflow-hidden rounded-[var(--radius)] border-2 border-black/45 bg-black/[0.07] p-8 backdrop-blur-xl">
              <div className="absolute inset-0 bg-gradient-to-r from-black/[0.08] via-transparent to-black/[0.08] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              
              <div className="relative z-10">
                <h3 className="mb-4 text-2xl font-bold text-black">
                  Mi Historia
                </h3>
                <p className="mb-4 leading-relaxed text-black">
                  Soy estudiante de <span className="font-semibold text-black">Informática Aplicada</span> con interés en el desarrollo web, 
                  la tecnología y las soluciones digitales. Actualmente estoy aprendiendo 
                  <span className="font-semibold text-black"> HTML</span>, 
                  <span className="font-semibold text-black"> CSS</span>, 
                  <span className="font-semibold text-black"> JavaScript</span>, 
                  <span className="font-semibold text-black"> GitHub</span>, 
                  bases de datos y tecnologías cloud.
                </p>
                <p className="leading-relaxed text-black">
                  Me enfoco en mejorar mis habilidades y crecer como desarrollador profesional. 
                  Cada día es una nueva oportunidad para aprender algo nuevo y acercarme a mi meta 
                  de convertirme en un desarrollador web de excelencia.
                </p>
              </div>
            </div>

            {/* Estadísticas */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '+2', label: 'Años de estudio' },
                { value: '+10', label: 'Proyectos prácticos' },
                { value: '100%', label: 'Dedicación' },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="glass-card p-4 text-center group hover:border-neon-blue/40 transition-all duration-300"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tarjetas de características */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-4 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const colorClasses: Record<string, string> = {
                blue: 'text-neon-blue border-neon-blue/30 hover:border-neon-blue/60',
                green: 'text-neon-green border-neon-green/30 hover:border-neon-green/60',
                red: 'text-neon-red border-neon-red/30 hover:border-neon-red/60',
                purple: 'text-neon-purple border-neon-purple/30 hover:border-neon-purple/60',
              };
              const glowClasses: Record<string, string> = {
                blue: 'group-hover:shadow-glow-blue',
                green: 'group-hover:shadow-glow-green',
                red: 'group-hover:shadow-glow-red',
                purple: 'group-hover:shadow-glow-purple',
              };

              return (
                <div
                  key={index}
                  className={`glass-card p-6 group cursor-pointer transition-all duration-500 hover:-translate-y-2 border ${colorClasses[feature.color]} ${glowClasses[feature.color]}`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-${feature.color}/20 to-transparent flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className={`w-6 h-6`} style={{ color: `hsl(var(--neon-${feature.color}))` }} />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
