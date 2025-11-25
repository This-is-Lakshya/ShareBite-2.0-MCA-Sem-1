import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { NGODashboard } from './pages/NGODashboard';
import { DonorDashboard } from './pages/DonorDashboard';
import { AuthSelection } from './components/auth/AuthSelection';
import { NGORegister } from './components/auth/NGORegister';
import { DonorRegister } from './components/auth/DonorRegister';
import { Login } from './components/auth/Login';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { ToastContainer } from 'react-toastify';
import './home.css';

import NavBar from './components/home/NavBar';
import LandingPage from './components/home/LandingPage';
import OurImpact from './components/home/OurImpact';
import Footer from './components/home/Footer';
import Contact from './components/home/Contact';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<HomePage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/auth" element={<AuthSelection />} />
        <Route path="/auth/register/ngo" element={<NGORegister />} />
        <Route path="/auth/register/donor" element={<DonorRegister />} />
        <Route path="/auth/login" element={<Login />} />
        <Route 
          path="/ngo" 
          element={
            <ProtectedRoute requiredType="ngo">
              <NGODashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/donor" 
          element={
            <ProtectedRoute requiredType="donor">
              <DonorDashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
      <ToastContainer />
    </Router>
  );
}

function HomePage() {
  return (
    <main className='Home'>

      <NavBar />
      
      <LandingPage />

      <OurImpact />

      <Footer />

    </main>
  );
}