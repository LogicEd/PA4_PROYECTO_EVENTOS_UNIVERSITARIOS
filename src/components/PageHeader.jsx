export default function PageHeader({ eyebrow, title, description, actions }) {
  return (
    <header className="page-header py-4 py-lg-5">
      <div className="container d-flex flex-column flex-lg-row align-items-lg-end justify-content-between gap-3">
        <div>
          {eyebrow && <div className="text-uppercase fw-semibold small text-primary mb-2 letter-spacing">{eyebrow}</div>}
          <h1 className="display-6 fw-bold mb-2">{title}</h1>
          {description && <p className="text-secondary mb-0 page-description">{description}</p>}
        </div>
        {actions && <div className="d-flex gap-2 flex-wrap">{actions}</div>}
      </div>
    </header>
  );
}
