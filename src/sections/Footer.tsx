import { 
  Instagram, 
  Linkedin, 
  Github, 
  Mail,
  Heart,
  Code2
} from 'lucide-react';

/**
 * ============================================
 * FOOTER SECTION
 * Copyright, redes sociales y mensaje profesional
 * ============================================
 */

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Instagram,
      href: 'https://instagram.com/johnemilio.dev',
      label: 'Instagram',
      color: 'hover:text-pink-400 hover:bg-pink-500/10',
    },
    {
      icon: Linkedin,
      href: 'https://linkedin.com/in/john-emilio-hernandez',
      label: 'LinkedIn',
      color: 'hover:text-blue-400 hover:bg-blue-500/10',
    },
    {
      icon: Github,
      href: 'https://github.com/johnemilio-dev',
      label: 'GitHub',
      color: 'hover:text-purple-400 hover:bg-purple-500/10',
    },
    {
      icon: Mail,
      href: 'mailto:johnemilio.dev@email.com',
      label: 'Email',
      color: 'hover:text-green-400 hover:bg-green-500/10',
    },
  ];

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Sobre Mí', href: '#sobre-mi' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Contacto', href: '#contacto' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative w-full overflow-hidden">
      {/* Divider superior */}
      <div className="divider" />

      {/* Fondo */}
      <div className="absolute inset-0 bg-gradient-to-t from-gray-100/80 to-transparent" />

      <div className="relative z-10">
        {/* Contenido principal */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Logo y descripción */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    John Emilio
                  </h3>
                  <p className="text-xs text-gray-600">
                    Desarrollador Web
                  </p>
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Estudiante de Informática Aplicada apasionado por el desarrollo web 
                y las tecnologías digitales. Construyendo el futuro, una línea de código a la vez.
              </p>
              <p className="text-neon-blue text-sm">
                República Dominicana
              </p>
            </div>

            {/* Navegación rápida */}
            <div className="space-y-4">
              <h4 className="text-gray-900 font-semibold">
                Navegación
              </h4>
              <ul className="space-y-2">
                {navLinks.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-600 text-sm hover:text-neon-blue transition-colors duration-300"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Redes sociales */}
            <div className="space-y-4">
              <h4 className="text-gray-900 font-semibold">
                Sígueme
              </h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-gray-600 border border-gray-300 transition-all duration-300 ${social.color}`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
              <p className="text-gray-600 text-xs">
                Conecta conmigo en mis redes sociales para ver mis proyectos y actualizaciones.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-600 text-sm text-center md:text-left">
                &copy; {currentYear} John Emilio Hernandez Menicucci. Todos los derechos reservados.
              </p>
              <p className="text-gray-600 text-sm flex items-center gap-1">
                Hecho con <Heart className="w-4 h-4 text-neon-red fill-neon-red" /> y mucho código
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
