import { useState, useEffect } from 'react';
import { MapPin, Menu, X } from 'lucide-react';
import { BRAND_LINKS } from '../../constants/links';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Control del scroll para cambiar el estilo del navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Estilos', href: '#estilos' },
    { name: 'Cómo Comprar', href: '#proceso' },
    { name: 'Ubicación', href: '#ubicacion' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-100 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md py-3 shadow-md' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        
        {/* Logo con tipografía Serif para Estatus */}
        <a href="#" className="flex flex-col group">
          <span className={`font-serif text-2xl tracking-[0.2em] uppercase transition-colors duration-300 ${
            isScrolled ? 'text-brand-dark' : 'text-white'
          }`}>
            Indigo Atelier
          </span>
          <span className={`text-[7px] md:text-[8px] tracking-[0.4em] uppercase transition-colors duration-300 ${
            isScrolled ? 'text-brand-muted' : 'text-gray-300'
          }`}>
            Premium Selection
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 hover:text-brand-accent ${
                isScrolled ? 'text-brand-dark' : 'text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href={BRAND_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center gap-2 px-6 py-2 border text-[10px] uppercase tracking-[0.2em] font-bold transition-all duration-300 ${
              isScrolled 
                ? 'border-brand-dark text-brand-dark hover:bg-brand-dark hover:text-white' 
                : 'border-white text-white hover:bg-white hover:text-brand-dark'
            }`}
          >
            <MapPin size={12} />
            Tienda Física
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 transition-transform active:scale-90"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <div className="text-brand-dark" /> 
          ) : (
            <Menu className={isScrolled ? 'text-brand-dark' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay - Mejorado para cubrir toda la pantalla o ser tipo dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-white flex flex-col justify-center items-center gap-8 md:hidden z-[-1] animate-in fade-in zoom-in-95 duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-brand-dark text-xl font-serif uppercase tracking-[0.3em] hover:text-brand-accent transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href={BRAND_LINKS.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="mt-4 flex items-center gap-2 px-8 py-3 border border-brand-dark text-brand-dark text-[10px] uppercase tracking-widest font-bold"
          >
            <MapPin size={14} />
            Cómo llegar
          </a>
          
          {/* Botón cerrar para móvil dentro del overlay */}
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-7 right-6 text-brand-dark"
          >
            <X size={28} />
          </button>
        </div>
      )}
    </nav>
  );
};