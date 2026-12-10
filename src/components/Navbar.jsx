import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import AuthContext from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={closeMenu}>
        <h1>QualifiQI</h1>
      </Link>

      <button
        className={`hamburger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={closeMenu}>
          Cursos
        </Link>

        {!user && (
          <>
            <Link to="/login" className={location.pathname === '/login' ? 'active' : ''} onClick={closeMenu}>
              Entrar
            </Link>
            <Link to="/cadastrar-usuario" className={location.pathname === '/cadastrar-usuario' ? 'active' : ''} onClick={closeMenu}>
              Cadastro
            </Link>
          </>
        )}

        {user && (
          <>
            <Link to="/salvos" className={location.pathname === '/salvos' ? 'active' : ''} onClick={closeMenu}>
              Salvos
            </Link>
            <Link to="/cadastrar-curso" className={location.pathname === '/cadastrar-curso' ? 'active' : ''} onClick={closeMenu}>
              Publicar Curso
            </Link>
            <Link to="/perfil" className={location.pathname === '/perfil' ? 'active' : ''} onClick={closeMenu}>
              Perfil
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              Sair ({user.name})
            </button>
          </>
        )}
      </div>
    </nav>
  );
}