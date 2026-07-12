import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import EventCard from '../components/EventCard';
import EventFilters from '../components/EventFilters';
import LoadingState from '../components/LoadingState';
import Notice from '../components/Notice';
import PageHeader from '../components/PageHeader';
import { eventService } from '../services/eventService';

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({ query: '', type: '' });
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const loadEvents = async () => {
    setLoading(true);
    try {
      setEvents(await eventService.getAll());
    } catch (error) {
      setNotice({ type: 'danger', text: `No se pudieron cargar los eventos. ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadEvents(); }, []);

  const filteredEvents = useMemo(() => {
    const query = filters.query.trim().toLowerCase();
    return events.filter((event) => {
      const searchable = [event.title, event.description, event.speaker, event.location].join(' ').toLowerCase();
      return (!query || searchable.includes(query)) && (!filters.type || event.type === filters.type);
    });
  }, [events, filters]);

  const handleFilterChange = ({ target }) => {
    setFilters((current) => ({ ...current, [target.name]: target.value }));
  };

  const handleDelete = async (event) => {
    const confirmed = window.confirm(`¿Desea eliminar el evento "${event.title}"?`);
    if (!confirmed) return;
    try {
      await eventService.remove(event.id);
      setEvents((current) => current.filter((item) => item.id !== event.id));
      setNotice({ type: 'success', text: 'Evento eliminado correctamente.' });
    } catch (error) {
      setNotice({ type: 'danger', text: `No se pudo eliminar el evento. ${error.message}` });
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Gestión académica"
        title="Eventos universitarios"
        description="Registra, consulta, busca, actualiza y elimina conferencias, talleres, seminarios y ferias académicas."
        actions={<Link className="btn btn-primary" to="/eventos/nuevo">+ Registrar evento</Link>}
      />
      <div className="container pb-5">
        {notice && <Notice type={notice.type} onClose={() => setNotice(null)}>{notice.text}</Notice>}
        <EventFilters
          filters={filters}
          onChange={handleFilterChange}
          onClear={() => setFilters({ query: '', type: '' })}
        />
        {loading ? <LoadingState label="Cargando eventos..." /> : (
          filteredEvents.length > 0 ? (
            <div className="row g-4">
              {filteredEvents.map((event) => (
                <div className="col-md-6 col-xl-4" key={event.id}>
                  <EventCard event={event} onDelete={handleDelete} />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No se encontraron eventos"
              message="Modifique los filtros o registre un nuevo evento."
              action={<Link to="/eventos/nuevo" className="btn btn-primary">Registrar evento</Link>}
            />
          )
        )}
      </div>
    </>
  );
}
