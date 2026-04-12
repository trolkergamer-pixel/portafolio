import { useEffect, useRef, useState } from 'react';
import { 
  Phone, 
  Mail, 
  Instagram, 
  Linkedin, 
  Github, 
  Send,
  MapPin,
  MessageSquare
} from 'lucide-react';

/**
 * ============================================
 * CONTACTO SECTION
 * Formulario de contacto e información de contacto
 * ============================================
 */

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulación de envío
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitMessage('¡Mensaje enviado con éxito! Te contactaré pronto.');
    setFormData({ nombre: '', email: '', mensaje: '' });
    setIsSubmitting(false);
    
    setTimeout(() => setSubmitMessage(''), 5000);
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Teléfono',
      value: '+1 (809) 000-0000',
      href: 'tel:+18090000000',
      color: 'green',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'johnemilio.dev@email.com',
      href: 'mailto:johnemilio.dev@email.com',
      color: 'blue',
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: 'República Dominicana',
      href: '#',
      color: 'red',
    },
  ];

  const socialLinks = [
    {
      icon: Instagram,
      label: 'Instagram',
      value: '@johnemilio.dev',
      href: 'https://instagram.com/johnemilio.dev',
      color: 'pink',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'john-emilio-hernandez',
      href: 'https://linkedin.com/in/john-emilio-hernandez',
      color: 'blue',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'johnemilio-dev',
      href: 'https://github.com/johnemilio-dev',
      color: 'purple',
    },
  ];

  const colorClasses: Record<string, { bg: string; text: string; border: string; hover: string }> = {
    blue: { 
      bg: 'bg-blue-500/10', 
      text: 'text-blue-400', 
      border: 'border-blue-500/30',
      hover: 'hover:bg-blue-500/20 hover:border-blue-500/50'
    },
    green: { 
      bg: 'bg-green-500/10', 
      text: 'text-green-400', 
      border: 'border-green-500/30',
      hover: 'hover:bg-green-500/20 hover:border-green-500/50'
    },
    red: { 
      bg: 'bg-red-500/10', 
      text: 'text-red-400', 
      border: 'border-red-500/30',
      hover: 'hover:bg-red-500/20 hover:border-red-500/50'
    },
    pink: { 
      bg: 'bg-pink-500/10', 
      text: 'text-pink-400', 
      border: 'border-pink-500/30',
      hover: 'hover:bg-pink-500/20 hover:border-pink-500/50'
    },
    purple: { 
      bg: 'bg-purple-500/10', 
      text: 'text-purple-400', 
      border: 'border-purple-500/30',
      hover: 'hover:bg-purple-500/20 hover:border-purple-500/50'
    },
  };

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="section relative overflow-hidden"
    >
      {/* Fondo decorativo */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-neon-blue/5 to-transparent" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-neon-green/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Encabezado de sección */}
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-2 rounded-full glass text-neon-red text-sm font-medium mb-4">
            Conectemos
          </span>
          <h2 className="section-title">
            <span className="text-gradient">Contacto</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            ¿Tienes un proyecto en mente o quieres colaborar? 
            ¡Estoy disponible para nuevas oportunidades!
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-red via-neon-blue to-neon-green mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulario */}
          <div className={`transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <div className="rounded-[var(--radius)] border border-neutral-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/15 bg-white">
                  <MessageSquare className="h-5 w-5 text-black" strokeWidth={2} />
                </div>
                <h3 className="text-xl font-bold text-black">
                  Envíame un mensaje
                </h3>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Nombre */}
                <div>
                  <label htmlFor="nombre" className="block text-sm text-gray-600 mb-2">
                    Nombre
                  </label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="Tu nombre"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm text-gray-600 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                    placeholder="tu@email.com"
                  />
                </div>

                {/* Mensaje */}
                <div>
                  <label htmlFor="mensaje" className="block text-sm text-gray-600 mb-2">
                    Mensaje
                  </label>
                  <textarea
                    id="mensaje"
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="form-input resize-none"
                    placeholder="¿En qué puedo ayudarte?"
                  />
                </div>

                {/* Botón de enviar */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-gray-300 border-t-gray-900 rounded-full animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Enviar Mensaje
                    </>
                  )}
                </button>

                {/* Mensaje de éxito */}
                {submitMessage && (
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-800 text-center animate-fade-in">
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Información de contacto */}
          <div className={`space-y-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            {/* Información directa */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Información de Contacto
              </h3>
              <div className="space-y-4">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  const colors = colorClasses[item.color];
                  return (
                    <a
                      key={index}
                      href={item.href}
                      className={`flex items-center gap-4 p-4 rounded-lg ${colors.bg} border ${colors.border} ${colors.hover} transition-all duration-300 group`}
                    >
                      <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                        <Icon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">{item.label}</p>
                        <p className="text-gray-900 font-medium">{item.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Redes sociales */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                Redes Sociales
              </h3>
              <div className="space-y-4">
                {socialLinks.map((item, index) => {
                  const Icon = item.icon;
                  const colors = colorClasses[item.color];
                  return (
                    <a
                      key={index}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-4 p-4 rounded-lg ${colors.bg} border ${colors.border} ${colors.hover} transition-all duration-300 group`}
                    >
                      <div className={`w-10 h-10 rounded-lg ${colors.bg} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                        <Icon className={`w-5 h-5 ${colors.text}`} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">{item.label}</p>
                        <p className="text-gray-900 font-medium">{item.value}</p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Mensaje */}
            <div className="glass-card p-6 text-center">
              <p className="text-gray-700 text-sm">
                <span className="text-neon-blue">¡Hablemos!</span> Estoy abierto a oportunidades de aprendizaje, 
                colaboraciones y proyectos interesantes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
