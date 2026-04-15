/**
 * Torneos Page - Kunert Fishing
 * Página de torneos y eventos
 * Estilos: section con contenido centrado
 */

export default function Torneos() {
  return (
    <section id="section-torneos" className="section">
      <div className="products">
        <div className="section-header">
          <div className="section-eyebrow">Proximamente</div>
          <div className="section-title">TORNEOS</div>
          <div className="section-line"></div>
        </div>

        <div className="max-w-2xl mx-auto text-center">
          <p className="text-lg text-gray mb-8">
            Estamos preparando los próximos torneos de pesca. ¡Mantente atento para más información!
          </p>

          <div className="bg-blue/10 border-2 border-blue rounded-lg p-8 mb-8">
            <h3 className="text-2xl font-bold text-navy mb-4">¿Interesado en participar?</h3>
            <p className="text-gray mb-6">
              Contáctanos por WhatsApp para recibir información sobre los próximos torneos y eventos especiales.
            </p>
            <a
              href="https://wa.me/595973585691?text=Hola%20Kunert%20Fishing%2C%20me%20interesa%20informaci%C3%B3n%20sobre%20los%20torneos"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero btn-hero-primary inline-block"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
