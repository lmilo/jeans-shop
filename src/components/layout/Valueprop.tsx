export const ValueProp = () => {
  return (
    <section className="py-24 px-6 bg-brand-cream overflow-hidden">
      <div className="max-w-4xl mx-auto text-center">
        {/* Un subtítulo pequeño para introducir el concepto */}
        <span className="text-brand-accent text-xs font-bold tracking-[0.3em] uppercase block mb-6">
          Filosofía Denim
        </span>

        {/* El Manifiesto */}
        <h2 className="text-3xl md:text-5xl font-serif text-brand-dark leading-tight mb-10 italic">
          "No seguimos tendencias, las curamos a un ritmo dinámico."
        </h2>

        <div className="space-y-6 text-brand-muted text-lg leading-relaxed">
          <p>
            En nuestra tienda, la moda no es estática. Entendemos que tu estilo evoluciona 
            rápido, por eso nuestras colecciones tienen una <strong>alta rotación</strong>.
          </p>
          
          <p>
            Lo que ves hoy en nuestras perchas es una edición limitada que podría no 
            estar mañana. Esta dinámica nos permite ofrecerte siempre 
            lo último en tendencias globales, garantizando que tu look sea tan único como tú.
          </p>
        </div>

        {/* Divider Decorativo */}
        <div className="mt-16 flex justify-center items-center gap-4">
          <div className="h-px w-12 bg-brand-dark/20"></div>
          <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
          <div className="h-px w-12 bg-brand-dark/20"></div>
        </div>
      </div>
    </section>
  );
};