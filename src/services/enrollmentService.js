import api from './api';

export const enrollmentService = {
  async getAll() {
    const { data } = await api.get('/enrollments?_expand=event&_expand=participant&_sort=registeredAt&_order=desc');
    return data;
  },
  async create(payload) {
    const { data: duplicate } = await api.get('/enrollments', {
      params: { eventId: payload.eventId, participantId: payload.participantId },
    });
    if (duplicate.length > 0) throw new Error('El participante ya está inscrito en este evento.');

    const [{ data: event }, { data: current }] = await Promise.all([
      api.get(`/events/${payload.eventId}`),
      api.get('/enrollments', { params: { eventId: payload.eventId } }),
    ]);
    if (current.length >= Number(event.capacity)) throw new Error('El evento alcanzó su capacidad máxima.');

    const { data } = await api.post('/enrollments', {
      ...payload,
      registeredAt: new Date().toISOString(),
    });
    return data;
  },
  async remove(id) {
    await api.delete(`/enrollments/${id}`);
  },
};
