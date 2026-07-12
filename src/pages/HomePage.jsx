import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';
import LoadingState from '../components/LoadingState';
import Notice from '../components/Notice';
import { enrollmentService } from '../services/enrollmentService';
import { eventService } from '../services/eventService';
import { participantService } from '../services/participantService';

export default function HomePage() {
  const [data, setData] = useState({ events: [], participants: 0, enrollments: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([eventService.getAll(), participantService.getAll(), enrollmentService.getAll()])
      .then(([events, participants, enrollments]) => setData({ events, participants: participants.length, enrollments: enrollments.length }))
      .catch((requestError) => setError(`No se pudo consultar el resumen. ${requestError.message}`))
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="hero-section py-5 py-lg-6">
        <div className="container py-lg-4">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="badge rounded-pill bg-white text-primary border mb-3">Plataforma académica</span>
              <h1 className="display-4 fw-bold mb-3">Conecta, aprende y participa en la vida universitaria.</h1>
              <p className="lead text-secondary mb-4">Administra eventos, participantes e inscripciones desde una interfaz moderna, rápida y accesible.</p>
              <div className="d-flex gap-2 flex-wrap">
                <Link className="btn btn-primary btn-lg" to="/eventos">Explorar eventos</Link>
                <Link className="btn btn-outline-dark btn-lg" to="/inscripciones">Registrar inscripción</Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="hero-panel p-4 p-lg-5 rounded-5 shadow-lg">
                <div className="display-6 fw-bold mb-2">UC</div>
                <div className="h4">Eventos universitarios</div>
                <p className="mb-0 opacity-75">Conferencias · Talleres · Seminarios · Ferias</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        {error && <Notice type="danger">{error}</Notice>}
        {loading ? <LoadingState /> : (
          <>
            <div className="row g-3 mb-5">
              <div className="col-md-4"><div className="stat-card p-4 bg-white border rounded-4"><div className="text-secondary">Eventos publicados</div><div className="display-6 fw-bold text-primary">{data.events.length}</div></div></div>
              <div className="col-md-4"><div className="stat-card p-4 bg-white border rounded-4"><div className="text-secondary">Participantes</div><div className="display-6 fw-bold text-primary">{data.participants}</div></div></div>
              <div className="col-md-4"><div className="stat-card p-4 bg-white border rounded-4"><div className="text-secondary">Inscripciones</div><div className="display-6 fw-bold text-primary">{data.enrollments}</div></div></div>
            </div>
            <div className="d-flex justify-content-between align-items-end mb-3">
              <div><div className="text-primary fw-semibold small text-uppercase letter-spacing">Agenda</div><h2 className="h3 mb-0">Próximos eventos</h2></div>
              <Link to="/eventos" className="btn btn-link">Ver todos</Link>
            </div>
            <div className="row g-4">
              {data.events.slice(0, 3).map((event) => (
                <div className="col-md-6 col-xl-4" key={event.id}>
                  <EventCard event={event} onDelete={() => {}} showActions={false} />
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
