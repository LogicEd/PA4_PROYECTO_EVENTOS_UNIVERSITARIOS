export default function Notice({ type = 'info', children, onClose }) {
  return (
    <div className={`alert alert-${type} d-flex justify-content-between align-items-start`} role="alert">
      <div>{children}</div>
      {onClose && (
        <button type="button" className="btn-close" aria-label="Cerrar" onClick={onClose} />
      )}
    </div>
  );
}
