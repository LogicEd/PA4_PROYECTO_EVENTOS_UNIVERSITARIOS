import api from './api';

export const eventService = {
  async getAll() {
    const { data } = await api.get('/events?_sort=date&_order=asc');
    return data;
  },
  async getById(id) {
    const { data } = await api.get(`/events/${id}`);
    return data;
  },
  async create(payload) {
    const { data } = await api.post('/events', payload);
    return data;
  },
  async update(id, payload) {
    const { data } = await api.put(`/events/${id}`, payload);
    return data;
  },
  async remove(id) {
    await api.delete(`/events/${id}`);
  },
};
