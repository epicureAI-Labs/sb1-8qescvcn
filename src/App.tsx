import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ProceduresPage from './pages/ProceduresPage';
import AboutPage from './pages/AboutPage';
import BookingPage from './pages/BookingPage';
import SecondOpinionPage from './pages/SecondOpinionPage';
import VirtualConsultationPage from './pages/VirtualConsultationPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/procedures" element={<ProceduresPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/second-opinion-online" element={<SecondOpinionPage />} />
          <Route path="/virtual-consultation" element={<VirtualConsultationPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
