import { useEffect, useState } from 'react';
import LoadingState from '../components/LoadingState';
import Notice from '../components/Notice';
import PageHeader from '../components/PageHeader';
import ParticipantForm from '../components/ParticipantForm';
import { participantService } from '../services/participantService';

export default function ParticipantsPage() {
  const [participants, setParticipants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    participantService.getAll()
      .then(setParticipants)
      .catch((error) => setNotice({ type: 'danger', text: `No se pudieron cargar los participantes. ${error.message}` }))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (values) => {
    setBusy(true);
    try {
      const created = await participantService.create(values);
      setParticipants((current) => [...current, created].sort((a, b) => a.name.localeCompare(b.name)));
      setNotice({ type: 'success', text: 'Participante registrado correctamente.' });
      return true;
    } catch (error) {
      setNotice({ type: 'danger', text: `No se pudo registrar. ${error.message}` });
      return false;
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <PageHeader eyebrow="Comunidad universitaria" title="Participantes" description="Registra estudiantes y docentes que asistirán a los eventos." />
      <div className="container pb-5">
        {notice && <Notice type={notice.type} onClose={() => setNotice(null)}>{notice.text}</Notice>}
        <div className="row g-4">
          <div className="col-lg-5"><ParticipantForm onSubmit={handleCreate} busy={busy} /></div>
          <div className="col-lg-7">
            <section className="bg-white border rounded-4 p-4 shadow-sm">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 mb-0">Participantes registrados</h2>
                <span className="badge text-bg-primary rounded-pill">{participants.length}</span>
              </div>
              {loading ? <LoadingState /> : (
                <div className="table-responsive">
                  <table className="table align-middle">
                    <thead><tr><th>Participante</th><th>Código</th><th>Tipo</th></tr></thead>
                    <tbody>
                      {participants.map((item) => (
                        <tr key={item.id}>
                          <td><div className="fw-semibold">{item.name}</div><div className="small text-secondary">{item.email}</div></td>
                          <td>{item.code}</td><td><span className="badge text-bg-light border">{item.role}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
