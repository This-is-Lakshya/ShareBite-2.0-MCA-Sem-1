import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { LogIn, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
import { fireBaseApp } from '../../firebase.js';
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { log } from 'console';

export function Login() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const auth = getAuth(fireBaseApp);
  const navigate = useNavigate();
  const db = getFirestore(fireBaseApp);

  const handleLogin = async (e: any) => {
  e.preventDefault();

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    const user = userCred.user;

    // console.log("Logged In!");

    // Fetch Firestore user info
    const snap = await getDoc(doc(db, "users", user.uid));

    if (!snap.exists()) {
      console.log("User profile not found");
      return;
    }

    const data = snap.data();

    // Redirect
    navigate(data.type === "ngo" ? "/ngo" : "/donor");

  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center">
              <LogIn className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-600">
            Login to your account
          </p>
        </div>

        {/* Form */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

            {/* Password */}
            <div>
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

            {/* Forgot Password Link */}
            <div className="text-right">
              <a href="#" className="text-sm text-[#ff6e32] hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white hover:opacity-90"
            >
              Login
            </Button>
          </form>

          {/* Register Links */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 mb-3">Don't have an account?</p>
            <div className="flex gap-3">
              <Link to="/auth/register/ngo" className="flex-1">
                <Button variant="outline" className="w-full border-gray-300 hover:border-[#ff6e32] text-sm">
                  Register as NGO
                </Button>
              </Link>
              <Link to="/auth/register/donor" className="flex-1">
                <Button variant="outline" className="w-full border-gray-300 hover:border-[#ff6e32] text-sm">
                  Register as Donor
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-6 text-center">
          <Link to="/auth" className="inline-flex items-center gap-2 text-gray-600 hover:text-[#ff6e32]">
            <ArrowLeft className="w-4 h-4" />
            Back to selection
          </Link>
        </div>
      </div>
    </div>
  );
}
