export function formatDate(value) {
  if (!value) return 'Fecha por confirmar';
  return new Intl.DateTimeFormat('es-PE', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${value}T00:00:00Z`));
}

export function eventStatus(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const eventDate = new Date(`${date}T00:00:00`);
  if (eventDate < today) return { label: 'Finalizado', className: 'text-bg-secondary' };
  if (eventDate.getTime() === today.getTime()) return { label: 'Hoy', className: 'text-bg-success' };
  return { label: 'Próximo', className: 'text-bg-primary' };
}
