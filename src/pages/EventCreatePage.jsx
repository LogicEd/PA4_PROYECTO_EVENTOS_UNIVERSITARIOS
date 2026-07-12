import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import EventForm from '../components/EventForm';
import Notice from '../components/Notice';
import PageHeader from '../components/PageHeader';
import { eventService } from '../services/eventService';

export default function EventCreatePage() {
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values) => {
    setBusy(true);
    setError('');
    try {
      await eventService.create(values);
      navigate('/eventos', { replace: true });
    } catch (requestError) {
      setError(`No se pudo registrar el evento. ${requestError.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Nuevo registro" title="Registrar evento" description="Complete los datos obligatorios para publicar el evento académico." />
      <div className="container pb-5 form-container">
        {error && <Notice type="danger">{error}</Notice>}
        <EventForm onSubmit={handleSubmit} busy={busy} submitLabel="Registrar evento" />
      </div>
    </>
  );
}
