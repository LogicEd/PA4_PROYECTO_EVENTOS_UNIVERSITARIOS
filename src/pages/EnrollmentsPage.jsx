import { useEffect, useState } from 'react';
import EnrollmentForm from '../components/EnrollmentForm';
import LoadingState from '../components/LoadingState';
import Notice from '../components/Notice';
import PageHeader from '../components/PageHeader';
import { enrollmentService } from '../services/enrollmentService';
import { eventService } from '../services/eventService';
import { participantService } from '../services/participantService';
import { formatDate } from '../utils/formatters';

export default function EnrollmentsPage() {
  const [events, setEvents] = useState([]);
  const [participants, setParticipants] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const [eventData, participantData, enrollmentData] = await Promise.all([
        eventService.getAll(), participantService.getAll(), enrollmentService.getAll(),
      ]);
      setEvents(eventData);
      setParticipants(participantData);
      setEnrollments(enrollmentData);
    } catch (error) {
      setNotice({ type: 'danger', text: `No se pudieron cargar las inscripciones. ${error.message}` });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleCreate = async (values) => {
    setBusy(true);
    try {
      await enrollmentService.create(values);
      const updated = await enrollmentService.getAll();
      setEnrollments(updated);
      setNotice({ type: 'success', text: 'Inscripción registrada correctamente.' });
      return true;
    } catch (error) {
      setNotice({ type: 'danger', text: error.message });
      return false;
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm('¿Desea cancelar esta inscripción?')) return;
    try {
      await enrollmentService.remove(item.id);
      setEnrollments((current) => current.filter((enrollment) => enrollment.id !== item.id));
      setNotice({ type: 'success', text: 'Inscripción cancelada.' });
    } catch (error) {
      setNotice({ type: 'danger', text: `No se pudo cancelar. ${error.message}` });
    }
  };

  return (
    <>
      <PageHeader eyebrow="Control de asistencia" title="Inscripciones" description="Inscribe participantes y consulta la relación de asistentes por evento." />
      <div className="container pb-5">
        {notice && <Notice type={notice.type} onClose={() => setNotice(null)}>{notice.text}</Notice>}
        <EnrollmentForm events={events} participants={participants} onSubmit={handleCreate} busy={busy} />
        <section className="bg-white border rounded-4 p-4 shadow-sm">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="h5 mb-0">Participantes inscritos</h2>
            <span className="badge text-bg-primary rounded-pill">{enrollments.length}</span>
          </div>
          {loading ? <LoadingState /> : (
            <div className="table-responsive">
              <table className="table align-middle">
                <thead><tr><th>Participante</th><th>Evento</th><th>Fecha</th><th className="text-end">Acción</th></tr></thead>
                <tbody>
                  {enrollments.map((item) => (
                    <tr key={item.id}>
                      <td><div className="fw-semibold">{item.participant?.name}</div><div className="small text-secondary">{item.participant?.email}</div></td>
                      <td>{item.event?.title}</td>
                      <td>{formatDate(item.event?.date)}</td>
                      <td className="text-end"><button className="btn btn-outline-danger btn-sm" type="button" onClick={() => handleDelete(item)}>Cancelar</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
