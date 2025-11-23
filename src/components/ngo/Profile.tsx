import { useState, useEffect } from 'react';
import { Mail, LogOut, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { getAuth, signOut } from 'firebase/auth';
import { fireBaseApp } from '../../firebase.js';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { toast } from 'react-toastify';

interface NGOData {
  orgName: string;
  email: string;
  profilePic?: string;
  isVerified: boolean;
  regId: string;
  address: string;
  phone: string;
}

export function Profile() {
  const auth = getAuth(fireBaseApp);
  const db = getFirestore(fireBaseApp);
  const navigate = useNavigate();

  const [ngoData, setNgoData] = useState<NGOData | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch NGO data on mount
  useEffect(() => {
    const fetchNGOData = async () => {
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
          setNgoData({
            ...data,
            profilePic: data.profilePic || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.orgName)}`,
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

    fetchNGOData();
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

  if (!ngoData) return null;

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
                    src={ngoData.profilePic}
                    alt={ngoData.orgName}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-2">
                <h3 className="text-xl text-gray-900">{ngoData.orgName}</h3>
                {ngoData.isVerified ? (
                  <div className="flex items-center justify-center sm:justify-start gap-1 px-3 py-1 bg-green-100 rounded-full mx-auto sm:mx-0 w-fit">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-xs text-green-600">Verified</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center sm:justify-start gap-1 px-3 py-1 bg-red-100 rounded-full mx-auto sm:mx-0 w-fit">
                    <XCircle className="w-4 h-4 text-red-600" />
                    <span className="text-xs text-red-600">Not Verified</span>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-2 text-gray-600 mb-4">
                <Mail className="w-4 h-4" />
                <span className="text-sm">{ngoData.email}</span>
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

        {/* Additional Details */}
        <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
          <h4 className="text-lg text-gray-900 mb-4">Organization Details</h4>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-500">Registration Number</label>
              <p className="text-gray-900 mt-1">{ngoData.regId}</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Phone Number</label>
              <p className="text-gray-900 mt-1">{ngoData.phone}</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Address</label>
              <p className="text-gray-900 mt-1">{ngoData.address}</p>
            </div>

            <div>
              <label className="text-sm text-gray-500">Verification Status</label>
              <p className="text-gray-900 mt-1">
                {ngoData.isVerified 
                  ? 'Your organization has been verified with registered documents.'
                  : 'Verification pending. Please submit your registered documents.'}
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
