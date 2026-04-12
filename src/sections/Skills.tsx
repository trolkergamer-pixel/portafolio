import { useEffect, useRef, useState } from 'react';
import { 
  Code2, 
  Palette, 
  Braces, 
  Github, 
  Smartphone, 
  Database, 
  Cloud, 
  Wrench 
} from 'lucide-react';

/**
 * ============================================
 * HABILIDADES SECTION
 * 8 tarjetas modernas con tecnologías y habilidades
 * ============================================
 */

interface Skill {
  name: string;
  icon: React.ElementType;
  level: string;
  description: string;
  color: string;
  glowColor: string;
}

const Skills = () => {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills: Skill[] = [
    {
      name: 'HTML',
      icon: Code2,
      level: 'Intermedio',
      description: 'Estructura semántica y accesible para páginas web modernas.',
      color: 'from-orange-500 to-red-500',
      glowColor: 'shadow-orange-500/30',
    },
    {
      name: 'CSS',
      icon: Palette,
      level: 'Intermedio',
      description: 'Diseño visual, animaciones y estilos responsivos.',
      color: 'from-blue-500 to-cyan-500',
      glowColor: 'shadow-blue-500/30',
    },
    {
      name: 'JavaScript',
      icon: Braces,
      level: 'Básico - Intermedio',
      description: 'Interactividad y lógica de programación dinámica.',
      color: 'from-yellow-400 to-yellow-600',
      glowColor: 'shadow-yellow-400/30',
    },
    {
      name: 'GitHub',
      icon: Github,
      level: 'Básico',
      description: 'Control de versiones y colaboración en proyectos.',
      color: 'from-gray-400 to-gray-600',
      glowColor: 'shadow-gray-400/30',
    },
    {
      name: 'Responsive Design',
      icon: Smartphone,
      level: 'Intermedio',
      description: 'Diseño adaptable a todos los dispositivos y pantallas.',
      color: 'from-purple-500 to-pink-500',
      glowColor: 'shadow-purple-500/30',
    },
    {
      name: 'Bases de Datos',
      icon: Database,
      level: 'Aprendiendo',
      description: 'Gestión y estructura de datos para aplicaciones.',
      color: 'from-green-500 to-emerald-600',
      glowColor: 'shadow-green-500/30',
    },
    {
      name: 'Cloud',
      icon: Cloud,
      level: 'Aprendiendo',
      description: 'Servicios en la nube y despliegue de aplicaciones.',
      color: 'from-sky-400 to-blue-600',
      glowColor: 'shadow-sky-400/30',
    },
    {
      name: 'Herramientas Digitales',
      icon: Wrench,
      level: 'Intermedio',
      description: 'VS Code, Figma, herramientas de productividad y más.',
      color: 'from-red-500 to-rose-600',
      glowColor: 'shadow-red-500/30',
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="habilidades"
      className="section relative overflow-hidden"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-0 w-1/2 h-full bg-gradient-to-r from-neon-blue/5 to-transparent -translate-y-1/2" />
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-neon-red/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-neon-green/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full glass text-neon-green text-sm font-medium mb-4">
            Tecnologías
          </span>
          <h2 className="section-title">
            Mis <span className="text-gradient">Habilidades</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Tecnologías y herramientas que estoy aprendiendo y dominando 
            para crear experiencias digitales excepcionales.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-green via-neon-blue to-neon-purple mx-auto mt-6 rounded-full" />
        </div>

        {/* Grid de habilidades */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className={`skill-card group relative overflow-hidden transition-all duration-700 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                }`}
                style={{ 
                  transitionDelay: `${index * 100}ms`,
                }}
              >
                {/* Icono con gradiente */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-lg ${skill.glowColor}`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Nombre de la habilidad */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gradient-blue transition-colors duration-300">
                  {skill.name}
                </h3>

                {/* Nivel */}
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 bg-gradient-to-r ${skill.color} bg-opacity-20 text-gray-900`}>
                  {skill.level}
                </span>

                {/* Descripción */}
                <p className="text-sm text-gray-600 leading-relaxed">
                  {skill.description}
                </p>

                {/* Barra de progreso decorativa */}
                <div className="mt-4 h-1 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:w-full`}
                    style={{ 
                      width: skill.level === 'Intermedio' ? '60%' : 
                             skill.level === 'Básico - Intermedio' ? '45%' : 
                             skill.level === 'Básico' ? '30%' : '20%'
                    }}
                  />
                </div>

                {/* Efecto de brillo en hover */}
                <div className={`absolute -inset-px bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-xl`} />
              </div>
            );
          })}
        </div>

        {/* Mensaje adicional */}
        <div className={`mt-12 text-center transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-gray-600 text-sm">
            <span className="text-neon-blue">*</span> Siempre aprendiendo nuevas tecnologías y mejorando mis habilidades existentes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
