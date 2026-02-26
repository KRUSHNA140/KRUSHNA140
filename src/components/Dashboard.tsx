import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  FileText, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Plus,
  TrendingUp,
  Activity,
  Bed,
  MapPin,
  Hospital,
  AlertCircle,
  ShieldCheck,
  Brain,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  History,
  ClipboardList,
  CheckCircle2,
  Database,
  Download,
  Eye
} from 'lucide-react';
import HealthQuiz from './HealthQuiz';
import HospitalSearchFlow from './HospitalSearchFlow';
import HospitalDetailsView from './HospitalDetailsView';
import AppointmentManager from './AppointmentManager';
import { MOCK_APPOINTMENTS, MOCK_RECORDS, MOCK_HOSPITALS } from '../mockData';
import { Appointment, PatientRecord, Hospital as HospitalType } from '../types';

interface DashboardProps {
  role: 'doctor' | 'patient' | 'admin' | 'guest';
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ role, onLogout }) => {
  const [activeTab, setActiveTab] = useState(role === 'guest' ? 'Hospitals' : 'Overview');
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedHospitalForReview, setSelectedHospitalForReview] = useState<HospitalType | null>(null);

  const menuItems = [
    { id: 'Overview', icon: LayoutDashboard, label: 'Overview', hide: role === 'guest' },
    { id: 'Manage Appointments', icon: ClipboardList, label: 'Manage Appointments', hide: role !== 'doctor' },
    { id: 'Appointments', icon: Calendar, label: role === 'doctor' ? 'Schedule' : 'Appointments', hide: role === 'guest' || role === 'admin' },
    { id: 'Patients', icon: Users, label: role === 'doctor' ? 'My Patients' : 'Doctors', hide: role === 'admin' || role === 'guest' },
    { id: 'Hospitals', icon: MapPin, label: 'Hospitals', hide: role === 'doctor' },
    { id: 'History', icon: History, label: 'History', hide: role !== 'patient' },
    { id: 'Records', icon: ClipboardList, label: 'Records', hide: role !== 'patient' },
    { id: 'Bills', icon: FileText, label: 'Bills', hide: role !== 'patient' },
    { id: 'Requests', icon: CheckCircle2, label: 'Requests', hide: role !== 'admin' },
    { id: 'Manage', icon: Database, label: 'Manage', hide: role !== 'admin' },
    { id: 'Reports', icon: FileText, label: 'Reports', hide: role === 'guest' || role === 'admin' },
    { id: 'Quiz', icon: Brain, label: 'Health Quiz', isGame: true, hide: role === 'guest' || role === 'admin' },
    { id: 'Settings', icon: Settings, label: 'Settings' },
  ].filter(item => !item.hide);

  const renderSidebar = () => (
    <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-100 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0`}>
      <div className="h-full flex flex-col p-6">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-teal-accent rounded-xl flex items-center justify-center apple-shadow">
            <Activity className="text-white w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-navy-primary">CuraFind</h1>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden ml-auto p-2 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                if (item.isGame) setIsQuizOpen(true);
                else {
                  setActiveTab(item.id);
                  setSelectedHospitalForReview(null);
                }
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id && !item.isGame
                  ? 'bg-teal-soft text-teal-accent font-semibold'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <item.icon className={`w-5 h-5 ${activeTab === item.id && !item.isGame ? 'text-teal-accent' : 'text-slate-400'}`} />
              <span className="text-sm">{item.label}</span>
              {item.isGame && (
                <span className="ml-auto text-[10px] bg-teal-accent text-white px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">New</span>
              )}
            </button>
          ))}
        </nav>

        <div className="pt-6 border-t border-slate-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-rose-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  const defaultTab = role === 'guest' ? 'Hospitals' : 'Overview';

  const renderTopBar = () => (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-slate-500 hover:bg-slate-50 rounded-lg">
          <Menu className="w-6 h-6" />
        </button>
        {activeTab !== defaultTab && (
          <button 
            onClick={() => {
              setActiveTab(defaultTab);
              setSelectedHospitalForReview(null);
            }}
            className="flex items-center gap-1 text-slate-500 hover:text-teal-accent transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="text-sm font-medium hidden sm:inline">Back</span>
          </button>
        )}
        <h2 className="text-lg font-bold text-navy-primary">{activeTab}</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center bg-slate-50 border border-slate-100 rounded-xl px-3 py-1.5">
          <Search className="w-4 h-4 text-slate-400 mr-2" />
          <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-sm w-40" />
        </div>
        <button className="p-2 text-slate-400 hover:text-teal-accent relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white" />
        </button>
        <button 
          onClick={onLogout}
          className="p-2 text-slate-400 hover:text-rose-500 transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5" />
        </button>
        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white apple-shadow overflow-hidden">
          <img src={`https://picsum.photos/seed/${role}/100/100`} alt="Profile" referrerPolicy="no-referrer" />
        </div>
      </div>
    </header>
  );

  const renderOverview = () => {
    if (role === 'doctor') {
      return (
        <div className="space-y-8">
          {/* Analytics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="apple-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-teal-soft rounded-xl flex items-center justify-center">
                  <Users className="text-teal-accent w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">+12%</span>
              </div>
              <div>
                <p className="text-sm text-slate-500">Total Patients</p>
                <h3 className="text-2xl font-bold text-slate-900">1,284</h3>
              </div>
            </div>
            <div className="apple-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                  <Bed className="text-blue-500 w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full">85% Full</span>
              </div>
              <div>
                <p className="text-sm text-slate-500">Available Beds</p>
                <h3 className="text-2xl font-bold text-slate-900">12 / 80</h3>
              </div>
            </div>
            <div className="apple-card p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                  <TrendingUp className="text-amber-500 w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">+5%</span>
              </div>
              <div>
                <p className="text-sm text-slate-500">Revenue</p>
                <h3 className="text-2xl font-bold text-slate-900">₹4.2L</h3>
              </div>
            </div>
          </div>

          {/* Bed Management Section */}
          <div className="apple-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">Bed Management</h3>
              <button className="text-sm font-semibold text-teal-accent hover:underline">View All</button>
            </div>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center apple-shadow">
                      <Bed className="text-slate-400 w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">Ward A - Bed {i * 10}</p>
                      <p className="text-xs text-slate-500">General Medicine</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${i === 2 ? 'bg-rose-50 text-rose-500' : 'bg-emerald-50 text-emerald-500'}`}>
                      {i === 2 ? 'Occupied' : 'Available'}
                    </span>
                    <button className="p-2 text-slate-400 hover:text-slate-600">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (role === 'patient') {
      return (
        <div className="space-y-8">
          {/* Emergency Button */}
          <motion.button 
            whileTap={{ scale: 0.98 }}
            className="w-full p-6 bg-rose-500 text-white rounded-3xl apple-shadow flex items-center justify-between group overflow-hidden relative"
          >
            <div className="relative z-10 text-left">
              <h3 className="text-xl font-bold mb-1">Emergency SOS</h3>
              <p className="text-rose-100 text-sm">Tap to call ambulance & notify family</p>
            </div>
            <AlertCircle className="w-12 h-12 text-white/30 group-hover:scale-110 transition-transform relative z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-white/10 skew-x-[-20deg] translate-x-12" />
          </motion.button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Appointment Booking */}
            <div className="apple-card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">Appointments</h3>
                <button className="p-2 bg-teal-soft text-teal-accent rounded-xl">
                  <Plus className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-teal-soft rounded-2xl border border-teal-100 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white apple-shadow flex items-center justify-center text-teal-accent font-bold">
                    24<br/><span className="text-[10px] uppercase">Feb</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Dr. Sarah Johnson</p>
                    <p className="text-xs text-slate-500">Cardiologist • 10:30 AM</p>
                  </div>
                  <button className="ml-auto p-2 text-teal-accent">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Hospital Finder */}
            <div className="apple-card p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900">Nearby Hospitals</h3>
                <button 
                  onClick={() => setActiveTab('Hospitals')}
                  className="text-xs font-bold text-teal-accent hover:underline"
                >
                  Find More
                </button>
              </div>
              <div className="space-y-4">
                {[1, 2].map(i => (
                  <div key={i} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-2xl transition-colors cursor-pointer">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                      <Hospital className="text-slate-400 w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-900">City General Hospital</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> 1.2 km away
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-emerald-500 uppercase">Open 24/7</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Admin Panel
    if (role === 'admin') {
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: 'Total Users', val: '24.5k', icon: Users, color: 'teal' },
              { label: 'Active Hospitals', val: MOCK_HOSPITALS.filter(h => h.status === 'approved').length.toString(), icon: Hospital, color: 'blue' },
              { label: 'System Health', val: '99.9%', icon: Activity, color: 'emerald' },
              { label: 'Pending Verif.', val: MOCK_HOSPITALS.filter(h => h.status === 'pending').length.toString(), icon: ShieldCheck, color: 'amber' },
            ].map((stat, i) => (
              <div key={i} className="apple-card p-6 space-y-2">
                <div className={`w-10 h-10 bg-${stat.color}-50 rounded-xl flex items-center justify-center mb-2`}>
                  <stat.icon className={`text-${stat.color}-500 w-5 h-5`} />
                </div>
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900">{stat.val}</h3>
              </div>
            ))}
          </div>

          <div className="apple-card p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Recent System Activity</h3>
            <div className="space-y-4">
              {MOCK_HOSPITALS.slice(0, 4).map((h, i) => (
                <div key={i} className="flex items-center gap-4 py-3 border-b border-slate-50 last:border-0">
                  <div className={`w-2 h-2 rounded-full ${h.status === 'approved' ? 'bg-teal-accent' : 'bg-amber-400'}`} />
                  <p className="text-sm text-slate-600 flex-1">
                    <span className="font-bold text-slate-900">{h.status === 'approved' ? 'Hospital Active:' : 'New Request:'}</span> {h.name}, {h.location}
                  </p>
                  <span className="text-xs text-slate-400">{i + 2} mins ago</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  const renderPatientHistory = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-900">Booking History</h3>
        <button className="text-sm font-bold text-teal-accent hover:underline">Download All</button>
      </div>
      <div className="space-y-4">
        {MOCK_APPOINTMENTS.map((apt) => (
          <div key={apt.id} className="apple-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center">
                <Hospital className="text-slate-400 w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{apt.hospitalName}</h4>
                <p className="text-xs text-slate-500">{apt.doctorName} • {apt.date} at {apt.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                apt.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 
                apt.status === 'approved' ? 'bg-blue-50 text-blue-600' : 'bg-rose-50 text-rose-600'
              }`}>
                {apt.status}
              </span>
              <button className="flex items-center gap-2 px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100 transition-colors">
                <Download className="w-4 h-4" /> Bill
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMedicalRecords = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-900">Medical Records</h3>
        <button className="p-2 bg-teal-accent text-white rounded-xl apple-shadow">
          <Plus className="w-5 h-5" />
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_RECORDS.map((record) => (
          <div key={record.id} className="apple-card p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <FileText className="text-blue-500 w-5 h-5" />
              </div>
              <span className="text-xs text-slate-400 font-medium">{record.date}</span>
            </div>
            <div>
              <h4 className="font-bold text-slate-900">{record.title}</h4>
              <p className="text-xs text-slate-500">{record.hospital}</p>
            </div>
            <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{record.type}</span>
              <button className="text-teal-accent hover:underline text-xs font-bold flex items-center gap-1">
                <Eye className="w-4 h-4" /> View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderHospitalRequests = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-slate-900">Pending Hospital Requests</h3>
      <div className="space-y-4">
        {MOCK_HOSPITALS.filter(h => h.status === 'pending').map((h) => (
          <div key={h.id} className="apple-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center">
                <Hospital className="text-amber-500 w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{h.name}</h4>
                <p className="text-xs text-slate-500">{h.location} • Applied on 24 Feb</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSelectedHospitalForReview(h)}
                className="px-4 py-2 bg-slate-50 text-slate-600 rounded-xl text-xs font-bold hover:bg-slate-100"
              >
                Review
              </button>
              <button className="px-4 py-2 bg-teal-accent text-white rounded-xl text-xs font-bold apple-shadow">Approve</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderManageHospitals = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-slate-900">Manage Hospitals</h3>
        <button className="px-4 py-2 bg-teal-accent text-white rounded-xl text-xs font-bold apple-shadow flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add Hospital
        </button>
      </div>
      <div className="apple-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Hospital Name</th>
              <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location</th>
              <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Beds</th>
              <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {MOCK_HOSPITALS.map((h) => (
              <tr key={h.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4">
                  <p className="text-sm font-bold text-slate-900">{h.name}</p>
                </td>
                <td className="p-4">
                  <p className="text-xs text-slate-500">{h.location}</p>
                </td>
                <td className="p-4">
                  <p className="text-xs font-bold text-slate-700">{h.availableBeds} / {h.totalBeds}</p>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                    h.status === 'approved' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                  }`}>
                    {h.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 text-slate-400 hover:text-teal-accent"><Settings className="w-4 h-4" /></button>
                    <button className="p-1.5 text-slate-400 hover:text-rose-500"><X className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-white overflow-hidden w-full">
      {renderSidebar()}
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50/50">
        {renderTopBar()}
        
        <div className="flex-1 overflow-y-auto p-6 lg:p-10">
          <div className="max-w-5xl mx-auto space-y-10">
            {/* Welcome Section */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h1 className="text-3xl font-bold text-navy-primary">
                    {role === 'guest' ? 'Welcome, Guest' : `Hello, ${role.charAt(0).toUpperCase() + role.slice(1)}!`}
                  </h1>
                  <p className="text-slate-500">
                    {role === 'guest' 
                      ? 'Explore our hospital network and medical facilities.' 
                      : "Here's what's happening with your health network today."}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {role === 'guest' && (
                    <div className="flex items-center gap-2 py-2 px-4 bg-amber-50 rounded-2xl border border-amber-100">
                      <AlertCircle className="w-4 h-4 text-amber-500" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">Limited Access Mode</span>
                    </div>
                  )}
                  <div className="flex items-center gap-3 py-2 px-4 bg-white rounded-2xl border border-slate-100 apple-shadow">
                    <ShieldCheck className="w-5 h-5 text-teal-accent" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Secure & Encrypted</span>
                  </div>
                </div>
              </div>

            {activeTab === 'Overview' && renderOverview()}
            {activeTab === 'Manage Appointments' && <AppointmentManager doctorName="Dr. Sarah Johnson" />}
            {activeTab === 'Hospitals' && <HospitalSearchFlow isGuest={role === 'guest'} />}
            {activeTab === 'History' && renderPatientHistory()}
            {activeTab === 'Records' && renderMedicalRecords()}
            {activeTab === 'Bills' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-navy-primary">My Medical Bills</h3>
                  <div className="flex items-center gap-2 py-2 px-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600">All Bills Paid</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="apple-card p-6 border-2 border-teal-accent/20 bg-teal-soft/30">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center apple-shadow">
                        <FileText className="text-teal-accent w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 bg-emerald-500 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">New Bill Generated</span>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-bold text-navy-primary">Consultation & Medicine</h4>
                      <p className="text-xs text-slate-500">Dr. Sarah Johnson • City General Hospital</p>
                      <div className="flex justify-between items-center pt-4">
                        <p className="text-lg font-bold text-navy-primary">₹1,250</p>
                        <button className="px-4 py-2 bg-navy-primary text-white rounded-xl text-xs font-bold apple-shadow">View Details</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'Requests' && (
              selectedHospitalForReview ? (
                <HospitalDetailsView 
                  hospital={selectedHospitalForReview} 
                  isGuest={true} 
                  onBack={() => setSelectedHospitalForReview(null)}
                  onBook={() => {}} 
                />
              ) : renderHospitalRequests()
            )}
            {activeTab === 'Manage' && renderManageHospitals()}
            {activeTab !== 'Overview' && activeTab !== 'Hospitals' && activeTab !== 'History' && activeTab !== 'Records' && activeTab !== 'Requests' && activeTab !== 'Manage' && (
              <div className="apple-card p-20 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
                  <LayoutDashboard className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{activeTab} Section</h3>
                <p className="text-slate-500 max-w-xs">This section is currently being optimized for your premium experience.</p>
              </div>
            )}

            {/* Health Quiz Card - Second last menu option logic in sidebar, but also a featured card here */}
            {role !== 'guest' && (
              <motion.button 
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => setIsQuizOpen(true)}
                className="w-full apple-card p-6 border-2 border-teal-accent/10 hover:border-teal-accent/30 flex items-center gap-6 text-left group transition-all"
              >
                <div className="w-16 h-16 bg-teal-soft rounded-2xl flex items-center justify-center group-hover:bg-teal-accent transition-colors">
                  <Brain className="text-teal-accent w-8 h-8 group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-lg font-bold text-slate-900">Health Quiz Challenge</h3>
                    <span className="text-[10px] bg-teal-accent text-white px-1.5 py-0.5 rounded-full font-bold uppercase">Daily</span>
                  </div>
                  <p className="text-slate-500 text-sm">Test your health knowledge daily and earn rewards.</p>
                </div>
                <ChevronRight className="w-6 h-6 text-slate-300 group-hover:text-teal-accent transition-colors" />
              </motion.button>
            )}
          </div>
        </div>
      </main>

      {/* Quiz Modal */}
      <AnimatePresence>
        {isQuizOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-lg"
            >
              <HealthQuiz onClose={() => setIsQuizOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
