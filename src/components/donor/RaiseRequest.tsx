import { useState } from 'react';
import { MapPin, Clock, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '../ui/dialog';
import { getFirestore, collection, addDoc, serverTimestamp, doc, getDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { fireBaseApp } from '../../firebase.js';
import { toast } from 'react-toastify';

export function RaiseRequest() {
  const [formData, setFormData] = useState({
    foodType: '',
    quantity: '',
    location: '',
    cookingTime: '',
    description: '',
    contactNumber: '',
  });
  const [showMap, setShowMap] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);

  const db = getFirestore(fireBaseApp);
  const auth = getAuth(fireBaseApp);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const user = auth.currentUser;

      if (!user) {
        toast.error("You must be logged in to raise a request");
        return;
      }

      // Fetch user's name and email from Firestore
      const userDoc = await getDoc(doc(db, "users", user.uid));
      const userData = userDoc.exists() ? userDoc.data() : null;

      if (!userData) {
        toast.error("User information not found");
        return;
      }

      const donorName = userData.name || "";
      const donorEmail = userData.email || "";

      // Save data to Firestore
      await addDoc(collection(db, "donationRequests"), {
        donorId: user.uid,
        donorName,
        donorEmail, // Save email too
        foodType: formData.foodType,
        quantity: formData.quantity,
        location: formData.location,
        cookingTime: formData.cookingTime,
        description: formData.description,
        contactNumber: formData.contactNumber,
        status: "pending",
        createdAt: serverTimestamp()
      });

      toast.success("Request submitted successfully!");
      setShowSuccessDialog(true);

      // Reset form
      setFormData({
        foodType: '',
        quantity: '',
        location: '',
        cookingTime: '',
        description: '',
        contactNumber: '',
      });

    } catch (error: any) {
      console.error(error);
      toast.error("Failed to submit request: " + error.message);
    }
  };

  const handleLocationSelect = (location: string) => {
    setFormData({ ...formData, location });
    setShowMap(false);
  };

  return (
    <div>
      <h2 className="text-2xl text-gray-900 mb-6">Raise Donation Request</h2>

      <div className="max-w-3xl">
        <div className="bg-white border border-gray-200 rounded-lg p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Food Type */}
            <div>
              <Label htmlFor="foodType" className="flex items-center gap-2">
                <Package className="w-4 h-4" />
                Food Type *
              </Label>
              <Select 
                value={formData.foodType} 
                onValueChange={(value: any) => setFormData({ ...formData, foodType: value })}
                required
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select food type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="raw">Raw Food</SelectItem>
                  <SelectItem value="cooked">Cooked Food</SelectItem>
                  <SelectItem value="packaged">Packaged Food</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Quantity */}
            <div>
              <Label htmlFor="quantity">Quantity *</Label>
              <Input
                id="quantity"
                type="text"
                placeholder="e.g., 50 kg, 30 meals, 100 packets"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                className="mt-2"
                required
              />
            </div>

            {/* Location */}
            <div>
              <Label className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Location *
              </Label>
              <div className="flex gap-2 mt-2">
                <Input
                  type="text"
                  placeholder="Enter your location"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="flex-1"
                  required
                />
                <Button
                  type="button"
                  onClick={() => setShowMap(true)}
                  className="bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white hover:opacity-90"
                >
                  <MapPin className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Cooking Time */}
            <div>
              <Label htmlFor="cookingTime" className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                When was it cooked? *
              </Label>
              <Select 
                value={formData.cookingTime} 
                onValueChange={(value: any) => setFormData({ ...formData, cookingTime: value })}
                required
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="less-1">Less than 1 hour ago</SelectItem>
                  <SelectItem value="1-2">1-2 hours ago</SelectItem>
                  <SelectItem value="2-4">2-4 hours ago</SelectItem>
                  <SelectItem value="4-6">4-6 hours ago</SelectItem>
                  <SelectItem value="6-12">6-12 hours ago</SelectItem>
                  <SelectItem value="na">Not Applicable (Raw/Packaged)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Contact Number */}
            <div>
              <Label htmlFor="contactNumber">Contact Number *</Label>
              <Input
                id="contactNumber"
                type="tel"
                placeholder="e.g., +91 98765 43210"
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                className="mt-2"
                required
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description">Additional Details (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Any special instructions or details about the food..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="mt-2"
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white hover:opacity-90"
            >
              Submit Request
            </Button>
          </form>
        </div>
      </div>

      {/* Map and Success dialogs remain the same */}
      {/* You can keep your Dialog components unchanged */}
    </div>
  );
}
