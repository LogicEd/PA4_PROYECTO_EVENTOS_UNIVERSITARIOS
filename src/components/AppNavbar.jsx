import { NavLink } from 'react-router-dom';

export default function AppNavbar() {
  const navClass = ({ isActive }) => `nav-link ${isActive ? 'active fw-semibold' : ''}`;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark sticky-top shadow-sm main-navbar">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span className="brand-mark" aria-hidden="true">UC</span>
          <span>Eventos</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavigation"
          aria-controls="mainNavigation"
          aria-expanded="false"
          aria-label="Mostrar navegación"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNavigation">
          <div className="navbar-nav ms-auto gap-lg-2">
            <NavLink className={navClass} to="/">Inicio</NavLink>
            <NavLink className={navClass} to="/eventos">Eventos</NavLink>
            <NavLink className={navClass} to="/participantes">Participantes</NavLink>
            <NavLink className={navClass} to="/inscripciones">Inscripciones</NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
