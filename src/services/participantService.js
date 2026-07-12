import api from './api';

export const participantService = {
  async getAll() {
    const { data } = await api.get('/participants?_sort=name&_order=asc');
    return data;
  },
  async create(payload) {
    const { data } = await api.post('/participants', payload);
    return data;
  },
};
