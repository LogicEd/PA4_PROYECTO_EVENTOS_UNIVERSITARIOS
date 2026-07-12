import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EventForm from '../components/EventForm';
import LoadingState from '../components/LoadingState';
import Notice from '../components/Notice';
import PageHeader from '../components/PageHeader';
import { eventService } from '../services/eventService';

export default function EventEditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    eventService.getById(id)
      .then(setEvent)
      .catch((requestError) => setError(`No se pudo cargar el evento. ${requestError.message}`))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (values) => {
    setBusy(true);
    setError('');
    try {
      await eventService.update(id, values);
      navigate('/eventos', { replace: true });
    } catch (requestError) {
      setError(`No se pudo actualizar el evento. ${requestError.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Edición" title="Actualizar evento" description="Modifique la información y guarde los cambios." />
      <div className="container pb-5 form-container">
        {error && <Notice type="danger">{error}</Notice>}
        {loading ? <LoadingState /> : event && (
          <EventForm initialValues={event} onSubmit={handleSubmit} busy={busy} submitLabel="Guardar cambios" />
        )}
      </div>
    </>
  );
}
