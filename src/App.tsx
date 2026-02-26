/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LogoIntro from './components/LogoIntro';
import Dashboard from './components/Dashboard';
import { 
  Stethoscope, 
  User, 
  ChevronLeft, 
  ShieldCheck, 
  CheckCircle2, 
  Hospital, 
  MapPin, 
  Phone, 
  IdCard, 
  GraduationCap, 
  Briefcase,
  Lock,
  ArrowRight,
  Droplets,
  Calendar,
  Eye
} from 'lucide-react';

// Types
type Role = 'doctor' | 'patient' | 'admin' | 'guest' | null;
type View = 'landing' | 'selection' | 'auth-options' | 'login' | 'otp' | 'create-profile' | 'success' | 'dashboard';

interface FormData {
  fullName: string;
  phone: string;
  aadhaar?: string;
  qualification?: string;
  specialization?: string;
  address: string;
  hospitalName?: string;
  hospitalAddress?: string;
  ownsHospital?: boolean;
  age?: string;
  bloodGroup?: string;
  termsAccepted: boolean;
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [role, setRole] = useState<Role>(null);
  const [view, setView] = useState<View>('landing');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    address: '',
    termsAccepted: false,
    ownsHospital: false,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
      setView('landing');
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  // Reset state when going back to role selection
  const resetApp = () => {
    setRole(null);
    setView('selection');
    setPhoneNumber('');
    setOtp(['', '', '', '', '', '']);
  };

  const handleBack = () => {
    if (view === 'auth-options') setView('selection');
    else if (view === 'login') setView('auth-options');
    else if (view === 'otp') setView('login');
    else if (view === 'create-profile') setView('auth-options');
  };

