import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CreateServicePage from './pages/CreateServicePage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import EditServicePage from './pages/EditServicePage';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { borderRadius: '10px', background: '#1e293b', color: '#f1f5f9' },
        }}
      />
      <Navbar />
      <main className="main-container">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/new" element={<CreateServicePage />} />
          <Route path="/service/:id" element={<ServiceDetailPage />} />
          <Route path="/edit/:id" element={<EditServicePage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
