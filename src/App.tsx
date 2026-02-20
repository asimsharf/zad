import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { Marketplace } from './pages/Marketplace';
import { Checkout } from './pages/Checkout';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col" dir="rtl">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/shop" element={<Marketplace />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <FooterWrapper />
      </div>
    </Router>
  );
}

function FooterWrapper() {
  // Hide footer on admin dashboard
  const isDashboard = window.location.pathname.startsWith('/admin');
  if (isDashboard) return null;
  return <Footer />;
}
