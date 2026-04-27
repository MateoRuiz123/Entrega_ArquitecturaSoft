import { useState, useCallback } from 'react';
import { FiPlus, FiTrash2, FiChevronDown, FiChevronUp } from 'react-icons/fi';

const emptyMethod = { name: '', type: 'GET', description: '', request: {}, response: {} };

function safeJsonParse(str) {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

function objToText(obj) {
  if (!obj || Object.keys(obj).length === 0) return '';
  return JSON.stringify(obj, null, 2);
}

function JsonField({ label, placeholder, initialValue, field, index, onChange }) {
  const [text, setText] = useState(objToText(initialValue));
  const [error, setError] = useState('');

  const handleBlur = useCallback(() => {
    if (!text.trim()) {
      onChange(index, field, {});
      setError('');
      return;
    }
    const parsed = safeJsonParse(text);
    if (parsed !== null) {
      onChange(index, field, parsed);
      setError('');
    } else {
      setError('JSON inválido');
    }
  }, [text, index, field, onChange]);

  return (
    <div className="method-json-group">
      <label>{label}</label>
      <textarea
        rows={4}
        placeholder={placeholder}
        value={text}
        onChange={(e) => setText(e.target.value)}
        onBlur={handleBlur}
        className={error ? 'input-error' : ''}
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}

function MethodEditor({ method, index, onChange, onRemove }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="method-editor">
      <div className="method-row">
        <input
          placeholder="Nombre del método"
          value={method.name}
          onChange={(e) => onChange(index, 'name', e.target.value)}
        />
        <select
          value={method.type}
          onChange={(e) => onChange(index, 'type', e.target.value)}
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
          <option value="PATCH">PATCH</option>
        </select>
        <input
          placeholder="Descripción"
          value={method.description}
          onChange={(e) => onChange(index, 'description', e.target.value)}
        />
        <button
          type="button"
          className="btn btn-outline btn-icon"
          onClick={() => setExpanded(!expanded)}
          title={expanded ? 'Ocultar request/response' : 'Mostrar request/response'}
        >
          {expanded ? <FiChevronUp size={14} /> : <FiChevronDown size={14} />}
        </button>
        <button
          type="button"
          className="btn btn-danger btn-icon"
          onClick={() => onRemove(index)}
        >
          <FiTrash2 size={14} />
        </button>
      </div>

      {expanded && (
        <div className="method-json-fields">
          <JsonField
            label="Request (JSON)"
            placeholder='{"campo": "tipo", ...}'
            initialValue={method.request}
            field="request"
            index={index}
            onChange={onChange}
          />
          <JsonField
            label="Response (JSON)"
            placeholder='{"campo": "tipo", ...}'
            initialValue={method.response}
            field="response"
            index={index}
            onChange={onChange}
          />
        </div>
      )}
    </div>
  );
}

export default function ServiceForm({ initialData, onSubmit, submitLabel = 'Guardar' }) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    version: initialData?.version || '',
    description: initialData?.description || '',
    endpoint: initialData?.endpoint || '',
    owner: initialData?.owner || '',
    team: initialData?.team || '',
    status: initialData?.status || 'active',
    documentation: initialData?.documentation || '',
    methods: initialData?.methods || [],
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'El nombre es obligatorio';
    if (!form.version.trim()) newErrors.version = 'La versión es obligatoria';
    if (!form.endpoint.trim()) newErrors.endpoint = 'El endpoint es obligatorio';
    if (!form.owner.trim()) newErrors.owner = 'El responsable es obligatorio';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleMethodChange = (index, field, value) => {
    setForm((prev) => {
      const methods = [...prev.methods];
      methods[index] = { ...methods[index], [field]: value };
      return { ...prev, methods };
    });
  };

  const addMethod = () => {
    setForm((prev) => ({ ...prev, methods: [...prev.methods, { ...emptyMethod }] }));
  };

  const removeMethod = (index) => {
    setForm((prev) => ({
      ...prev,
      methods: prev.methods.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const cleaned = {
        ...form,
        methods: form.methods.filter((m) => m.name.trim()),
      };
      onSubmit(cleaned);
    }
  };

  return (
    <form className="service-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">Nombre del servicio *</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Ej: API de Autenticación"
            className={errors.name ? 'input-error' : ''}
          />
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="version">Versión *</label>
          <input
            id="version"
            name="version"
            value={form.version}
            onChange={handleChange}
            placeholder="Ej: 1.0.0"
            className={errors.version ? 'input-error' : ''}
          />
          {errors.version && <span className="error-text">{errors.version}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="endpoint">Endpoint *</label>
          <input
            id="endpoint"
            name="endpoint"
            value={form.endpoint}
            onChange={handleChange}
            placeholder="Ej: https://api.example.com/auth"
            className={errors.endpoint ? 'input-error' : ''}
          />
          {errors.endpoint && <span className="error-text">{errors.endpoint}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="owner">Responsable *</label>
          <input
            id="owner"
            name="owner"
            value={form.owner}
            onChange={handleChange}
            placeholder="Ej: equipo-backend"
            className={errors.owner ? 'input-error' : ''}
          />
          {errors.owner && <span className="error-text">{errors.owner}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="team">Equipo</label>
          <input
            id="team"
            name="team"
            value={form.team}
            onChange={handleChange}
            placeholder="Ej: Plataforma"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Estado</label>
          <select id="status" name="status" value={form.status} onChange={handleChange}>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
            <option value="deprecated">Deprecado</option>
            <option value="maintenance">Mantenimiento</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe brevemente qué hace este servicio..."
            rows={3}
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="documentation">Documentación (URL)</label>
          <input
            id="documentation"
            name="documentation"
            value={form.documentation}
            onChange={handleChange}
            placeholder="Ej: https://docs.example.com/auth"
          />
        </div>
      </div>

      <div className="methods-section">
        <div className="methods-header">
          <h3>Métodos</h3>
          <button type="button" className="btn btn-outline btn-sm" onClick={addMethod}>
            <FiPlus size={14} />
            Agregar método
          </button>
        </div>

        {form.methods.map((method, i) => (
          <MethodEditor
            key={i}
            method={method}
            index={i}
            onChange={handleMethodChange}
            onRemove={removeMethod}
          />
        ))}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary btn-lg">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
