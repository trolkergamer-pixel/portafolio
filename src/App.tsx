import { useEffect } from 'react';
import './App.css';

// Importar secciones
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

/**
 * ============================================
 * PORTFOLIO APP - JOHN EMILIO HERNANDEZ MENICUCCI
 * 
 * Portafolio personal con tema oscuro futurista
 * Efectos neón, glassmorphism y animaciones suaves
 * ============================================
 */

function App() {
  useEffect(() => {
    // Efecto de partículas flotantes
    const createParticles = () => {
      const container = document.createElement('div');
      container.className = 'particles-container';
      document.body.appendChild(container);

      const particleCount = 25;
      
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Posición aleatoria
        particle.style.left = `${Math.random() * 100}%`;
        
        // Tamaño aleatorio
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Duración aleatoria
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
        
        // Retraso aleatorio
        particle.style.animationDelay = `${Math.random() * 15}s`;
        
        // Opacidad aleatoria
        particle.style.opacity = `${Math.random() * 0.5 + 0.2}`;
        
        container.appendChild(particle);
      }

      return () => {
        document.body.removeChild(container);
      };
    };

    const cleanup = createParticles();
    return cleanup;
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-gray-900 overflow-x-hidden">
      {/* Navegación */}
      <Navbar />
      
      {/* Contenido principal */}
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Sobre Mí Section */}
        <About />
        
        {/* Habilidades Section */}
        <Skills />
        
        {/* Experiencia Section */}
        <Experience />
        
        {/* Contacto Section */}
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
