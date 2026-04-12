import { useEffect, useRef, useState } from 'react';
import { 
  BookOpen, 
  Code, 
  Layout, 
  Database, 
  Palette, 
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

/**
 * ============================================
 * EXPERIENCIA / PROCESO DE APRENDIZAJE SECTION
 * Timeline del proceso de aprendizaje y crecimiento
 * ============================================
 */

interface LearningItem {
  icon: React.ElementType;
  title: string;
  description: string;
  achievements: string[];
  color: string;
}

const Experience = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const learningItems: LearningItem[] = [
    {
      icon: BookOpen,
      title: 'Fundamentos del Desarrollo Web',
      description: 'Comencé mi viaje aprendiendo las bases sólidas del desarrollo web frontend.',
      achievements: [
        'Estructura HTML semántica',
        'Estilos CSS modernos',
        'Principios de diseño web',
      ],
      color: 'blue',
    },
    {
      icon: Code,
      title: 'Programación con JavaScript',
      description: 'Aprendiendo a dar vida a las páginas con interactividad y lógica.',
      achievements: [
        'Sintaxis y estructuras de control',
        'Manipulación del DOM',
        'Eventos y funciones',
      ],
      color: 'yellow',
    },
    {
      icon: Layout,
      title: 'Creación de Páginas Web',
      description: 'Practicando con proyectos reales y landing pages profesionales.',
      achievements: [
        'Landing pages responsivas',
        'Interfaces modernas',
        'Optimización de rendimiento',
      ],
      color: 'purple',
    },
    {
      icon: Database,
      title: 'Bases de Datos y Backend',
      description: 'Expandiendo mis conocimientos hacia el almacenamiento de datos.',
      achievements: [
        'Modelado de datos',
        'Consultas SQL básicas',
        'Conceptos de APIs',
      ],
      color: 'green',
    },
    {
      icon: Palette,
      title: 'UI/UX y Diseño Moderno',
      description: 'Desarrollando ojo para el diseño y experiencia de usuario.',
      achievements: [
        'Principios de usabilidad',
        'Diseño con Figma',
        'Tendencias modernas',
      ],
      color: 'pink',
    },
    {
      icon: TrendingUp,
      title: 'Mejora Continua',
      description: 'Comprometido con el aprendizaje constante y el crecimiento profesional.',
      achievements: [
        'Nuevas tecnologías',
        'Mejores prácticas',
        'Proyectos personales',
      ],
      color: 'red',
    },
  ];

  const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
    blue: { 
      bg: 'bg-blue-500/10', 
      text: 'text-blue-400', 
      border: 'border-blue-500/30',
      glow: 'shadow-blue-500/20'
    },
    yellow: { 
      bg: 'bg-yellow-500/10', 
      text: 'text-yellow-400', 
      border: 'border-yellow-500/30',
      glow: 'shadow-yellow-500/20'
    },
    purple: { 
      bg: 'bg-purple-500/10', 
      text: 'text-purple-400', 
      border: 'border-purple-500/30',
      glow: 'shadow-purple-500/20'
    },
    green: { 
      bg: 'bg-green-500/10', 
      text: 'text-green-400', 
      border: 'border-green-500/30',
      glow: 'shadow-green-500/20'
    },
    pink: { 
      bg: 'bg-pink-500/10', 
      text: 'text-pink-400', 
      border: 'border-pink-500/30',
      glow: 'shadow-pink-500/20'
    },
    red: { 
      bg: 'bg-red-500/10', 
      text: 'text-red-400', 
      border: 'border-red-500/30',
      glow: 'shadow-red-500/20'
    },
  };

  return (
    <section
      ref={sectionRef}
      id="experiencia"
      className="section relative overflow-hidden"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-neon-purple/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full glass text-neon-purple text-sm font-medium mb-4">
            Mi Camino
          </span>
          <h2 className="section-title">
            Proceso de <span className="text-gradient">Aprendizaje</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Un recorrido por mi evolución como desarrollador web, 
            desde los fundamentos hasta las tecnologías avanzadas.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-purple via-neon-blue to-neon-green mx-auto mt-6 rounded-full" />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Línea central */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-neon-blue/50 via-neon-purple/50 to-neon-green/50 hidden sm:block" />
          
          {/* Items del timeline */}
          <div className="space-y-8 md:space-y-12">
            {learningItems.map((item, index) => {
              const Icon = item.icon;
              const colors = colorMap[item.color];
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 transition-all duration-700 ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-12'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Punto del timeline */}
                  <div className={`absolute left-4 md:left-1/2 w-4 h-4 rounded-full ${colors.bg} border-2 ${colors.border} transform -translate-x-1/2 hidden sm:block z-10`}>
                    <div className={`w-full h-full rounded-full ${colors.bg} animate-pulse`} />
                  </div>

                  {/* Contenido */}
                  <div className={`flex-1 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:order-2'}`}>
                    <div className={`glass-card p-6 group hover:border-opacity-60 transition-all duration-500 hover:-translate-y-1 ${colors.border} border`}>
                      {/* Icono y título */}
                      <div className={`flex items-center gap-4 mb-4 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                        <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 shadow-lg ${colors.glow}`}>
                          <Icon className={`w-6 h-6 ${colors.text}`} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-gradient-blue transition-colors duration-300">
                          {item.title}
                        </h3>
                      </div>

                      {/* Descripción */}
                      <p className={`text-gray-600 mb-4 ${isEven ? 'md:text-right' : ''}`}>
                        {item.description}
                      </p>

                      {/* Logros */}
                      <div className={`space-y-2 ${isEven ? 'md:text-right' : ''}`}>
                        {item.achievements.map((achievement, achIndex) => (
                          <div 
                            key={achIndex} 
                            className={`flex items-center gap-2 text-sm ${colors.text} ${isEven ? 'md:flex-row-reverse' : ''}`}
                          >
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Espacio vacío para el otro lado */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>

        {/* Mensaje final */}
        <div className={`mt-16 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-block glass-card px-8 py-6">
            <p className="text-gray-800 text-lg mb-2">
              "El aprendizaje nunca se detiene"
            </p>
            <p className="text-neon-blue text-sm">
              Cada día es una nueva oportunidad para crecer como desarrollador.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
