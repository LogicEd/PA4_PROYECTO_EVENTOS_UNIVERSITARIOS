import { useState } from 'react';

const initialState = { name: '', email: '', code: '', role: 'Estudiante' };

export default function ParticipantForm({ onSubmit, busy = false }) {
  const [values, setValues] = useState(initialState);
  const [errors, setErrors] = useState({});

  const handleChange = ({ target }) => {
    setValues((current) => ({ ...current, [target.name]: target.value }));
    setErrors((current) => ({ ...current, [target.name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Ingrese nombres y apellidos.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Ingrese un correo válido.';
    if (!values.code.trim()) nextErrors.code = 'Ingrese el código institucional.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const success = await onSubmit(values);
      if (success) setValues(initialState);
    }
  };

  return (
    <form className="bg-white border rounded-4 p-4 shadow-sm" onSubmit={handleSubmit} noValidate>
      <h2 className="h5 mb-3">Registrar participante</h2>
      <div className="row g-3">
        <div className="col-12">
          <label className="form-label fw-semibold" htmlFor="name">Nombres y apellidos</label>
          <input id="name" name="name" className={`form-control ${errors.name ? 'is-invalid' : ''}`} value={values.name} onChange={handleChange} />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>
        <div className="col-12">
          <label className="form-label fw-semibold" htmlFor="email">Correo institucional</label>
          <input id="email" name="email" type="email" className={`form-control ${errors.email ? 'is-invalid' : ''}`} value={values.email} onChange={handleChange} />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold" htmlFor="code">Código</label>
          <input id="code" name="code" className={`form-control ${errors.code ? 'is-invalid' : ''}`} value={values.code} onChange={handleChange} />
          {errors.code && <div className="invalid-feedback">{errors.code}</div>}
        </div>
        <div className="col-md-6">
          <label className="form-label fw-semibold" htmlFor="role">Tipo</label>
          <select id="role" name="role" className="form-select" value={values.role} onChange={handleChange}>
            <option>Estudiante</option>
            <option>Docente</option>
          </select>
        </div>
      </div>
      <button className="btn btn-primary w-100 mt-4" type="submit" disabled={busy}>
        {busy ? 'Registrando...' : 'Registrar participante'}
      </button>
    </form>
  );
}
