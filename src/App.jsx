import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Dashboard from './pages/app/Dashboard';
import CreateTour from './pages/app/CreateTour';
import TourPage from './pages/TourPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/app" element={<Dashboard />} />
          <Route path="/app/create" element={<CreateTour />} />
          <Route path="/tour/:id" element={<TourPage />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
