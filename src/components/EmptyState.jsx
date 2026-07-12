export default function EmptyState({ title, message, action }) {
  return (
    <div className="empty-state text-center p-5 bg-white border rounded-4">
      <div className="empty-icon mb-3" aria-hidden="true">◎</div>
      <h2 className="h5">{title}</h2>
      <p className="text-secondary mb-3">{message}</p>
      {action}
    </div>
  );
}
