import { useEffect, useState } from 'react';

const emptyEvent = {
  title: '',
  type: 'Conferencia',
  date: '',
  time: '',
  modality: 'Presencial',
  location: '',
  link: '',
  capacity: 30,
  speaker: '',
  description: '',
};

function validate(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Ingrese el título del evento.';
  if (!values.date) errors.date = 'Seleccione una fecha.';
  if (!values.time) errors.time = 'Seleccione una hora.';
  if (!values.speaker.trim()) errors.speaker = 'Ingrese el nombre del ponente.';
  if (Number(values.capacity) < 1) errors.capacity = 'La capacidad debe ser mayor que cero.';
  if (values.modality === 'Presencial' && !values.location.trim()) errors.location = 'Ingrese el lugar.';
  if (values.modality === 'Virtual' && !values.link.trim()) errors.link = 'Ingrese el enlace de acceso.';
  if (values.description.trim().length < 15) errors.description = 'La descripción debe tener al menos 15 caracteres.';
  return errors;
}

export default function EventForm({ initialValues, onSubmit, submitLabel = 'Guardar evento', busy = false }) {
  const [values, setValues] = useState({ ...emptyEvent, ...initialValues });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setValues({ ...emptyEvent, ...initialValues });
  }, [initialValues]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onSubmit({ ...values, capacity: Number(values.capacity) });
    }
  };

  const fieldClass = (name) => `form-control ${errors[name] ? 'is-invalid' : ''}`;

  return (
    <form className="bg-white border rounded-4 p-4 shadow-sm" onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-12">
          <label className="form-label fw-semibold" htmlFor="title">Título</label>
          <input id="title" name="title" className={fieldClass('title')} value={values.title} onChange={handleChange} />
          {errors.title && <div className="invalid-feedback">{errors.title}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold" htmlFor="type">Tipo</label>
          <select id="type" name="type" className="form-select" value={values.type} onChange={handleChange}>
            <option>Conferencia</option>
            <option>Taller</option>
            <option>Seminario</option>
            <option>Feria académica</option>
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold" htmlFor="speaker">Ponente o facilitador</label>
          <input id="speaker" name="speaker" className={fieldClass('speaker')} value={values.speaker} onChange={handleChange} />
          {errors.speaker && <div className="invalid-feedback">{errors.speaker}</div>}
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold" htmlFor="date">Fecha</label>
          <input id="date" name="date" type="date" className={fieldClass('date')} value={values.date} onChange={handleChange} />
          {errors.date && <div className="invalid-feedback">{errors.date}</div>}
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold" htmlFor="time">Hora</label>
          <input id="time" name="time" type="time" className={fieldClass('time')} value={values.time} onChange={handleChange} />
          {errors.time && <div className="invalid-feedback">{errors.time}</div>}
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold" htmlFor="capacity">Capacidad</label>
          <input id="capacity" name="capacity" type="number" min="1" className={fieldClass('capacity')} value={values.capacity} onChange={handleChange} />
          {errors.capacity && <div className="invalid-feedback">{errors.capacity}</div>}
        </div>
        <div className="col-md-4">
          <label className="form-label fw-semibold" htmlFor="modality">Modalidad</label>
          <select id="modality" name="modality" className="form-select" value={values.modality} onChange={handleChange}>
            <option>Presencial</option>
            <option>Virtual</option>
            <option>Híbrida</option>
          </select>
        </div>
        {values.modality !== 'Virtual' && (
          <div className="col-md-8">
            <label className="form-label fw-semibold" htmlFor="location">Lugar</label>
            <input id="location" name="location" className={fieldClass('location')} value={values.location} onChange={handleChange} placeholder="Auditorio, campus o aula" />
            {errors.location && <div className="invalid-feedback">{errors.location}</div>}
          </div>
        )}
        {values.modality !== 'Presencial' && (
          <div className="col-12">
            <label className="form-label fw-semibold" htmlFor="link">Enlace de acceso</label>
            <input id="link" name="link" type="url" className={fieldClass('link')} value={values.link} onChange={handleChange} placeholder="https://meet.google.com/..." />
            {errors.link && <div className="invalid-feedback">{errors.link}</div>}
          </div>
        )}
        <div className="col-12">
          <label className="form-label fw-semibold" htmlFor="description">Descripción</label>
          <textarea id="description" name="description" rows="4" className={fieldClass('description')} value={values.description} onChange={handleChange} />
          {errors.description && <div className="invalid-feedback">{errors.description}</div>}
        </div>
      </div>
      <div className="d-flex justify-content-end mt-4">
        <button className="btn btn-primary px-4" type="submit" disabled={busy}>
          {busy ? 'Guardando...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
