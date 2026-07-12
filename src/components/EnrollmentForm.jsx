import { useState } from 'react';

export default function EnrollmentForm({ events, participants, onSubmit, busy = false }) {
  const [eventId, setEventId] = useState('');
  const [participantId, setParticipantId] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!eventId || !participantId) {
      setError('Seleccione un evento y un participante.');
      return;
    }
    setError('');
    const success = await onSubmit({ eventId: Number(eventId), participantId: Number(participantId) });
    if (success) {
      setEventId('');
      setParticipantId('');
    }
  };

  return (
    <form className="bg-white border rounded-4 p-4 shadow-sm mb-4" onSubmit={handleSubmit}>
      <h2 className="h5 mb-3">Nueva inscripción</h2>
      <div className="row g-3 align-items-end">
        <div className="col-lg-5">
          <label className="form-label fw-semibold" htmlFor="enrollmentEvent">Evento</label>
          <select id="enrollmentEvent" className="form-select" value={eventId} onChange={(e) => setEventId(e.target.value)}>
            <option value="">Seleccione un evento</option>
            {events.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
          </select>
        </div>
        <div className="col-lg-5">
          <label className="form-label fw-semibold" htmlFor="enrollmentParticipant">Participante</label>
          <select id="enrollmentParticipant" className="form-select" value={participantId} onChange={(e) => setParticipantId(e.target.value)}>
            <option value="">Seleccione un participante</option>
            {participants.map((item) => <option key={item.id} value={item.id}>{item.name} ({item.code})</option>)}
          </select>
        </div>
        <div className="col-lg-2 d-grid">
          <button className="btn btn-primary" type="submit" disabled={busy || events.length === 0 || participants.length === 0}>
            {busy ? 'Inscribiendo...' : 'Inscribir'}
          </button>
        </div>
      </div>
      {error && <div className="text-danger small mt-2">{error}</div>}
    </form>
  );
}
