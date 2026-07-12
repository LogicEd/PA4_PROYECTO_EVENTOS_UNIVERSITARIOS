import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import EventCard from '../components/EventCard';

const event = {
  id: 10,
  title: 'Taller de React',
  type: 'Taller',
  date: '2099-10-10',
  time: '10:00',
  modality: 'Presencial',
  location: 'Laboratorio 1',
  capacity: 30,
  speaker: 'Ana Torres',
  description: 'Taller práctico de componentes y consumo de servicios REST.',
};

test('muestra la información principal del evento', () => {
  render(<MemoryRouter><EventCard event={event} onDelete={jest.fn()} /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: /taller de react/i })).toBeInTheDocument();
  expect(screen.getByText(/laboratorio 1/i)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /editar/i })).toHaveAttribute('href', '/eventos/10/editar');
});

test('solicita eliminar el evento seleccionado', async () => {
  const user = userEvent.setup();
  const onDelete = jest.fn();
  render(<MemoryRouter><EventCard event={event} onDelete={onDelete} /></MemoryRouter>);
  await user.click(screen.getByRole('button', { name: /eliminar taller de react/i }));
  expect(onDelete).toHaveBeenCalledWith(event);
});
