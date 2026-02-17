import { BRAND_LINKS } from "../../constants/links";

export const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Contenedor de Imagen con efecto de escala suave */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" /> {/* Overlay para legibilidad */}
        <img 
          src="https://png.pngtree.com/background/20240610/original/pngtree-a-detailed-photograph-of-neatly-arranged-denim-jeans-piled-high-in-picture-image_9274866.jpg" 
          alt="Denim Soul Premium Background" 
          className="w-full h-full object-cover animate-slow-zoom"
        />
      </div>
      
      {/* Contenido Principal */}
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <span className="text-brand-cream/80 text-[10px] md:text-xs tracking-[0.5em] uppercase mb-4 block animate-fade-in-up">
          Boutique de Jeans • Medellín
        </span>
        
        <h1 className="text-white text-4xl md:text-8xl font-serif tracking-[0.15em] uppercase mb-8 leading-tight animate-fade-in-up-delay">
          Denim Soul
        </h1>
        
        <p className="text-brand-cream/90 text-xs md:text-sm tracking-[0.3em] uppercase mb-12 max-w-xl mx-auto leading-relaxed animate-fade-in-up-delay-2">
          Piezas exclusivas seleccionadas a mano. 
          <span className="block mt-2 font-bold italic text-white">Stock en constante renovación.</span>
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 animate-fade-in-up-delay-3">
          <a 
            href={BRAND_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto bg-white text-brand-dark px-12 py-5 uppercase tracking-[0.2em] text-[10px] font-extrabold hover:bg-brand-cream hover:scale-105 transition-all duration-300 shadow-xl"
          >
            Ver Colección Actual
          </a>
          
          <a 
            href="#estilos"
            className="w-full md:w-auto bg-transparent border border-white/30 backdrop-blur-sm text-white px-12 py-5 uppercase tracking-[0.2em] text-[10px] font-extrabold hover:bg-white/10 transition-all duration-300"
          >
            Explorar Estilos
          </a>
        </div>
      </div>

      {/* Indicador de scroll (opcional pero elegante) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 hidden md:block opacity-50">
        <div className="w-px h-16 bg-linear-to-b from-white to-transparent" />
      </div>
    </section>
  );
};