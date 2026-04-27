import { FiServer, FiActivity, FiAlertCircle } from 'react-icons/fi';
import SearchBar from '../components/SearchBar';
import ServiceCard from '../components/ServiceCard';
import Loader from '../components/Loader';
import { useServices } from '../hooks/useServices';

export default function HomePage() {
  const { services, loading, error, searchServices } = useServices();

  const activeCount = services.filter((s) => s.status === 'active').length;

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Registro de Servicios</h1>
          <p className="page-subtitle">
            Catálogo centralizado de servicios de la organización
          </p>
        </div>
        <div className="stats-row">
          <div className="stat-card">
            <FiServer size={20} />
            <div>
              <span className="stat-value">{services.length}</span>
              <span className="stat-label">Total</span>
            </div>
          </div>
          <div className="stat-card">
            <FiActivity size={20} />
            <div>
              <span className="stat-value">{activeCount}</span>
              <span className="stat-label">Activos</span>
            </div>
          </div>
        </div>
      </header>

      <SearchBar onSearch={searchServices} />

      {loading && <Loader />}

      {error && (
        <div className="error-banner">
          <FiAlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {!loading && !error && services.length === 0 && (
        <div className="empty-state">
          <FiServer size={48} />
          <h3>No se encontraron servicios</h3>
          <p>Registra tu primer servicio para comenzar</p>
        </div>
      )}

      {!loading && services.length > 0 && (
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}
