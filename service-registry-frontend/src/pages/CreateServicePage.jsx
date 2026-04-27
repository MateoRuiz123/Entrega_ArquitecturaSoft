import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowLeft } from 'react-icons/fi';
import ServiceForm from '../components/ServiceForm';
import { serviceApi } from '../services/api';

export default function CreateServicePage() {
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      await serviceApi.create(data);
      toast.success('Servicio registrado exitosamente');
      navigate('/');
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="page">
      <button className="btn btn-ghost back-btn" onClick={() => navigate('/')}>
        <FiArrowLeft size={16} />
        Volver
      </button>
      <header className="page-header">
        <div>
          <h1>Registrar Servicio</h1>
          <p className="page-subtitle">
            Agrega un nuevo servicio al catálogo centralizado
          </p>
        </div>
      </header>
      <ServiceForm onSubmit={handleSubmit} submitLabel="Registrar servicio" />
    </div>
  );
}
