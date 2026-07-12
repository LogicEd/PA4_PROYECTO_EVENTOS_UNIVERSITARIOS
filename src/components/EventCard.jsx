import { Link } from 'react-router-dom';
import { eventStatus, formatDate } from '../utils/formatters';

export default function EventCard({ event, onDelete, showActions = true }) {
  const status = eventStatus(event.date);
  const place = event.modality === 'Virtual' ? 'Sala virtual' : event.location;

  return (
    <article className="card event-card h-100 border-0 shadow-sm">
      <div className="event-card-accent" />
      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between gap-2 mb-3">
          <span className="badge rounded-pill text-bg-light border">{event.type}</span>
          <span className={`badge rounded-pill ${status.className}`}>{status.label}</span>
        </div>
        <h2 className="h5 card-title fw-bold">{event.title}</h2>
        <p className="text-secondary small flex-grow-1">{event.description}</p>
        <div className="event-meta small mb-3">
          <div><strong>Fecha:</strong> {formatDate(event.date)} · {event.time}</div>
          <div><strong>Modalidad:</strong> {event.modality}</div>
          <div><strong>Lugar:</strong> {place}</div>
          <div><strong>Ponente:</strong> {event.speaker}</div>
          <div><strong>Capacidad:</strong> {event.capacity} participantes</div>
        </div>
        {showActions && (
          <div className="d-flex gap-2 mt-auto">
            <Link className="btn btn-outline-primary btn-sm flex-grow-1" to={`/eventos/${event.id}/editar`}>
              Editar
            </Link>
            <button
              className="btn btn-outline-danger btn-sm"
              type="button"
              onClick={() => onDelete(event)}
              aria-label={`Eliminar ${event.title}`}
            >
              Eliminar
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
