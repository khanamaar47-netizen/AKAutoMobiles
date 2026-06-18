import React, { useState, useEffect } from 'react';
import { SERVICE_PACKAGES, ServicePackage } from '../data';
import { X, Calendar, Clock, MapPin, CheckCircle, Car } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageId?: string;
}

export default function BookingModal({ isOpen, onClose, selectedPackageId }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bikeModel, setBikeModel] = useState('');
  const [servicePackage, setServicePackage] = useState(selectedPackageId || 'general');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('09:30 AM');
  const [address, setAddress] = useState('');
  const [emergency, setEmergency] = useState(false);
  const [desc, setDesc] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [gpsLoading, setGpsLoading] = useState(false);

  // Sync prop changes
  useEffect(() => {
    if (selectedPackageId) {
      setServicePackage(selectedPackageId);
    }
  }, [selectedPackageId]);

  if (!isOpen) return null;

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setAddress(`GPS Address (Lat: ${latitude.toFixed(4)}, Lng: ${longitude.toFixed(4)}) - Auto Captured`);
        setGpsLoading(false);
      },
      (error) => {
        console.error("GPS error:", error);
        // Fallback or simulated spot
        setAddress("HSR Layout Sector 3 near HSR Club, Bengaluru (Simulated Spotlight)");
        setGpsLoading(false);
      },
      { timeout: 10000 }
    );
  };

  const currentPkgObj = SERVICE_PACKAGES.find(p => p.id === servicePackage);
  const estimateCost = currentPkgObj ? currentPkgObj.estimate : 500; // default/custom estimation

  const getWhatsAppURL = (bRef: string) => {
    const pkgName = servicePackage === 'custom' ? 'Custom Diagnostic' : currentPkgObj?.name || servicePackage;
    const isEmergency = emergency ? "🚨 EMERGENCY BREAKDOWN" : "Regular Appointment Slot";
    const locationAddress = address ? `\n📍 Service Spot: ${address}` : "";
    const problemDesc = desc ? `\n🔧 Notes: ${desc}` : "";

    const messageText = `Hello AK Automobiles, I would like to confirm my booking:
🎫 Ref: ${bRef}
👤 Client: ${name} (${phone})
🏍️ Vehicle: ${bikeModel}
📅 Date & Slot: ${date} @ ${timeSlot}
🛠️ Package: ${pkgName} (Est: ₹${estimateCost})
⚠️ Type: ${isEmergency}${locationAddress}${problemDesc}`;

    return `https://wa.me/918088721272?text=${encodeURIComponent(messageText)}`;
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !bikeModel.trim() || !date) {
      alert("Please fill in all required fields.");
      return;
    }

    if (phone.replace(/\D/g, '').length < 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    
    // Simulate booking process with a standard client timeout
    setTimeout(() => {
      const ref = `AK-${Date.now().toString().slice(-6)}`;
      const newBooking = {
        ref,
        name,
        phone,
        bikeModel,
        servicePackage,
        date,
        timeSlot,
        address,
        emergency,
        desc,
        status: 'Confirmed',
        timestamp: new Date().toISOString()
      };

      // Save to localStorage
      try {
        const stored = localStorage.getItem('ak_bookings');
        const list = stored ? JSON.parse(stored) : [];
        list.push(newBooking);
        localStorage.setItem('ak_bookings', JSON.stringify(list));
      } catch (e) {
        console.error("Storage error:", e);
      }

      setBookingRef(ref);
      setLoading(false);
      setSuccess(true);

      // Automatically open pre-filled WhatsApp message
      try {
        const urlToOpen = getWhatsAppURL(ref);
        window.open(urlToOpen, "_blank");
      } catch (err) {
        console.error("Automatic WhatsApp redirection restricted by standard sandboxed browser policies:", err);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[200] flex justify-center items-center p-4 overflow-y-auto animate-fade-in">
      <div 
        className="w-full max-w-lg bg-surface-container border border-outline rounded-sm overflow-hidden flex flex-col gold-shadow transition-transform transform scale-100"
        role="dialog"
      >
        {/* Modal Header */}
        <div className="bg-surface p-6 flex justify-between items-center border-b border-outline">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary">build_circle</span>
            <h3 className="font-headline-md text-headline-md font-bold text-primary" id="modal-title">
              {emergency ? 'Emergency Breakdown Alert' : 'Schedule Workshop Service'}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="text-primary hover:text-secondary transition-colors cursor-pointer"
            aria-label="Close booking modal"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Content */}
        {!success ? (
          <form onSubmit={handleBook} className="p-6 overflow-y-auto max-h-[75vh] space-y-5 text-primary bg-surface-container">
            {/* Quick emergency toggle */}
            <div className="bg-secondary/10 border border-secondary/25 p-4 flex items-center justify-between rounded-sm">
              <div>
                <p className="font-label-bold text-label-bold text-secondary flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping inline-block"></span>
                  Is this a Breakdown / Tow request?
                </p>
                <p className="text-xs text-on-surface-variant font-medium">We can dispatch a technician to your spot in Bangalore.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={emergency} 
                  onChange={(e) => setEmergency(e.target.checked)} 
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-350 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-secondary"></div>
              </label>
            </div>

            {/* Inputs grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-primary mb-1">Your Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="E.g., Shridhar Dev"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-primary mb-1">Mobile Number (10 Digits) *</label>
                <input 
                  type="tel" 
                  required
                  pattern="[0-9]*"
                  maxLength={10}
                  placeholder="E.g., 9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-primary mb-1">Vehicle Model / Bike *</label>
                <input 
                  type="text" 
                  required
                  placeholder="E.g., TVS Ntorq 125, Apache RTR"
                  value={bikeModel}
                  onChange={(e) => setBikeModel(e.target.value)}
                  className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-primary mb-1">Select Service Type *</label>
                <select 
                  value={servicePackage}
                  onChange={(e) => setServicePackage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                >
                  {SERVICE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id} className="bg-surface text-primary">
                      {pkg.name} (Est: ₹{pkg.estimate})
                    </option>
                  ))}
                  <option value="custom" className="bg-surface text-primary">Regular Diagnostic / Custom Checkup</option>
                </select>
              </div>
            </div>

            {/* Date & Time Slot */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-primary mb-1 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-secondary" />
                  Preferred Date *
                </label>
                <input 
                  type="date" 
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-primary mb-1 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-secondary" />
                  Preferred Time Slot *
                </label>
                <select 
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
                >
                  <option value="09:30 AM" className="bg-surface text-primary">09:30 AM - Morning Slot</option>
                  <option value="11:30 AM" className="bg-surface text-primary">11:30 AM - Late Morning</option>
                  <option value="02:00 PM" className="bg-surface text-primary">02:00 PM - Afternoon</option>
                  <option value="04:00 PM" className="bg-surface text-primary">04:00 PM - Evening Slot</option>
                  <option value="06:00 PM" className="bg-surface text-primary">06:00 PM - Late Evening</option>
                </select>
              </div>
            </div>

            {/* Pickup/Spot Location */}
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs uppercase tracking-wider font-bold text-primary flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-secondary" />
                  Service Spot / Home Address
                </label>
                <button
                  type="button"
                  onClick={handleGetLocation}
                  disabled={gpsLoading}
                  className="text-xs text-secondary hover:text-primary transition-all font-bold flex items-center gap-1 cursor-pointer"
                >
                  {gpsLoading ? 'Locating..' : '🗺️ Auto-fill Current GPS'}
                </button>
              </div>
              <input 
                type="text" 
                placeholder="Required if you need breakdown assistance / home pickup."
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold"
              />
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block text-xs uppercase tracking-wider font-bold text-primary mb-1">Briefly Describe Bike Problem / Notes</label>
              <textarea 
                rows={3}
                placeholder="E.g., Brake noise, engine lag on acceleration, engine oil leaking slightly."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full px-4 py-2 bg-surface text-primary border border-outline rounded-sm focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary font-body-md text-label-bold resize-none"
              />
            </div>

            {/* Estimated Quote Sheet */}
            <div className="p-4 bg-surface rounded-sm border border-outline">
              <div className="flex justify-between items-center mb-1">
                <span className="font-label-bold text-label-bold text-primary">Base Service Cost:</span>
                <span className="font-headline-md text-headline-md text-secondary font-bold">₹{estimateCost}</span>
              </div>
              <p className="font-label-bold text-xs text-on-surface-variant flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-secondary rounded-full inline-block"></span>
                Part replacements or taxes will be quoted on-spot after diagnostics.
              </p>
            </div>

            {/* Submit book Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-secondary text-black py-4 rounded-sm font-headline-md text-headline-md font-bold hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer uppercase tracking-widest font-bold"
              >
                {loading ? 'PROCESSING YOUR BOOKING...' : emergency ? '🚨 REQUEST EMERGENCY BREAKDOWN DISPATCH' : 'CONFIRM SERVICE BOOKING'}
              </button>
            </div>
          </form>
        ) : (
          /* Success Screen */
          <div className="p-8 text-center flex flex-col items-center gap-6 text-primary bg-surface-container">
            <div className="w-16 h-16 bg-secondary/20 text-secondary rounded-full flex items-center justify-center animate-bounce">
              <CheckCircle className="w-10 h-10 text-secondary" />
            </div>

            <div className="space-y-4">
              <h4 className="font-headline-lg text-headline-lg text-primary font-bold">Booking Confirmed!</h4>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                Your service has been registered with AK Automobiles. Our head mechanic will call you within 15 minutes to confirm assignment.
              </p>
            </div>

            {/* Reference Table */}
            <div className="w-full bg-surface border border-outline p-5 rounded-sm max-w-sm">
              <div className="flex justify-between items-center py-2 border-b border-outline/30 text-[13px] font-semibold">
                <span className="text-on-surface-variant">Reference Ref:</span>
                <span className="text-secondary font-bold font-mono text-base">{bookingRef}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-outline/30 text-[13px] font-semibold">
                <span className="text-on-surface-variant">Vehicle:</span>
                <span className="text-primary font-bold">{bikeModel}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-outline/30 text-[13px] font-semibold">
                <span className="text-on-surface-variant">Date &amp; Slot:</span>
                <span className="text-primary font-bold">{date} @ {timeSlot}</span>
              </div>
              <div className="flex justify-between items-center py-2 text-[13px] font-semibold">
                <span className="text-on-surface-variant">Estimated Min Cost:</span>
                <span className="text-secondary font-bold">₹{estimateCost}</span>
              </div>
            </div>

            <div className="w-full flex gap-3">
              <a 
                href={getWhatsAppURL(bookingRef)}
                target="_blank"
                rel="noreferrer"
                className="flex-1 bg-green-600 text-white py-3 rounded-sm font-label-bold text-label-bold text-center block font-bold cursor-pointer hover:bg-green-700 transition"
              >
                💬 Send WhatsApp Message
              </a>
              <button
                onClick={() => {
                  setSuccess(false);
                  onClose();
                }}
                className="flex-1 bg-secondary text-black py-3 rounded-sm font-label-bold text-label-bold font-bold uppercase cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
