/**
 * Header Component - Kunert Fishing
 * Componente reutilizable para la navegación principal
 * Estilos: Bebas Neue (logo), Barlow Condensed (nav), colores navy/accent
 */

interface HeaderProps {
  activeSection?: 'inicio' | 'iscas' | 'torneos';
  onNavigate?: (section: 'inicio' | 'iscas' | 'torneos') => void;
}

export default function Header({ activeSection = 'inicio', onNavigate }: HeaderProps) {
  const handleNavClick = (section: 'inicio' | 'iscas' | 'torneos') => {
    onNavigate?.(section);
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="topbar">
        <span>📍 Hernandarias | Paraguay</span>
        <span>📞 (+595) 973 585-691</span>
      </div>

      {/* NAVIGATION */}
      <nav>
        <a href="#" className="nav-logo">
          <img src="/logo_kunert.png" alt="Kunert Fishing" className="logo-fish" />
          <div>
            <div className="logo-text">Kunert</div>
            <span className="logo-sub">Fishing</span>
          </div>
        </a>
        <ul className="nav-menu">
          <li>
            <a
              href="#inicio"
              onClick={() => handleNavClick('inicio')}
              className={activeSection === 'inicio' ? 'active' : ''}
            >
              Início
            </a>
          </li>
          <li>
            <a
              href="#iscas"
              onClick={() => handleNavClick('iscas')}
              className={activeSection === 'iscas' ? 'active' : ''}
            >
              Iscas
            </a>
          </li>
          <li>
            <a
              href="#torneos"
              onClick={() => handleNavClick('torneos')}
              className={activeSection === 'torneos' ? 'active' : ''}
            >
              Torneos
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
}
