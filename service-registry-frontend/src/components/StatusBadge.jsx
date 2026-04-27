export default function StatusBadge({ status }) {
  const statusMap = {
    active: { label: 'Activo', className: 'badge-active' },
    inactive: { label: 'Inactivo', className: 'badge-inactive' },
    deprecated: { label: 'Deprecado', className: 'badge-deprecated' },
    maintenance: { label: 'Mantenimiento', className: 'badge-maintenance' },
  };

  const info = statusMap[status] || { label: status, className: 'badge-default' };

  return <span className={`badge ${info.className}`}>{info.label}</span>;
}
