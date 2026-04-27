import { Link, useLocation } from 'react-router-dom';
import { FiServer, FiPlusCircle, FiHome } from 'react-icons/fi';

export default function Navbar() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <FiServer size={24} />
        <span>Service Registry</span>
      </div>
      <div className="navbar-links">
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>
          <FiHome size={16} />
          <span>Inicio</span>
        </Link>
        <Link to="/new" className={`nav-link ${isActive('/new') ? 'active' : ''}`}>
          <FiPlusCircle size={16} />
          <span>Registrar</span>
        </Link>
      </div>
    </nav>
  );
}
