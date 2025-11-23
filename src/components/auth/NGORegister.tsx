import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { signInWithEmailAndPassword, signOut, signInWithPopup, GoogleAuthProvider, createUserWithEmailAndPassword, getAuth } from 'firebase/auth';
import { fireBaseApp } from '../../firebase.js';
import { log } from 'console';
import { doc, setDoc, getFirestore } from "firebase/firestore";
import { toast } from 'react-toastify';

export function NGORegister() {

  const [orgName, setOrgName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [regId, setRegId] = useState('');
  const [website, setWebsite] = useState("");
  const [password, setPassword] = useState('');
  const [confPass, setConfPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const auth = getAuth(fireBaseApp);
  const db = getFirestore(fireBaseApp);

  const handleSignUp = async(e: any)=>{
    e.preventDefault();

    // if(password != confPass){
    //   alert("Password isn't matching! Check again");
    // }
    
    try {
      
    await createUserWithEmailAndPassword(auth, email, password);
    const user = auth.currentUser;
    console.log(user);

    if(user){
      await setDoc(doc(db, "users", user.uid), { 
        orgName: orgName,
        phone: phone,
        address: address,
        pincode: pincode,
        regId: regId,
        website: website,
        type: "ngo",
        email: email,
        createdAt: new Date()
      });
    }

    alert("Registration successful!");
    toast.success("Registration successful!", {
      position: "top-center"
    });
    navigate("/ngo");

    } catch (error: any) {
      console.log(error);
      toast.error(error.message , {
        position: "top-center"
      });
    }
  }

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl text-gray-900 mb-2">NGO Registration</h1>
          <p className="text-gray-600">Join ShareBite to receive food donations</p>
        </div>

        {/* Form */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm">
          <form onSubmit={handleSignUp} className="space-y-5">
            {/* Organization Name */}
            <div>
              <Label htmlFor="organizationName">Organization's Name *</Label>
              <Input
                id="organizationName"
                type="text"
                placeholder="e.g., Helping Hands Foundation"
                value={orgName}
                onChange={(e) => {
                  setOrgName(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email">Official Gmail *</Label>
              <Input
                id="email"
                type="email"
                placeholder="organization@gmail.com"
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
              <Label htmlFor="address">Registered Address *</Label>
              <Input
                id="address"
                type="text"
                placeholder="Complete address with city and state"
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

            {/* Pincode */}
            <div>
              <Label htmlFor="pincode">Pincode *</Label>
              <Input
                id="pincode"
                type="text"
                placeholder="e.g., 110001"
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

            {/* Registration Number */}
            <div>
              <Label htmlFor="registrationNumber">Registration Number / NGO ID *</Label>
              <Input
                id="registrationNumber"
                type="text"
                placeholder="Official registration number"
                value={regId}
                onChange={(e) => {
                  setRegId(e.target.value);
                }}
                className="mt-2"
                required
              />
            </div>

            {/* Website URL */}
            <div>
              <Label htmlFor="website">Website URL (Optional)</Label>
              <Input
                id="website"
                type="url"
                placeholder="https://yourorganization.org"
                value={website}
                onChange={(e) => {
                  setWebsite(e.target.value);
                }}
                className="mt-2"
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
              Register NGO
            </Button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/auth/login?type=ngo" className="text-[#ff6e32] hover:underline">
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
