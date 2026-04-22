import { Link, useLocation } from 'react-router';
import '../welcome/Navbar.css';

export function Navbar() {
  const location = useLocation();

  const linkBase =
    "text-slate-300 font-semibold text-sm tracking-wide relative pb-1 transition-all duration-300";

  const active =
    "text-cyan-400 after:w-full";

  const inactive =
    "hover:text-cyan-400 after:w-0 hover:after:w-full";

  return (
      <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎯</span>
          <span className="logo-text">QuizApp</span>
        </Link>

        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Inicio</Link>
          </li>

          <li className="nav-item">
            <a href="/#preguntas" className="nav-link">
              Agregar Preguntas
            </a>
          </li>
        </ul>

      </div>
    </nav>
  );
}