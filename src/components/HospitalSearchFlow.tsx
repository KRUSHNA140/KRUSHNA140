import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  MapPin, 
  Hospital as HospitalIcon, 
  Star, 
  Bed, 
  Activity, 
  ChevronRight, 
  ChevronLeft, 
  Calendar, 
  Clock, 
  CreditCard, 
  CheckCircle2, 
  ShieldCheck,
  AlertCircle,
  Bell,
  X,
  Info,
  ThumbsUp,
  MessageSquare,
  Navigation,
  Stethoscope,
  Users
} from 'lucide-react';
import { MOCK_HOSPITALS, STATES, DISTRICTS, CITIES } from '../mockData';
import { Hospital, Doctor } from '../types';

import HospitalDetailsView from './HospitalDetailsView';

type Step = 'location-choice' | 'manual-selection' | 'results' | 'details' | 'reviews' | 'booking' | 'payment' | 'success';

interface HospitalSearchFlowProps {
  isGuest?: boolean;
}

const HospitalSearchFlow: React.FC<HospitalSearchFlowProps> = ({ isGuest = false }) => {
  const [step, setStep] = useState<Step>('location-choice');
  const [condition, setCondition] = useState('');
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
  const [bookingDetails, setBookingDetails] = useState({ date: '', time: '', type: 'General' });
  const [isSearching, setIsSearching] = useState(false);

  const handleGPSLocation = () => {
    setIsSearching(true);
    // Simulate GPS fetch
    setTimeout(() => {
      setIsSearching(false);
      setStep('results');
    }, 2000);
  };

  const handleManualSearch = () => {
    setStep('results');
  };

  const handleViewDetails = (hosp: Hospital) => {
    setSelectedHospital(hosp);
    setStep('details');
  };

  const handleBookNow = (hosp: Hospital) => {
    setSelectedHospital(hosp);
    setStep('booking');
  };

  const renderLocationChoice = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold text-navy-primary">Find Nearby Hospitals</h2>
        <p className="text-slate-500">Choose how you want to find care</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleGPSLocation}
          className="apple-card p-8 flex flex-col items-center text-center space-y-4 group"
        >
          <div className="w-16 h-16 bg-teal-soft rounded-2xl flex items-center justify-center group-hover:bg-teal-accent transition-colors">
            <Navigation className="text-teal-accent w-8 h-8 group-hover:text-white transition-colors" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-primary">Enable Location</h3>
            <p className="text-sm text-slate-500">Get user GPS location and show nearest hospitals on map</p>
          </div>
          {isSearching && (
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
              <Activity className="w-5 h-5 text-teal-accent" />
            </motion.div>
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setStep('manual-selection')}
          className="apple-card p-8 flex flex-col items-center text-center space-y-4 group"
        >
          <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
            <MapPin className="text-blue-500 w-8 h-8 group-hover:text-white transition-colors" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy-primary">Manual Selection</h3>
            <p className="text-sm text-slate-500">Select State, District, and City manually to find hospitals</p>
          </div>
        </motion.button>
      </div>
    </motion.div>
  );

  const renderManualSelection = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <button onClick={() => setStep('location-choice')} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back</span>
      </button>

      <div className="apple-card p-8 space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select State</label>
            <select 
              value={selectedState}
              onChange={(e) => { setSelectedState(e.target.value); setSelectedDistrict(''); setSelectedCity(''); }}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium outline-none focus:ring-2 focus:ring-teal-accent/20"
            >
              <option value="">Select State...</option>
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select District</label>
            <select 
              value={selectedDistrict}
              disabled={!selectedState}
              onChange={(e) => { setSelectedDistrict(e.target.value); setSelectedCity(''); }}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium outline-none focus:ring-2 focus:ring-teal-accent/20 disabled:opacity-50"
            >
              <option value="">Select District...</option>
              {selectedState && DISTRICTS[selectedState]?.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select City</label>
            <select 
              value={selectedCity}
              disabled={!selectedDistrict}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium outline-none focus:ring-2 focus:ring-teal-accent/20 disabled:opacity-50"
            >
              <option value="">Select City...</option>
              {selectedDistrict && CITIES[selectedDistrict]?.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>

        <button 
          onClick={handleManualSearch}
          disabled={!selectedCity}
          className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow disabled:opacity-50"
        >
          Show Hospitals
        </button>
      </div>
    </motion.div>
  );

  const renderResults = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <button onClick={() => setStep('location-choice')} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to Search</span>
        </button>
        <div className="flex items-center gap-2 bg-teal-soft px-3 py-1 rounded-full border border-teal-100">
          <Activity className="w-4 h-4 text-teal-accent" />
          <span className="text-[10px] font-bold text-teal-accent uppercase tracking-wider">AI Recommended</span>
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_HOSPITALS.filter(h => h.status === 'approved').map((hosp) => (
          <motion.div 
            key={hosp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="apple-card overflow-hidden group"
          >
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                <img src={hosp.image} alt={hosp.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 flex-1 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-navy-primary">{hosp.name}</h3>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <MapPin className="w-3 h-3" /> {hosp.location} • {hosp.distance} away
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-bold text-amber-700">{hosp.rating}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${hosp.availableBeds > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                    <Bed className="w-3 h-3" /> {hosp.availableBeds} Beds Available
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-50 text-blue-600">
                    <Users className="w-3 h-3" /> {hosp.doctorsCount} Doctors
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Facilities & Treatments</p>
                  <div className="flex flex-wrap gap-1.5">
                    {hosp.facilities.slice(0, 3).map(f => (
                      <span key={f} className="text-[9px] text-slate-500 bg-slate-50 px-2 py-0.5 rounded border border-slate-100">{f}</span>
                    ))}
                    {hosp.treatments.slice(0, 2).map(t => (
                      <span key={t} className="text-[9px] text-teal-600 bg-teal-soft px-2 py-0.5 rounded border border-teal-100">{t}</span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button 
                    onClick={() => handleViewDetails(hosp)}
                    className="flex-1 py-2.5 px-4 bg-white border border-slate-200 text-slate-900 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => { setSelectedHospital(hosp); setStep('reviews'); }}
                    className="flex-1 py-2.5 px-4 bg-blue-50 border border-blue-100 text-blue-600 rounded-xl text-sm font-semibold hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" /> Reviews
                  </button>
                  <button 
                    onClick={() => handleBookNow(hosp)}
                    disabled={isGuest}
                    className="w-full md:w-auto flex-1 py-2.5 px-4 bg-teal-accent text-white rounded-xl text-sm font-semibold apple-shadow hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGuest ? 'Login to Book' : 'Book Appointment'}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );

  const renderDetails = () => {
    if (!selectedHospital) return null;
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <button onClick={() => setStep('results')} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-medium">Back to Results</span>
        </button>

        <div className="apple-card overflow-hidden">
          <img src={selectedHospital.image} alt={selectedHospital.name} className="w-full h-64 object-cover" />
          <div className="p-8 space-y-8">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold text-navy-primary">{selectedHospital.name}</h2>
                <p className="text-slate-500 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-teal-accent" /> {selectedHospital.address}
                </p>
                <p className="text-slate-500 flex items-center gap-2">
                  <Info className="w-5 h-5 text-teal-accent" /> Contact: {selectedHospital.contact}
                </p>
              </div>
              <div className="text-right space-y-2">
                <div className="flex items-center justify-end gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-5 h-5 ${i < Math.floor(selectedHospital.rating) ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} />
                  ))}
                </div>
                <p className="text-sm font-bold text-navy-primary">{selectedHospital.rating} / 5.0</p>
                <p className="text-xs text-slate-400">{selectedHospital.reviewsCount} Patient Reviews</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Total Beds</p>
                <p className="text-lg font-bold text-navy-primary">{selectedHospital.totalBeds}</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 text-center">
                <p className="text-[10px] font-bold text-emerald-600 uppercase mb-1">Available</p>
                <p className="text-lg font-bold text-emerald-600">{selectedHospital.availableBeds}</p>
              </div>
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100 text-center">
                <p className="text-[10px] font-bold text-rose-600 uppercase mb-1">Occupied</p>
                <p className="text-lg font-bold text-rose-600">{selectedHospital.occupiedBeds}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-navy-primary">Facilities</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedHospital.facilities.map(f => (
                    <span key={f} className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-xl text-xs font-medium border border-slate-200">{f}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-navy-primary">Treatments</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedHospital.treatments.map(t => (
                    <span key={t} className="px-3 py-1.5 bg-teal-soft text-teal-accent rounded-xl text-xs font-medium border border-teal-100">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-navy-primary">Doctors List</h3>
              <div className="space-y-3">
                {selectedHospital.doctors.map(doc => (
                  <div key={doc.id} className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center justify-between apple-shadow">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Stethoscope className="text-slate-400 w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-navy-primary">{doc.name}</p>
                        <p className="text-xs text-slate-500">{doc.qualification} • {doc.experience}</p>
                      </div>
                    </div>
                    {doc.verified && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500 uppercase">
                        <CheckCircle2 className="w-3 h-3" /> Verified
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={() => handleBookNow(selectedHospital)}
              disabled={isGuest}
              className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGuest ? 'Login to Book Appointment' : 'Book Appointment Now'}
              {!isGuest && <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  const renderBooking = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <button onClick={() => setStep('details')} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back to Details</span>
      </button>

      <div className="apple-card p-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-navy-primary">Book Appointment</h2>
          <p className="text-slate-500">at {selectedHospital?.name}</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Date</label>
            <div className="relative">
              <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input 
                type="date" 
                className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium outline-none"
                onChange={(e) => setBookingDetails({...bookingDetails, date: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Time Slot</label>
            <div className="grid grid-cols-3 gap-3">
              {['09:00 AM', '10:30 AM', '01:00 PM', '03:30 PM', '05:00 PM', '07:30 PM'].map(t => (
                <button 
                  key={t}
                  onClick={() => setBookingDetails({...bookingDetails, time: t})}
                  className={`py-3 rounded-xl text-sm font-bold border transition-all ${bookingDetails.time === t ? 'bg-teal-accent text-white border-teal-accent' : 'bg-white border-slate-100 text-slate-600 hover:border-teal-accent'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Consultation Type</label>
            <div className="flex gap-3">
              {['General', 'Emergency', 'Specialist'].map(type => (
                <button 
                  key={type}
                  onClick={() => setBookingDetails({...bookingDetails, type})}
                  className={`flex-1 py-3 rounded-xl text-sm font-bold border transition-all ${bookingDetails.type === type ? 'bg-teal-accent text-white border-teal-accent' : 'bg-white border-slate-100 text-slate-600 hover:border-teal-accent'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={() => setStep('payment')}
            disabled={!bookingDetails.date || !bookingDetails.time}
            className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow disabled:opacity-50"
          >
            Proceed to Payment
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderPayment = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <button onClick={() => setStep('booking')} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back to Booking</span>
      </button>

      <div className="apple-card p-8 space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-navy-primary">Secure Payment</h2>
          <p className="text-slate-500">Complete your booking securely</p>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Consultation Fee</span>
              <span className="font-bold text-slate-900">₹800.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Service Charge</span>
              <span className="font-bold text-slate-900">₹50.00</span>
            </div>
            <div className="pt-4 border-t border-slate-200 flex justify-between">
              <span className="font-bold text-slate-900">Total Amount</span>
              <span className="text-xl font-bold text-teal-accent">₹850.00</span>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Payment Method</label>
            <div className="space-y-3">
              <button className="w-full p-4 flex items-center justify-between bg-white border border-slate-100 rounded-2xl hover:border-teal-accent transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-soft rounded-xl flex items-center justify-center">
                    <Activity className="text-teal-accent w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-700">UPI (GPay, PhonePe)</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-teal-accent" />
              </button>
              <button className="w-full p-4 flex items-center justify-between bg-white border border-slate-100 rounded-2xl hover:border-teal-accent transition-all group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <CreditCard className="text-blue-500 w-5 h-5" />
                  </div>
                  <span className="font-bold text-slate-700">Credit / Debit Card</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-teal-accent" />
              </button>
            </div>
          </div>

          <button 
            onClick={() => setStep('success')}
            className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-5 h-5" />
            Pay ₹850.00 Securely
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderSuccess = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center space-y-8"
    >
      <div className="relative flex justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 bg-teal-accent rounded-full flex items-center justify-center apple-shadow"
        >
          <CheckCircle2 className="text-white w-14 h-14" />
        </motion.div>
      </div>

      <div className="space-y-3">
        <h2 className="text-3xl font-bold text-navy-primary">Your appointment is booked! 🎉</h2>
        <p className="text-slate-500 max-w-[320px] mx-auto">
          Successfully confirmed at <span className="font-bold text-navy-primary">{selectedHospital?.name}</span> for <span className="font-bold text-navy-primary">{bookingDetails.date}</span>.
        </p>
      </div>

      <button 
        onClick={() => setStep('location-choice')}
        className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow"
      >
        Back to Dashboard
      </button>
    </motion.div>
  );

  return (
    <div className="w-full max-w-3xl mx-auto">
      <AnimatePresence mode="wait">
        {step === 'location-choice' && renderLocationChoice()}
        {step === 'manual-selection' && renderManualSelection()}
        {step === 'results' && renderResults()}
        {step === 'details' && renderDetails()}
        {step === 'reviews' && selectedHospital && (
          <HospitalDetailsView 
            hospital={selectedHospital} 
            isGuest={isGuest} 
            onBack={() => setStep('results')} 
            onBook={() => setStep('booking')} 
          />
        )}
        {step === 'booking' && renderBooking()}
        {step === 'payment' && renderPayment()}
        {step === 'success' && renderSuccess()}
      </AnimatePresence>
    </div>
  );
};

export default HospitalSearchFlow;
