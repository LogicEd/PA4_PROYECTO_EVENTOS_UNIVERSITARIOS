import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventForm from '../components/EventForm';

test('valida campos obligatorios antes de enviar', async () => {
  const user = userEvent.setup();
  render(<EventForm onSubmit={jest.fn()} />);
  await user.click(screen.getByRole('button', { name: /guardar evento/i }));
  expect(screen.getByText(/ingrese el título/i)).toBeInTheDocument();
  expect(screen.getByText(/seleccione una fecha/i)).toBeInTheDocument();
});

test('envía un evento válido', async () => {
  const user = userEvent.setup();
  const onSubmit = jest.fn();
  render(<EventForm onSubmit={onSubmit} />);

  await user.type(screen.getByLabelText(/título/i), 'Conferencia de seguridad web');
  await user.type(screen.getByLabelText(/ponente/i), 'Carlos Pérez');
  await user.type(screen.getByLabelText(/^fecha$/i), '2099-08-10');
  await user.type(screen.getByLabelText(/^hora$/i), '15:30');
  await user.type(screen.getByLabelText(/^lugar$/i), 'Auditorio principal');
  await user.type(screen.getByLabelText(/descripción/i), 'Buenas prácticas para desarrollar aplicaciones web seguras.');
  await user.click(screen.getByRole('button', { name: /guardar evento/i }));

  expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({
    title: 'Conferencia de seguridad web',
    capacity: 30,
  }));
});
