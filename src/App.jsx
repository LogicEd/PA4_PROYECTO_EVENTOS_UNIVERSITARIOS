import { Navigate, Route, Routes } from 'react-router-dom';
import AppNavbar from './components/AppNavbar';
import HomePage from './pages/HomePage';
import EventsPage from './pages/EventsPage';
import EventCreatePage from './pages/EventCreatePage';
import EventEditPage from './pages/EventEditPage';
import ParticipantsPage from './pages/ParticipantsPage';
import EnrollmentsPage from './pages/EnrollmentsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <div className="app-shell">
      <AppNavbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/eventos" element={<EventsPage />} />
          <Route path="/eventos/nuevo" element={<EventCreatePage />} />
          <Route path="/eventos/:id/editar" element={<EventEditPage />} />
          <Route path="/participantes" element={<ParticipantsPage />} />
          <Route path="/inscripciones" element={<EnrollmentsPage />} />
          <Route path="/inicio" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="border-top bg-white py-4 mt-auto">
        <div className="container text-center text-secondary small">
          UC Eventos · Proyecto de Ingeniería Web · 2026
        </div>
      </footer>
    </div>
  );
}
