import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { NGODashboard } from './pages/NGODashboard';
import { DonorDashboard } from './pages/DonorDashboard';
import { AuthSelection } from './components/auth/AuthSelection';
import { NGORegister } from './components/auth/NGORegister';
import { DonorRegister } from './components/auth/DonorRegister';
import { Login } from './components/auth/Login';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { ToastContainer } from 'react-toastify';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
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
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        {/* Logo/Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl bg-gradient-to-r from-[#ff5f3f] to-[#fda600] bg-clip-text text-transparent mb-4">
            ShareBite
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Connecting surplus food donors with NGOs to feed those in need
          </p>

          {/* Main CTA */}
          <Link
            to="/auth"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white rounded-lg hover:opacity-90 transition-opacity shadow-lg"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
            </svg>
            Get Started - Register / Login
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-gradient-to-r from-[#ff5f3f] to-[#fda600] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="text-gray-900 mb-2">For NGOs</h3>
            <p className="text-gray-600 text-sm">
              Receive food donations, manage requests, and track your impact in helping communities
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6">
            <div className="w-12 h-12 bg-gradient-to-r from-[#ff5f3f] to-[#fda600] rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="text-gray-900 mb-2">For Individuals</h3>
            <p className="text-gray-600 text-sm">
              Donate surplus food from events, celebrations, or daily meals to those in need
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}