import { Link } from 'react-router-dom';
import { Building2, User } from 'lucide-react';
import { Button } from '../ui/button';

export function AuthSelection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Logo/Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-3">
            Welcome to <span className="bg-gradient-to-r from-[#ff5f3f] to-[#fda600] bg-clip-text text-transparent">ShareBite</span>
          </h1>
          <p className="text-gray-600">Connect surplus food with those in need</p>
        </div>

        {/* Selection Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* NGO Card */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[#ff6e32] transition-all">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center">
                <Building2 className="w-10 h-10 text-white" />
              </div>
            </div>
            <h2 className="text-2xl text-gray-900 text-center mb-3">I'm an NGO</h2>
            <p className="text-gray-600 text-center mb-6">
              Receive food donations and distribute them to communities in need
            </p>
            <div className="space-y-3">
              <Link to="/auth/register/ngo" className="block">
                <Button className="w-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white hover:opacity-90">
                  Register as NGO
                </Button>
              </Link>
              <Link to="/auth/login?type=ngo" className="block">
                <Button variant="outline" className="w-full border-gray-300 hover:border-[#ff6e32]">
                  Login
                </Button>
              </Link>
            </div>
          </div>

          {/* Individual Card */}
          <div className="bg-white border-2 border-gray-200 rounded-xl p-8 hover:border-[#ff6e32] transition-all">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
            </div>
            <h2 className="text-2xl text-gray-900 text-center mb-3">I'm an Individual</h2>
            <p className="text-gray-600 text-center mb-6">
              Donate surplus food from your home, events, or celebrations
            </p>
            <div className="space-y-3">
              <Link to="/auth/register/donor" className="block">
                <Button className="w-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white hover:opacity-90">
                  Register as Donor
                </Button>
              </Link>
              <Link to="/auth/login?type=donor" className="block">
                <Button variant="outline" className="w-full border-gray-300 hover:border-[#ff6e32]">
                  Login
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="text-center">
          <Link to="/" className="text-[#ff6e32] hover:underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
