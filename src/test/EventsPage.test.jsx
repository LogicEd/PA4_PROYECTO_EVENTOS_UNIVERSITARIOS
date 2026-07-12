import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import EventsPage from '../pages/EventsPage';
import { eventService } from '../services/eventService';

jest.mock('../services/eventService', () => ({
  eventService: { getAll: jest.fn(), remove: jest.fn() },
}));

beforeEach(() => {
  eventService.getAll.mockResolvedValue([
    { id: 1, title: 'React avanzado', type: 'Taller', date: '2099-01-01', time: '10:00', modality: 'Presencial', location: 'Aula 1', capacity: 30, speaker: 'Ana', description: 'Taller práctico para estudiantes universitarios.' },
    { id: 2, title: 'Innovación industrial', type: 'Seminario', date: '2099-02-01', time: '11:00', modality: 'Virtual', location: '', capacity: 50, speaker: 'Luis', description: 'Seminario de innovación y transformación digital.' },
  ]);
});

test('filtra eventos por texto', async () => {
  const user = userEvent.setup();
  render(<MemoryRouter><EventsPage /></MemoryRouter>);
  await waitFor(() => expect(screen.getByText(/react avanzado/i)).toBeInTheDocument());
  await user.type(screen.getByLabelText(/buscar evento/i), 'industrial');
  expect(screen.queryByText(/react avanzado/i)).not.toBeInTheDocument();
  expect(screen.getByText(/innovación industrial/i)).toBeInTheDocument();
});
