import { useState, useEffect } from 'react';
import { MessageCircle, Check } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { getFirestore, collection, onSnapshot, doc, updateDoc, addDoc } from "firebase/firestore";
import { fireBaseApp } from '../../firebase.js';
import emailjs from 'emailjs-com';

interface Request {
  id: string;
  donorId: string;
  donorName: string;
  donorEmail: string;
  quantity: string;
  foodType: 'raw' | 'cooked' | 'packaged';
  location: string;
  status: string;
}

export function NewRequests() {
  const [requests, setRequests] = useState<Request[]>([]);
  const [showAcceptDialog, setShowAcceptDialog] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<Request | null>(null);
  const [acceptQuantity, setAcceptQuantity] = useState('');

  const db = getFirestore(fireBaseApp);

  // Fetch requests from Firestore in real-time
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "donationRequests"), (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Request[];
      setRequests(data.filter(r => r.status === "pending"));
    });

    return () => unsub();
  }, []);

  const handleAcceptClick = (request: Request) => {
    setSelectedRequest(request);
    setAcceptQuantity(request.quantity);
    setShowAcceptDialog(true);
  };

  const handleConfirmAccept = async () => {
    if (!selectedRequest) return;

    const match = selectedRequest.quantity.match(/([\d.]+)/);
    const requestedQty = match ? parseFloat(match[1]) : 0;
    const acceptedMatch = acceptQuantity.match(/([\d.]+)/);
    const acceptedQty = acceptedMatch ? parseFloat(acceptedMatch[1]) : 0;

    if (acceptedQty <= 0 || acceptedQty > requestedQty) {
      alert("Accepted quantity must be greater than 0 and less than or equal to requested quantity.");
      return;
    }

    // Update accepted request in Firestore
    await updateDoc(doc(db, "donationRequests", selectedRequest.id), {
      status: "accepted",
      acceptedQuantity: acceptQuantity
    });

    // Create new pending request for leftover quantity
    if (acceptedQty < requestedQty) {
      const unit = selectedRequest.quantity.replace(/[0-9.]/g, '').trim();
      const remainingQty = (requestedQty - acceptedQty) + ' ' + unit;

      await addDoc(collection(db, "donationRequests"), {
        donorId: selectedRequest.donorId,
        donorName: selectedRequest.donorName,
        donorEmail: selectedRequest.donorEmail,
        quantity: remainingQty,
        foodType: selectedRequest.foodType,
        location: selectedRequest.location,
        status: "pending"
      });
    }

    // ------------------ SEND EMAIL USING EMAILJS ------------------
    try {
      await emailjs.send(
        "default_service",
        "template_i0rsb6e",
        {
          donor_name: selectedRequest.donorName,
          donor_email: selectedRequest.donorEmail,
          accepted_quantity: acceptQuantity,
          requested_quantity: selectedRequest.quantity,
          food_type: selectedRequest.foodType,
          location: selectedRequest.location,
        },
        "komQyHIVGNNphiys5"
      );

      console.log("Email sent successfully");
    } catch (error) {
      console.error("Email sending failed:", error);
    }
    // --------------------------------------------------------------

    setShowAcceptDialog(false);
    setShowSuccessDialog(true);
    setAcceptQuantity('');
  };

  const handleContact = (request: Request) => {
    console.log('Contact:', request.donorName);
  };

  return (
    <div>
      <h2 className="text-2xl text-gray-900 mb-6">New Donation Requests</h2>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Quantity</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Food Type</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Location</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {requests.map(request => (
              <tr key={request.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.donorName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{request.quantity}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    request.foodType === 'raw' ? 'bg-green-100 text-green-800' :
                    request.foodType === 'cooked' ? 'bg-blue-100 text-blue-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {request.foodType.charAt(0).toUpperCase() + request.foodType.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{request.location}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex gap-2">
                    <button onClick={() => handleContact(request)} className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
                      <MessageCircle className="w-4 h-4 text-gray-600" />
                    </button>
                    <button onClick={() => handleAcceptClick(request)} className="p-2 rounded-lg bg-gradient-to-r from-[#ff5f3f] to-[#fda600] hover:opacity-90">
                      <Check className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {requests.map(request => (
          <div key={request.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="text-gray-900 mb-1">{request.donorName}</h3>
                <span className={`inline-block px-2 py-1 rounded-full text-xs ${
                  request.foodType === 'raw' ? 'bg-green-100 text-green-800' :
                  request.foodType === 'cooked' ? 'bg-blue-100 text-blue-800' :
                  'bg-purple-100 text-purple-800'
                }`}>
                  {request.foodType.charAt(0).toUpperCase() + request.foodType.slice(1)}
                </span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Quantity:</span>
                <span className="text-gray-900">{request.quantity}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Location:</span>
                <span className="text-gray-900 text-right">{request.location}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => handleContact(request)} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-sm">
                <MessageCircle className="w-4 h-4 text-gray-600" /> Contact
              </button>
              <button onClick={() => handleAcceptClick(request)} className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white hover:opacity-90 text-sm">
                <Check className="w-4 h-4" /> Accept
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Accept Dialog */}
      <Dialog open={showAcceptDialog} onOpenChange={setShowAcceptDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Accept Donation Request</DialogTitle>
          </DialogHeader>

          <div className="py-4">
            <Label htmlFor="quantity">How much quantity do you want to accept?</Label>
            <Input
              id="quantity"
              value={acceptQuantity}
              onChange={(e) => setAcceptQuantity(e.target.value)}
              placeholder="Enter quantity"
              className="mt-2"
            />
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={() => setShowAcceptDialog(false)} className="w-full sm:w-auto">
              Cancel
            </Button>
            <Button onClick={handleConfirmAccept} className="w-full sm:w-auto bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white">
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Success!</DialogTitle>
          </DialogHeader>

          <div className="py-4 flex flex-col items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-white" />
            </div>
            <p className="text-center text-gray-900">Request accepted successfully!</p>
          </div>

          <DialogFooter>
            <Button onClick={() => setShowSuccessDialog(false)} className="w-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white">
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
