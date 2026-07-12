export default function EventFilters({ filters, onChange, onClear }) {
  return (
    <section className="bg-white border rounded-4 p-3 p-lg-4 mb-4 shadow-sm" aria-label="Filtros de eventos">
      <div className="row g-3 align-items-end">
        <div className="col-lg-6">
          <label className="form-label fw-semibold" htmlFor="search">Buscar evento</label>
          <input
            id="search"
            className="form-control"
            type="search"
            name="query"
            value={filters.query}
            onChange={onChange}
            placeholder="Título, descripción, ponente o lugar"
          />
        </div>
        <div className="col-md-4 col-lg-3">
          <label className="form-label fw-semibold" htmlFor="type">Tipo</label>
          <select id="type" className="form-select" name="type" value={filters.type} onChange={onChange}>
            <option value="">Todos</option>
            <option value="Conferencia">Conferencia</option>
            <option value="Taller">Taller</option>
            <option value="Seminario">Seminario</option>
            <option value="Feria académica">Feria académica</option>
          </select>
        </div>
        <div className="col-md-4 col-lg-3 d-grid">
          <button className="btn btn-light border" type="button" onClick={onClear}>Limpiar filtros</button>
        </div>
      </div>
    </section>
  );
}
