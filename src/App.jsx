import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import BookingModal from './components/BookingModal';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import WorkPage from './pages/WorkPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('');

  const handleOpenBooking = (serviceSlug = '') => {
    setBookingService(typeof serviceSlug === 'string' ? serviceSlug : '');
    setBookingOpen(true);
  };

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-paper text-ink">
        <Navbar onOpenBooking={() => handleOpenBooking()} />
        <div className="flex-1">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/services"
              element={<ServicesPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/services/:slug"
              element={<ServiceDetailPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/work"
              element={<WorkPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/about"
              element={<AboutPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="/contact"
              element={<ContactPage onOpenBooking={handleOpenBooking} />}
            />
            <Route
              path="*"
              element={<HomePage onOpenBooking={handleOpenBooking} />}
            />
          </Routes>
        </div>
        <Footer onOpenBooking={() => handleOpenBooking()} />
        <WhatsAppFloat />
        <BookingModal
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
          initialService={bookingService}
        />
      </div>
    </BrowserRouter>
  );
}
