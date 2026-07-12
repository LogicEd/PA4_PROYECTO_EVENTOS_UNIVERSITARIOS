import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EnrollmentForm from '../components/EnrollmentForm';

const events = [{ id: 1, title: 'Conferencia de IA' }];
const participants = [{ id: 2, name: 'Luis Ramos', code: '20261234' }];

test('crea una inscripción con las selecciones realizadas', async () => {
  const user = userEvent.setup();
  const onSubmit = jest.fn().mockResolvedValue(true);
  render(<EnrollmentForm events={events} participants={participants} onSubmit={onSubmit} />);
  await user.selectOptions(screen.getByLabelText(/evento/i), '1');
  await user.selectOptions(screen.getByLabelText(/participante/i), '2');
  await user.click(screen.getByRole('button', { name: /inscribir/i }));
  expect(onSubmit).toHaveBeenCalledWith({ eventId: 1, participantId: 2 });
});
