/**
 * Inicio Page - Kunert Fishing
 * Página principal con hero section y destacados
 * Estilos: navy background, Bebas Neue para títulos, accent colors
 */

export default function Inicio() {
  return (
    <section id="section-inicio" className="section active">
      {/* HERO SECTION */}
      <div className="hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-water"></div>

        <div className="hero-content">
          <div className="hero-tag">Desde 2026</div>
          <h1>
            Qualidade Premium em <span className="accent-line">Acessórios de Pesca</span>
          </h1>
          <p>
            Descubre la mejor selección de iscas y accesorios de pesca para tus aventuras en el agua.
            Productos de calidad premium con envío rápido a Paraguay.
          </p>
          <div className="hero-btns">
            <button className="btn-hero btn-hero-primary" onClick={() => {
              document.getElementById('section-iscas')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Ver Iscas
            </button>
            <button className="btn-hero btn-hero-secondary" onClick={() => {
              window.open('https://wa.me/595973585691', '_blank');
            }}>
              Contactar
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <div className="stat-num">22+</div>
            <div className="stat-label">Productos</div>
          </div>
          <div className="stat">
            <div className="stat-num">100%</div>
            <div className="stat-label">Satisfacción</div>
          </div>
        </div>
      </div>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-inner">
          <span className="ticker-item">Envíos a todo Paraguay</span>
          <span className="ticker-item">Productos Premium</span>
          <span className="ticker-item">Garantía de Calidad</span>
          <span className="ticker-item">Envíos a todo Paraguay</span>
          <span className="ticker-item">Productos Premium</span>
          <span className="ticker-item">Garantía de Calidad</span>
        </div>
      </div>

      {/* SECTION HEADER */}
      <div className="products">
        <div className="section-header">
          <div className="section-eyebrow">Os favoritos dos pescadores</div>
          <div className="section-title">DESTAQUES</div>
          <div className="section-line"></div>
        </div>
        <p className="text-center text-gray max-w-2xl mx-auto">
          Explora nuestros productos más populares y descubre por qué los pescadores confían en Kunert Fishing.
        </p>
      </div>
    </section>
  );
}
