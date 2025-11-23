import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
import { fireBaseApp } from '../../firebase.js';
import { log } from 'console';
import { doc, setDoc, getFirestore } from "firebase/firestore";
import { toast } from 'react-toastify';

export function DonorRegister() {

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confPass, setConfPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const auth = getAuth(fireBaseApp);
  const db = getFirestore(fireBaseApp);

  const navigate = useNavigate();

  const handleSignUp = async(e: any)=>{
    e.preventDefault();
    
    try {
      
    await createUserWithEmailAndPassword(auth, email, password);
    const user = auth.currentUser;
    console.log(user);

    if(user){
      await setDoc(doc(db, "users", user.uid), {
        name: name,
        phone: phone,
        address: address,
        type: "donor",
        email: email,
        createdAt: new Date()
      });
    }
      
      alert("Registration successful!");
      toast.success("Registration successful!", {
        position: "top-center"
      });
      navigate("/donor");

    } catch (error: any) {
      console.log(error);
      toast.error(error.message , {
        position: "top-center"
      });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl text-gray-900 mb-2">Individual Registration</h1>
          <p className="text-gray-600">Join ShareBite to donate surplus food</p>
        </div>

        {/* Form */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm">
          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Full Name */}
            <div>
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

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

            {/* Phone */}
            <div>
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

            {/* Address */}
            <div>
              <Label htmlFor="address">Address *</Label>
              <Input
                id="address"
                type="text"
                placeholder="Your address with city and state"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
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
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                className="mt-2"
                required
                minLength={8}
              />
            </div>

            {/* Confirm Password */}
            <div>
              <Label htmlFor="confirmPassword">Confirm Password *</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Re-enter your password"
                value={confPass}
                onChange={(e) => setConfPass(e.target.value)}
                className="mt-2"
                required
                minLength={8}
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white hover:opacity-90"
            >
              Register as Donor
            </Button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/auth/login?type=donor" className="text-[#ff6e32] hover:underline">
                Login here
              </Link>
            </p>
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
