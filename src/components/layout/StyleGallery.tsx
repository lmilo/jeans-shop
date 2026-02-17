export const StyleGallery = () => {
  const styles = [
    {
      title: "Wide Leg High-Rise",
      image: "https://i.pinimg.com/736x/89/7c/c0/897cc0c5ea301291b586fa275f67b579.jpg",
      size: "md:col-span-2 md:row-span-2" 
    },
    {
      title: "Mom Fit Style",
      image: "https://i.pinimg.com/736x/3e/bb/ff/3ebbff52b1b9d605ce5a53322e5bca42.jpg",
      size: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Skinny Classic",
      image: "https://www.instyle.com/thmb/A9P_2ds7jt1qL5tcr_NA2cHZh4Y=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-1438135547-140f78a43d98490c87dcae41f540ef75.jpg",
      size: "md:col-span-1 md:row-span-2"
    },
    {
      title: "Essential Denim",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPqsvD44o4nZvE7RZBULmN50PMP1Uhf3mcBw&s",
      size: "md:col-span-1 md:row-span-1"
    }
  ];

  return (
    <section id="estilos" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Encabezado de Sección */}
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-serif uppercase tracking-widest text-brand-dark mb-4">
            Moodboard de Estilos
          </h2>
          <div className="h-1 w-20 bg-brand-accent mx-auto md:mx-0"></div>
          <p className="mt-6 text-brand-muted uppercase text-[10px] md:text-xs tracking-[0.3em] font-bold">
            Curaduría Exclusiva • Ediciones Limitadas
          </p>
        </div>

        {/* Grid Asimétrico Responsivo */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-3 gap-6 h-auto md:h-225">
          {styles.map((style, index) => (
            <div 
              key={index} 
              className={`relative overflow-hidden group shadow-sm min-h-100 md:min-h-0 ${style.size}`}
            >
              {/* Overlay Gradiente (Mejora legibilidad del texto en móvil) */}
              <div className="absolute inset-0 bg-linear-to-t from-brand-dark/80 via-transparent to-transparent z-10 opacity-80 md:opacity-40 group-hover:opacity-90 transition-opacity duration-500" />

              <img 
                src={style.image} 
                alt={style.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-20 group-hover:grayscale-0"
              />

              {/* Texto del Estilo */}
              <div className="absolute inset-0 flex items-end p-8 z-20">
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white font-serif text-2xl tracking-widest uppercase mb-2">
                    {style.title}
                  </h3>
                  <div className="h-px w-0 group-hover:w-full bg-white/50 transition-all duration-700" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Nota al pie */}
        <div className="mt-16 text-center">
          <p className="font-sans text-brand-muted text-sm italic max-w-2xl mx-auto leading-relaxed">
            * Estas imágenes son ilustrativas del estilo y fit que manejamos. 
            <span className="block font-bold text-brand-dark not-italic mt-2 tracking-widest uppercase text-[10px]">
              Escríbenos para recibir el catálogo disponible hoy
            </span>
          </p>
        </div>
      </div>
    </section>
  );
};