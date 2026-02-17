import { MapPin, Clock, Navigation } from 'lucide-react';
import { BRAND_INFO, BRAND_LINKS } from '../../constants/links';

export const Location = () => {
  return (
    <section className="py-24 px-6 bg-white" id="ubicacion">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Columna Izquierda: Información */}
          <div className="space-y-10 order-2 lg:order-1">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-serif uppercase tracking-widest text-brand-dark">
                Nuestra Tienda
              </h2>
              <div className="h-1 w-16 bg-brand-accent"></div>
            </div>

            <p className="text-brand-muted leading-relaxed text-sm md:text-base max-w-md">
              Visítanos para recibir una asesoría personalizada y encontrar el fit que mejor se adapta a ti. 
              <span className="block mt-4 italic">Cada prenda es una oportunidad única de renovar tu estilo.</span>
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="p-3 bg-brand-cream text-brand-dark rounded-full">
                  <MapPin size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-[10px] tracking-[0.2em] mb-1 text-brand-dark">Dirección</h4>
                  <p className="text-brand-muted text-sm leading-relaxed">{BRAND_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="p-3 bg-brand-cream text-brand-dark rounded-full">
                  <Clock size={20} strokeWidth={1.5} />
                </div>
                <div>
                  <h4 className="font-bold uppercase text-[10px] tracking-[0.2em] mb-1 text-brand-dark">Horarios de Atención</h4>
                  <p className="text-brand-muted text-sm leading-relaxed">{BRAND_INFO.hours}</p>
                </div>
              </div>
            </div>

            <a 
              href={BRAND_LINKS.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-brand-dark text-white px-10 py-5 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-brand-accent transition-all duration-300 w-full md:w-auto shadow-lg"
            >
              <Navigation size={14} />
              Abrir en Google Maps
            </a>
          </div>

          {/* Columna Derecha: Mapa con efecto visual */}
          <div className="relative h-87.5 md:h-125 bg-brand-cream border border-gray-100 overflow-hidden order-1 lg:order-2 shadow-2xl">
            <div className="absolute inset-0 z-10 pointer-events-none border-12 border-white md:border-20"></div>
            
            <div className="w-full h-full grayscale-[0.5] hover:grayscale-0 transition-all duration-1000">
               <iframe 
                title="mapa-ubicacion"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d350.598808867694!2d-75.59624257778414!3d6.187888843034761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2sco!4v1771348842599!5m2!1ses-419!2sco"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};