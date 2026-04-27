import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowLeft } from 'react-icons/fi';
import ServiceForm from '../components/ServiceForm';
import Loader from '../components/Loader';
import { serviceApi } from '../services/api';

export default function EditServicePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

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

  const handleSubmit = async (data) => {
    try {
      await serviceApi.update(id, data);
      toast.success('Servicio actualizado exitosamente');
      navigate(`/service/${id}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader />;
  if (!service) return null;

  return (
    <div className="page">
      <button className="btn btn-ghost back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft size={16} />
        Volver
      </button>
      <header className="page-header">
        <div>
          <h1>Editar: {service.name}</h1>
          <p className="page-subtitle">Modifica los datos del servicio</p>
        </div>
      </header>
      <ServiceForm
        initialData={service}
        onSubmit={handleSubmit}
        submitLabel="Guardar cambios"
      />
    </div>
  );
}
