import { Link } from 'react-router-dom';
import { FiExternalLink, FiUser, FiUsers, FiClock, FiTag } from 'react-icons/fi';
import StatusBadge from './StatusBadge';

export default function ServiceCard({ service }) {
  const formattedDate = new Date(service.updatedAt).toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Link to={`/service/${service.id}`} className="service-card">
      <div className="service-card-header">
        <div className="service-card-title">
          <h3>{service.name}</h3>
          <StatusBadge status={service.status} />
        </div>
        <span className="service-version">
          <FiTag size={12} />
          v{service.version}
        </span>
      </div>

      {service.description && (
        <p className="service-card-description">{service.description}</p>
      )}

      <div className="service-card-meta">
        <span className="meta-item">
          <FiUser size={14} />
          {service.owner}
        </span>
        {service.team && (
          <span className="meta-item">
            <FiUsers size={14} />
            {service.team}
          </span>
        )}
        <span className="meta-item">
          <FiClock size={14} />
          {formattedDate}
        </span>
      </div>

      <div className="service-card-footer">
        <span className="endpoint-preview">
          <FiExternalLink size={12} />
          {service.endpoint}
        </span>
        {service.methods && service.methods.length > 0 && (
          <span className="methods-count">
            {service.methods.length} método{service.methods.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>
    </Link>
  );
}
