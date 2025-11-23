import { Mail, LogOut, Phone, MapPin } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth, signOut } from 'firebase/auth';
import { fireBaseApp } from '../../firebase.js';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { toast } from 'react-toastify';

interface NGOData {
  name: string;
  email: string;
  profilePic?: string;
  isVerified: boolean;
  address: string;
  phone: string;
}

export function Profile() {

  const auth = getAuth(fireBaseApp);
  const db = getFirestore(fireBaseApp);
  const navigate = useNavigate();

  const [donorData, setDonorData] = useState<NGOData | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch NGO data on mount
    useEffect(() => {
      const fetchDonorData = async () => {
        const user = auth.currentUser;
  
        if (!user) {
          // Not logged in, redirect to login
          navigate('/auth');
          return;
        }
  
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
  
          if (docSnap.exists()) {
            const data = docSnap.data() as NGOData;
  
            // Provide default profilePic if not exists
            setDonorData({
              ...data,
              profilePic: data.profilePic || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}`,
            });
          } else {
            toast.error('NGO profile not found', { position: 'top-center' });
          }
        } catch (err: unknown) {
          toast.error('Error fetching profile', { position: 'top-center' });
        } finally {
          setLoading(false);
        }
      };
  
      fetchDonorData();
    }, [auth, db, navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully', { position: 'top-center' });
      navigate('/');
    } catch (err: unknown) {
      toast.error('Error logging out', { position: 'top-center' });
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!donorData) return null;

  return (
    <div>
      <h2 className="text-2xl text-gray-900 mb-6">Profile</h2>

      <div className="max-w-3xl">
        {/* Profile Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 mb-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Profile Picture */}
            <div className="flex-shrink-0 mx-auto sm:mx-0">
              <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-r from-[#ff5f3f] to-[#fda600] p-1">
                <div className="w-full h-full rounded-full overflow-hidden bg-white">
                  <ImageWithFallback
                    src={donorData.profilePic}
                    alt={donorData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl text-gray-900 mb-2">{donorData.name}</h3>
              
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600">
                  <Mail className="w-4 h-4" />
                  <span className="text-sm">{donorData.email}</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600">
                  <Phone className="w-4 h-4" />
                  <span className="text-sm">{donorData.phone}</span>
                </div>
              </div>

              <Button
                onClick={handleLogout}
                variant="outline"
                className="flex items-center gap-2 mx-auto sm:mx-0"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8 mb-6">
          <h4 className="text-lg text-gray-900 mb-4">Donation Statistics</h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gradient-to-r from-[#ff5f3f]/10 to-[#fda600]/10 rounded-lg">
              <p className="text-3xl text-gray-900 mb-1">29</p>
              <p className="text-sm text-gray-600">Total Donations</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-r from-[#ff5f3f]/10 to-[#fda600]/10 rounded-lg">
              <p className="text-3xl text-gray-900 mb-1">1.2</p>
              <p className="text-sm text-gray-600">Tons Donated</p>
            </div>
          </div>
        </div>

        {/* Additional Details */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
          <h4 className="text-lg text-gray-900 mb-4">Personal Details</h4>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-500">Address</label>
              <div className="flex items-start gap-2 mt-1">
                <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <p className="text-gray-900">{donorData.address}</p>
              </div>
            </div>

            <div>
              <label className="text-sm text-gray-500">Member Since</label>
              <p className="text-gray-900 mt-1">2019</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Impact</label>
              <p className="text-gray-900 mt-1">
                Your donations have helped feed approximately 2,400 people in need. Thank you for making a difference!
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200">
            <button className="text-[#ff6e32] hover:underline text-sm">
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
