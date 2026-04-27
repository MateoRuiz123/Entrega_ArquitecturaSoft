import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  FiArrowLeft,
  FiEdit2,
  FiTrash2,
  FiExternalLink,
  FiUser,
  FiUsers,
  FiClock,
  FiTag,
  FiFileText,
  FiLink,
  FiUpload,
  FiDownload,
} from 'react-icons/fi';
import StatusBadge from '../components/StatusBadge';
import ConfirmModal from '../components/ConfirmModal';
import Loader from '../components/Loader';
import { serviceApi } from '../services/api';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const result = await serviceApi.getById(id);
        setService(result.data);
      } catch {
        toast.error('No se pudo cargar el servicio');
        navigate('/');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id, navigate]);

  const handleDelete = async () => {
    try {
      await serviceApi.delete(id);
      toast.success('Servicio eliminado');
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader />;
  if (!service) return null;

  const formatDate = (iso) =>
    new Date(iso).toLocaleString('es-CL', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  return (
    <div className="page">
      <button className="btn btn-ghost back-btn" onClick={() => navigate('/')}>
        <FiArrowLeft size={16} />
        Volver
      </button>

      <div className="detail-header">
        <div className="detail-title-row">
          <h1>{service.name}</h1>
          <StatusBadge status={service.status} />
        </div>
        <div className="detail-actions">
          <button
            className="btn btn-outline"
            onClick={() => navigate(`/edit/${service.id}`)}
          >
            <FiEdit2 size={14} />
            Editar
          </button>
          <button className="btn btn-danger" onClick={() => setShowDelete(true)}>
            <FiTrash2 size={14} />
            Eliminar
          </button>
        </div>
      </div>

      {service.description && (
        <p className="detail-description">{service.description}</p>
      )}

      <div className="detail-grid">
        <div className="detail-item">
          <FiTag size={16} />
          <div>
            <span className="detail-label">Versión</span>
            <span className="detail-value">{service.version}</span>
          </div>
        </div>
        <div className="detail-item">
          <FiExternalLink size={16} />
          <div>
            <span className="detail-label">Endpoint</span>
            <span className="detail-value mono">{service.endpoint}</span>
          </div>
        </div>
        <div className="detail-item">
          <FiUser size={16} />
          <div>
            <span className="detail-label">Responsable</span>
            <span className="detail-value">{service.owner}</span>
          </div>
        </div>
        {service.team && (
          <div className="detail-item">
            <FiUsers size={16} />
            <div>
              <span className="detail-label">Equipo</span>
              <span className="detail-value">{service.team}</span>
            </div>
          </div>
        )}
        {service.documentation && (
          <div className="detail-item">
            <FiLink size={16} />
            <div>
              <span className="detail-label">Documentación</span>
              <a
                href={service.documentation}
                target="_blank"
                rel="noopener noreferrer"
                className="detail-value link"
              >
                {service.documentation}
              </a>
            </div>
          </div>
        )}
        <div className="detail-item">
          <FiClock size={16} />
          <div>
            <span className="detail-label">Creado</span>
            <span className="detail-value">{formatDate(service.createdAt)}</span>
          </div>
        </div>
        <div className="detail-item">
          <FiClock size={16} />
          <div>
            <span className="detail-label">Actualizado</span>
            <span className="detail-value">{formatDate(service.updatedAt)}</span>
          </div>
        </div>
      </div>

      {service.methods && service.methods.length > 0 && (
        <section className="methods-detail">
          <h2>
            <FiFileText size={18} />
            Métodos ({service.methods.length})
          </h2>
          <div className="methods-list">
            {service.methods.map((method, i) => (
              <div key={i} className="method-card">
                <div className="method-card-header">
                  <span className={`method-badge method-${(method.type || 'GET').toLowerCase()}`}>
                    {method.type || 'GET'}
                  </span>
                  <strong>{method.name}</strong>
                </div>
                {method.description && <p>{method.description}</p>}

                {(method.request || method.response) && (
                  <div className="method-schemas">
                    {method.request && Object.keys(method.request).length > 0 && (
                      <div className="schema-block">
                        <div className="schema-label schema-label-request">
                          <FiUpload size={13} />
                          Request
                        </div>
                        <pre className="schema-code">
                          {JSON.stringify(method.request, null, 2)}
                        </pre>
                      </div>
                    )}
                    {method.response && Object.keys(method.response).length > 0 && (
                      <div className="schema-block">
                        <div className="schema-label schema-label-response">
                          <FiDownload size={13} />
                          Response
                        </div>
                        <pre className="schema-code">
                          {JSON.stringify(method.response, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {showDelete && (
        <ConfirmModal
          title="Eliminar servicio"
          message={`¿Estás seguro de eliminar "${service.name}"? Esta acción no se puede deshacer.`}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </div>
  );
}
