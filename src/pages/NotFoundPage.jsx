import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="container py-5 text-center">
      <div className="display-1 fw-bold text-primary">404</div>
      <h1 className="h3">Página no encontrada</h1>
      <p className="text-secondary">La dirección solicitada no existe.</p>
      <Link className="btn btn-primary" to="/">Volver al inicio</Link>
    </div>
  );
}
