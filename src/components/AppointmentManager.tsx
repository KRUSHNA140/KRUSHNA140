import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  Clock, 
  User, 
  Calendar, 
  Phone, 
  Tag, 
  Activity,
  FileText,
  Plus,
  Send,
  Save,
  ChevronRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';
import { Appointment, Bill } from '../types';
import { MOCK_APPOINTMENTS, MOCK_BILLS } from '../mockData';

interface AppointmentManagerProps {
  doctorName: string;
}

const AppointmentManager: React.FC<AppointmentManagerProps> = ({ doctorName }) => {
  const [appointments, setAppointments] = useState<Appointment[]>(
    MOCK_APPOINTMENTS.filter(a => a.doctorName === doctorName)
  );
  const [bills, setBills] = useState<Bill[]>(MOCK_BILLS);
  const [isBillingModalOpen, setIsBillingModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  
  const [billingForm, setBillingForm] = useState({
    consultationFee: 0,
    medicineCharges: 0,
    testCharges: 0,
    additionalCharges: 0
  });

  const stats = {
    total: appointments.length,
    pending: appointments.filter(a => a.status === 'pending').length,
    approved: appointments.filter(a => a.status === 'approved').length,
    rejected: appointments.filter(a => a.status === 'rejected').length,
  };

  const handleStatusChange = (id: string, newStatus: 'approved' | 'rejected') => {
    setAppointments(prev => prev.map(a => 
      a.id === id ? { ...a, status: newStatus } : a
    ));
  };

  const openBillingModal = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setBillingForm({
      consultationFee: appointment.fee,
      medicineCharges: 0,
      testCharges: 0,
      additionalCharges: 0
    });
    setIsBillingModalOpen(true);
  };

  const calculateTotal = () => {
    return billingForm.consultationFee + 
           billingForm.medicineCharges + 
           billingForm.testCharges + 
           billingForm.additionalCharges;
  };

  const handleSaveBill = () => {
    if (!selectedAppointment) return;

    const newBill: Bill = {
      id: `b${Date.now()}`,
      appointmentId: selectedAppointment.id,
      consultationFee: billingForm.consultationFee,
      medicineCharges: billingForm.medicineCharges,
      testCharges: billingForm.testCharges,
      additionalCharges: billingForm.additionalCharges,
      totalAmount: calculateTotal(),
      date: new Date().toISOString().split('T')[0],
      status: 'unpaid'
    };

    setBills(prev => [...prev, newBill]);
    setAppointments(prev => prev.map(a => 
      a.id === selectedAppointment.id ? { ...a, status: 'completed', billId: newBill.id } : a
    ));
    setIsBillingModalOpen(false);
    setSelectedAppointment(null);
    
    // In a real app, we would notify the patient here
    alert("Bill generated and sent to patient dashboard!");
  };

  const renderAppointmentCard = (apt: Appointment) => (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      key={apt.id}
      className="apple-card p-6 space-y-4 bg-white border border-slate-100"
    >
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
            <User className="text-slate-400 w-6 h-6" />
          </div>
          <div>
            <h4 className="font-bold text-navy-primary">{apt.patientName}</h4>
            <p className="text-xs text-slate-500">Age: {apt.patientAge} • ID: {apt.id}</p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
          apt.status === 'approved' ? 'bg-emerald-50 text-emerald-600' : 
          apt.status === 'pending' ? 'bg-amber-50 text-amber-600' : 
          apt.status === 'rejected' ? 'bg-rose-50 text-rose-600' : 'bg-blue-50 text-blue-600'
        }`}>
          {apt.status}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Condition</p>
          <p className="text-sm font-medium text-slate-700">{apt.condition}</p>
        </div>
        <div className="space-y-1 text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Contact</p>
          <p className="text-sm font-medium text-slate-700">{apt.contactNumber}</p>
        </div>
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Date</p>
          <p className="text-sm font-medium text-slate-700">{apt.date}</p>
        </div>
        <div className="space-y-1 text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase">Time Slot</p>
          <p className="text-sm font-medium text-slate-700">{apt.time}</p>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        {apt.status === 'pending' && (
          <>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleStatusChange(apt.id, 'approved')}
              className="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-xs font-bold apple-shadow flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" /> Accept
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleStatusChange(apt.id, 'rejected')}
              className="flex-1 py-2.5 bg-rose-500 text-white rounded-xl text-xs font-bold apple-shadow flex items-center justify-center gap-2"
            >
              <XCircle className="w-4 h-4" /> Reject
            </motion.button>
          </>
        )}
        {apt.status === 'approved' && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openBillingModal(apt)}
            className="w-full py-2.5 bg-teal-accent text-white rounded-xl text-xs font-bold apple-shadow flex items-center justify-center gap-2"
          >
            <FileText className="w-4 h-4" /> Generate Bill
          </motion.button>
        )}
        {apt.status === 'completed' && (
          <div className="w-full py-2.5 bg-slate-50 text-slate-400 rounded-xl text-xs font-bold border border-slate-100 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Bill Generated
          </div>
        )}
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-10">
      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', val: stats.total, icon: Activity, color: 'navy-primary' },
          { label: 'Pending', val: stats.pending, icon: Clock, color: 'amber-500' },
          { label: 'Approved', val: stats.approved, icon: CheckCircle2, color: 'emerald-500' },
          { label: 'Rejected', val: stats.rejected, icon: XCircle, color: 'rose-500' },
        ].map((stat, i) => (
          <div key={i} className="apple-card p-5 space-y-2 bg-white">
            <div className="flex items-center justify-between">
              <stat.icon className={`w-5 h-5`} style={{ color: stat.color === 'navy-primary' ? '#0B132B' : stat.color }} />
              <TrendingUp className="w-3 h-3 text-slate-300" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <h3 className="text-xl font-bold text-navy-primary">{stat.val}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Pending Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center">
            <Clock className="text-amber-500 w-4 h-4" />
          </div>
          <h3 className="text-xl font-bold text-navy-primary">Pending Requests</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {appointments.filter(a => a.status === 'pending').map(renderAppointmentCard)}
            {stats.pending === 0 && (
              <div className="col-span-full py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 text-sm">No pending appointment requests</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Approved Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center">
            <CheckCircle2 className="text-emerald-500 w-4 h-4" />
          </div>
          <h3 className="text-xl font-bold text-navy-primary">Approved Appointments</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {appointments.filter(a => a.status === 'approved' || a.status === 'completed').map(renderAppointmentCard)}
            {appointments.filter(a => a.status === 'approved' || a.status === 'completed').length === 0 && (
              <div className="col-span-full py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 text-sm">No approved appointments yet</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Rejected Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-rose-50 rounded-lg flex items-center justify-center">
            <XCircle className="text-rose-500 w-4 h-4" />
          </div>
          <h3 className="text-xl font-bold text-navy-primary">Rejected Appointments</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {appointments.filter(a => a.status === 'rejected').map(renderAppointmentCard)}
            {stats.rejected === 0 && (
              <div className="col-span-full py-12 text-center bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 text-sm">No rejected appointments</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Billing Modal */}
      <AnimatePresence>
        {isBillingModalOpen && selectedAppointment && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBillingModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-3xl apple-shadow-lg overflow-hidden"
            >
              <div className="p-8 space-y-8">
                <div className="text-center space-y-2">
                  <div className="w-16 h-16 bg-teal-soft rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FileText className="text-teal-accent w-8 h-8" />
                  </div>
                  <h2 className="text-2xl font-bold text-navy-primary">Generate Bill</h2>
                  <p className="text-slate-500">For {selectedAppointment.patientName}</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Consultation Fee</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                      <input 
                        type="number" 
                        value={billingForm.consultationFee}
                        onChange={(e) => setBillingForm({...billingForm, consultationFee: Number(e.target.value)})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Medicine Charges</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                      <input 
                        type="number" 
                        value={billingForm.medicineCharges}
                        onChange={(e) => setBillingForm({...billingForm, medicineCharges: Number(e.target.value)})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Test Charges</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                      <input 
                        type="number" 
                        value={billingForm.testCharges}
                        onChange={(e) => setBillingForm({...billingForm, testCharges: Number(e.target.value)})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase">Additional Charges</label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                      <input 
                        type="number" 
                        value={billingForm.additionalCharges}
                        onChange={(e) => setBillingForm({...billingForm, additionalCharges: Number(e.target.value)})}
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold"
                      />
                    </div>
                  </div>
                </div>

                <div className="p-6 bg-navy-primary rounded-2xl flex items-center justify-between text-white">
                  <div>
                    <p className="text-[10px] font-bold uppercase opacity-60">Total Amount</p>
                    <p className="text-2xl font-bold">₹{calculateTotal()}</p>
                  </div>
                  <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setIsBillingModalOpen(false)}
                    className="flex-1 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold text-sm"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handleSaveBill}
                    className="flex-1 py-4 bg-teal-accent text-white rounded-2xl font-bold text-sm apple-shadow flex items-center justify-center gap-2"
                  >
                    <Save className="w-4 h-4" /> Save & Send
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AppointmentManager;
