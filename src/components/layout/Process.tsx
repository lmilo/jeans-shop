import { MessageSquare, Camera, Truck } from 'lucide-react';
import { buildWhatsAppLink } from '../../constants/links';

export const Process = () => {
  const steps = [
    {
      icon: <MessageSquare size={28} strokeWidth={1} />,
      title: "Solicita el Catálogo",
      desc: "Escríbenos por WhatsApp. Te enviaremos las fotos de las referencias reales disponibles hoy mismo."
    },
    {
      icon: <Camera size={28} strokeWidth={1} />,
      title: "Elige tu Estilo",
      desc: "Selecciona los modelos y tallas que te gusten. Si tienes dudas con el fit, nuestro equipo te asesora."
    },
    {
      icon: <Truck size={28} strokeWidth={1} />,
      title: "Envíos o Reserva",
      desc: "Hacemos envíos nacionales o puedes separar tu prenda para recogerla directamente en el local."
    }
  ];

  return (
    <section id='proceso' className="py-20 md:py-32 px-6 bg-brand-cream border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        
        {/* Encabezado con más aire */}
        <div className="text-center mb-20 md:mb-24">
          <span className="text-brand-accent font-bold text-[10px] tracking-[0.4em] uppercase block mb-4">
            Paso a Paso
          </span>
          <h2 className="text-3xl md:text-5xl font-serif uppercase tracking-widest text-brand-dark mb-6">
            Experiencia de Compra
          </h2>
          <div className="h-px w-20 bg-brand-dark/20 mx-auto"></div>
        </div>

        {/* Grid de Pasos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              
              {/* Número de fondo decorativo (Efecto Estatus) */}
              <span className="absolute -top-10 text-8xl font-serif text-brand-dark/3 select-none group-hover:text-brand-accent/5 transition-colors duration-500">
                0{index + 1}
              </span>

              {/* Icono */}
              <div className="relative mb-8 p-8 rounded-full bg-white text-brand-dark group-hover:bg-brand-dark group-hover:text-white transition-all duration-500 shadow-sm border border-gray-50">
                {step.icon}
              </div>

              {/* Título y Descripción */}
              <h3 className="text-lg font-serif uppercase tracking-widest mb-4 text-brand-dark">
                {step.title}
              </h3>
              <p className="text-brand-muted leading-relaxed text-sm max-w-70">
                {step.desc}
              </p>

              {/* Conector visual solo en Desktop */}
              {index < 2 && (
                <div className="hidden md:block absolute top-1/4 -right-4 w-8 h-px bg-brand-dark/10"></div>
              )}
            </div>
          ))}
        </div>

        {/* Botón de Acción con estilo sofisticado */}
        <div className="mt-20 md:mt-24 text-center">
          <a 
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full md:w-auto border border-brand-dark px-16 py-5 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-brand-dark hover:text-white transition-all duration-500 shadow-sm active:scale-95"
          >
            Iniciar pedido por WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};