  const handleRoleSelect = (selectedRole: Role) => {
    setRole(selectedRole);
    if (selectedRole === 'admin' || selectedRole === 'guest') {
      setView('dashboard');
    } else {
      setView('auth-options');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    
    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const renderHeader = () => (
    <div className="flex flex-col items-center pt-12 pb-8">
      <div className="w-16 h-16 bg-teal-accent rounded-2xl flex items-center justify-center mb-4 apple-shadow">
        <Stethoscope className="text-white w-10 h-10" />
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-navy-primary">CuraFind</h1>
      <p className="text-slate-500 text-sm mt-1">Premium Healthcare Network</p>
    </div>
  );

  const renderSecureBadge = () => (
    <div className="flex items-center justify-center gap-1.5 mt-6 py-2 px-4 bg-slate-50 rounded-full w-fit mx-auto border border-slate-100">
      <ShieldCheck className="w-4 h-4 text-teal-accent" />
      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Secure & Encrypted</span>
    </div>
  );

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            key="intro"
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
          >
            <LogoIntro />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 max-w-md mx-auto overflow-hidden">
        <AnimatePresence mode="wait">
          {/* LANDING SCREEN */}
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center text-center space-y-12"
            >
              <div className="space-y-6">
                <motion.h1 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className="text-4xl md:text-5xl font-bold tracking-tight text-navy-primary leading-[1.1]"
                >
                  Find the Right<br />
                  Hospital, <span className="text-blue-500">Instantly</span><br />
                  With CuraFind
                </motion.h1>
                
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-slate-400 text-base md:text-lg max-w-[280px] mx-auto leading-relaxed"
                >
                  Smart hospital recommendations based on location, specialty, ratings and real-time availability. Your health, our priority.
                </motion.p>
              </div>

              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setView('selection')}
                className="group relative w-full max-w-[240px] py-4 px-8 bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white rounded-[20px] font-bold text-lg apple-shadow flex items-center justify-center gap-3 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 opacity-0 group-active:opacity-100 transition-opacity blur-xl" />
                <Stethoscope className="w-6 h-6" />
                <span>Continue</span>
              </motion.button>
            </motion.div>
          )}

          {/* ROLE SELECTION SCREEN */}
        {view === 'selection' && (
          <motion.div 
            key="selection"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full space-y-8"
          >
            <button 
              onClick={() => setView('landing')}
              className="flex items-center text-slate-500 hover:text-teal-accent transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            {renderHeader()}
            
            <div className="space-y-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRoleSelect('doctor')}
                className="w-full apple-card p-6 flex items-center gap-6 text-left group"
              >
                <div className="w-14 h-14 bg-teal-soft rounded-xl flex items-center justify-center group-hover:bg-teal-accent transition-colors">
                  <Stethoscope className="text-teal-accent w-7 h-7 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-primary">Doctor</h3>
                  <p className="text-slate-500 text-sm">Join our medical professional network</p>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRoleSelect('patient')}
                className="w-full apple-card p-6 flex items-center gap-6 text-left group"
              >
                <div className="w-14 h-14 bg-teal-soft rounded-xl flex items-center justify-center group-hover:bg-teal-accent transition-colors">
                  <User className="text-teal-accent w-7 h-7 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-primary">Patient</h3>
                  <p className="text-slate-500 text-sm">Access personalized healthcare services</p>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRoleSelect('admin')}
                className="w-full apple-card p-6 flex items-center gap-6 text-left group"
              >
                <div className="w-14 h-14 bg-teal-soft rounded-xl flex items-center justify-center group-hover:bg-teal-accent transition-colors">
                  <ShieldCheck className="text-teal-accent w-7 h-7 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-navy-primary">Administrator</h3>
                  <p className="text-slate-500 text-sm">Manage hospital network and system data</p>
                </div>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleRoleSelect('guest')}
                className="w-full apple-card p-6 flex flex-col gap-4 text-left group"
              >
                <div className="flex items-center gap-6">
                  <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center group-hover:bg-teal-accent transition-colors">
                    <Eye className="text-slate-400 w-7 h-7 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-navy-primary">Guest Access</h3>
                    <p className="text-slate-500 text-sm">Browse hospitals, view ratings, and check facilities without an account.</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Limited features available</span>
                  <div className="px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 group-hover:border-teal-accent group-hover:text-teal-accent transition-colors">
                    Continue as Guest
                  </div>
                </div>
              </motion.button>
            </div>
            
            <p className="text-center text-slate-400 text-sm pt-4">
              Select your role to continue
            </p>
          </motion.div>
        )}

        {/* AUTH OPTIONS SCREEN */}
        {view === 'auth-options' && (
          <motion.div 
            key="auth-options"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full space-y-8"
          >
            <button onClick={handleBack} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-navy-primary">Welcome, {role === 'doctor' ? 'Doctor' : 'Patient'}</h2>
              <p className="text-slate-500">Please choose an option to continue</p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={() => setView('login')}
                className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow flex items-center justify-between group"
              >
                Login
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button 
                onClick={() => setView('create-profile')}
                className="w-full py-4 px-6 bg-white border border-slate-200 text-slate-900 rounded-2xl font-semibold flex items-center justify-between group"
              >
                {role === 'doctor' ? 'Create New Profile' : 'Create Profile'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}

        {/* LOGIN SCREEN */}
        {view === 'login' && (
          <motion.div 
            key="login"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full space-y-8"
          >
            <button onClick={handleBack} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">{role === 'doctor' ? 'Doctor Login' : 'Patient Login'}</h2>
              <p className="text-slate-500">Enter your phone number to receive an OTP</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input 
                    type="tel" 
                    placeholder="+91 00000 00000"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 font-medium"
                  />
                </div>
              </div>

              <button 
                onClick={() => setView('otp')}
                disabled={!phoneNumber}
                className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Login Securely
              </button>
              
              <div className="text-center">
                <p className="text-xs text-slate-400">Your data is encrypted and securely stored.</p>
                {renderSecureBadge()}
              </div>
            </div>
          </motion.div>
        )}

        {/* OTP SCREEN */}
        {view === 'otp' && (
          <motion.div 
            key="otp"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full space-y-8"
          >
            <button onClick={handleBack} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Verify OTP</h2>
              <p className="text-slate-500">Sent to {phoneNumber}</p>
            </div>

            <div className="space-y-8">
              <div className="flex justify-between gap-2">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-12 h-14 text-center text-xl font-bold bg-slate-50 border border-slate-200 rounded-xl focus:border-teal-accent focus:ring-2 focus:ring-teal-accent/20 outline-none"
                  />
                ))}
              </div>

              <button 
                onClick={() => setView('success')}
                className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow"
              >
                Verify & Continue
              </button>
              
              <div className="text-center">
                <button className="text-sm font-semibold text-teal-accent">Resend OTP in 00:45</button>
              </div>
            </div>
          </motion.div>
        )}

        {/* CREATE PROFILE SCREEN */}
        {view === 'create-profile' && (
          <motion.div 
            key="create-profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full space-y-6 max-h-[85vh] overflow-y-auto pr-2 custom-scrollbar"
          >
            <button onClick={handleBack} className="flex items-center text-slate-500 hover:text-teal-accent transition-colors">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </button>

            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Create Profile</h2>
              <p className="text-slate-500">Join the CuraFind network</p>
            </div>

            <div className="space-y-6">
              {/* Basic Info Section */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Basic Information</h3>
                
                <div className="space-y-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Full Name"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input 
                      type="tel" 
                      placeholder="Phone Number"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                    />
                  </div>

                  {role === 'doctor' && (
                    <>
                      <div className="relative">
                        <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                          type="text" 
                          placeholder="Aadhaar Number"
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                        />
                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-teal-accent uppercase">Verified</span>
                      </div>

                      <div className="relative">
                        <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                          type="text" 
                          placeholder="Qualification (e.g. MBBS, MD)"
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                        />
                      </div>

                      <div className="relative">
                        <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                          type="text" 
                          placeholder="Specialization / Skills"
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                        />
                      </div>
                    </>
                  )}

                  {role === 'patient' && (
                    <>
                      <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                          type="number" 
                          placeholder="Age"
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                        />
                      </div>
                      <div className="relative">
                        <Droplets className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <select className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm appearance-none text-slate-500">
                          <option value="">Select Blood Group</option>
                          <option value="A+">A+</option>
                          <option value="A-">A-</option>
                          <option value="B+">B+</option>
                          <option value="B-">B-</option>
                          <option value="O+">O+</option>
                          <option value="O-">O-</option>
                          <option value="AB+">AB+</option>
                          <option value="AB-">AB-</option>
                        </select>
                      </div>
                    </>
                  )}

                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                    <textarea 
                      placeholder="Address"
                      rows={2}
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Hospital Section for Doctors */}
              {role === 'doctor' && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hospital Information</h3>
                  
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-200">
                    <span className="text-sm font-medium text-slate-700">Do you own a hospital?</span>
                    <button 
                      onClick={() => setFormData({...formData, ownsHospital: !formData.ownsHospital})}
                      className={`w-12 h-6 rounded-full transition-colors relative ${formData.ownsHospital ? 'bg-teal-accent' : 'bg-slate-300'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.ownsHospital ? 'left-7' : 'left-1'}`} />
                    </button>
                  </div>

                  {formData.ownsHospital && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="space-y-4"
                    >
                      <div className="relative">
                        <Hospital className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input 
                          type="text" 
                          placeholder="Hospital Name"
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                        />
                      </div>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                        <textarea 
                          placeholder="Hospital Address"
                          rows={2}
                          className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm"
                        />
                      </div>
                    </motion.div>
                  )}
                </div>
              )}

              {/* Terms Section */}
              <div className="space-y-4">
                <div className="flex gap-3 p-4 bg-teal-soft rounded-2xl border border-teal-100">
                  <input 
                    type="checkbox" 
                    id="terms"
                    className="mt-1 w-5 h-5 rounded border-slate-300 text-teal-accent focus:ring-teal-accent"
                    checked={formData.termsAccepted}
                    onChange={(e) => setFormData({...formData, termsAccepted: e.target.checked})}
                  />
                  <label htmlFor="terms" className="text-xs text-slate-600 leading-relaxed">
                    I accept the <span className="text-teal-accent font-bold">Terms & Conditions</span>. 
                    {role === 'doctor' && " I agree to regularly update bed availability, active patients, and facility data. I understand that data accuracy is mandatory."}
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={handleBack}
                  className="flex-1 py-4 px-6 bg-white border border-slate-200 text-slate-900 rounded-2xl font-semibold"
                >
                  Back
                </button>
                <button 
                  onClick={() => setView('success')}
                  disabled={!formData.termsAccepted}
                  className="flex-[2] py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow disabled:opacity-50"
                >
                  Save Profile
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* SUCCESS SCREEN */}
        {view === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full text-center space-y-8"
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
              
              {/* Decorative circles */}
              <motion.div 
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-teal-accent rounded-full -z-10"
              />
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-bold text-slate-900">
                {role === 'doctor' ? 'Profile Created Successfully' : 'Congratulations 🎉'}
              </h2>
              <p className="text-slate-500 max-w-[280px] mx-auto">
                {role === 'doctor' 
                  ? 'Welcome to CuraFind Doctor Network. Your professional profile is now active.' 
                  : 'You have successfully created a profile on CuraFind. Your health journey starts here.'}
              </p>
            </div>

            <button 
              onClick={() => setView('dashboard')}
              className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow"
            >
              Go to Dashboard
            </button>
            
            {renderSecureBadge()}
          </motion.div>
        )}

        {/* DASHBOARD VIEW */}
        {view === 'dashboard' && role && (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-white"
          >
            <Dashboard role={role} onLogout={resetApp} />
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #E2E8F0;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #CBD5E1;
        }
      `}</style>
    </div>
    </>
  );
}
