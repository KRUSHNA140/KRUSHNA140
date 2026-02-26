import { Hospital, Doctor, Appointment, PatientRecord, Bill } from './types';

export const MOCK_DOCTORS: Doctor[] = [
  { id: 'd1', name: 'Dr. Sarah Johnson', qualification: 'MD, Cardiology', specialization: 'Cardiology', experience: '12 years', verified: true, rating: 4.8, consultationFee: 800 },
  { id: 'd2', name: 'Dr. Michael Chen', qualification: 'MS, Orthopedics', specialization: 'Orthopedics', experience: '8 years', verified: true, rating: 4.5, consultationFee: 600 },
  { id: 'd3', name: 'Dr. Anita Desai', qualification: 'MD, Neurology', specialization: 'Neurology', experience: '15 years', verified: false, rating: 4.2, consultationFee: 1000 },
  { id: 'd4', name: 'Dr. Rajesh Kumar', qualification: 'MBBS, General Medicine', specialization: 'General Physician', experience: '5 years', verified: true, rating: 4.0, consultationFee: 400 },
];

export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: '1',
    name: "City General Hospital",
    location: "Downtown",
    state: "Maharashtra",
    district: "Mumbai",
    city: "Mumbai",
    distance: "1.2 km",
    totalBeds: 100,
    availableBeds: 12,
    occupiedBeds: 88,
    doctorsCount: 45,
    facilities: ["ICU", "MRI", "Ambulance", "Pharmacy", "Emergency"],
    treatments: ["Cardiac Surgery", "Joint Replacement", "Neuro Surgery"],
    rating: 4.6,
    reviewsCount: 320,
    reviews: [
      { id: 'rev1', reviewerName: 'Amit Sharma', rating: 5, comment: 'Excellent ICU facilities and very helpful staff.', date: '2024-02-20' },
      { id: 'rev2', reviewerName: 'Priya Patel', rating: 4, comment: 'Good doctors but waiting time is a bit long.', date: '2024-02-18' },
      { id: 'rev3', reviewerName: 'Rahul Verma', rating: 5, comment: 'Very clean and professional environment.', date: '2024-02-15' }
    ],
    commonFeedback: "Good ICU Facility",
    image: "https://picsum.photos/seed/hosp1/800/400",
    address: "123 Healthcare Ave, Downtown, Mumbai",
    contact: "+91 98765 43210",
    activePatients: 850,
    doctors: [MOCK_DOCTORS[0], MOCK_DOCTORS[3]],
    status: 'approved'
  },
  {
    id: '2',
    name: "St. Mary's Medical Center",
    location: "Westside",
    state: "Karnataka",
    district: "Bangalore",
    city: "Bangalore",
    distance: "2.5 km",
    totalBeds: 80,
    availableBeds: 0,
    occupiedBeds: 80,
    doctorsCount: 30,
    facilities: ["Ventilator", "Pharmacy", "Ambulance"],
    treatments: ["Pediatrics", "General Medicine"],
    rating: 4.2,
    reviewsCount: 95,
    reviews: [
      { id: 'rev4', reviewerName: 'Suresh Raina', rating: 4, comment: 'Decent facilities for general checkups.', date: '2024-02-10' }
    ],
    commonFeedback: "Friendly Staff",
    image: "https://picsum.photos/seed/hosp2/800/400",
    address: "456 Wellness Blvd, Bangalore",
    contact: "+91 98765 00000",
    activePatients: 620,
    doctors: [MOCK_DOCTORS[1]],
    status: 'approved'
  },
  {
    id: '3',
    name: "Apollo Speciality Clinic",
    location: "Eastside",
    state: "Delhi",
    district: "New Delhi",
    city: "New Delhi",
    distance: "3.8 km",
    totalBeds: 150,
    availableBeds: 25,
    occupiedBeds: 125,
    doctorsCount: 60,
    facilities: ["ICU", "MRI", "Ventilator", "Ambulance", "Pharmacy"],
    treatments: ["Oncology", "Cardiology", "Neurology"],
    rating: 4.8,
    reviewsCount: 210,
    reviews: [
      { id: 'rev5', reviewerName: 'Neha Gupta', rating: 5, comment: 'Best cardiology department in the city.', date: '2024-02-22' }
    ],
    commonFeedback: "Expert Doctors",
    image: "https://picsum.photos/seed/hosp3/800/400",
    address: "789 Cure Lane, New Delhi",
    contact: "+91 98765 11111",
    activePatients: 1100,
    doctors: [MOCK_DOCTORS[2], MOCK_DOCTORS[0]],
    status: 'approved'
  },
  {
    id: '4',
    name: "Global Health Institute",
    location: "North",
    state: "Maharashtra",
    district: "Pune",
    city: "Pune",
    distance: "5.0 km",
    totalBeds: 200,
    availableBeds: 45,
    occupiedBeds: 155,
    doctorsCount: 80,
    facilities: ["ICU", "MRI", "CT Scan", "Blood Bank"],
    treatments: ["Transplant", "Dialysis"],
    rating: 4.5,
    reviewsCount: 150,
    reviews: [],
    commonFeedback: "Advanced Tech",
    image: "https://picsum.photos/seed/hosp4/800/400",
    address: "101 Global Way, Pune",
    contact: "+91 98765 22222",
    activePatients: 1500,
    doctors: [MOCK_DOCTORS[3]],
    status: 'pending'
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    hospitalId: '1',
    hospitalName: 'City General Hospital',
    doctorName: 'Dr. Sarah Johnson',
    patientName: 'John Doe',
    patientAge: 45,
    condition: 'Chest Pain',
    date: '2024-02-24',
    time: '10:30 AM',
    contactNumber: '+91 98765 43210',
    status: 'approved',
    fee: 800
  },
  {
    id: 'a2',
    hospitalId: '3',
    hospitalName: 'Apollo Speciality Clinic',
    doctorName: 'Dr. Anita Desai',
    patientName: 'Jane Smith',
    patientAge: 32,
    condition: 'Migraine',
    date: '2024-02-15',
    time: '02:00 PM',
    contactNumber: '+91 98765 00000',
    status: 'completed',
    fee: 1200
  },
  {
    id: 'a3',
    hospitalId: '1',
    hospitalName: 'City General Hospital',
    doctorName: 'Dr. Sarah Johnson',
    patientName: 'Robert Wilson',
    patientAge: 58,
    condition: 'High Blood Pressure',
    date: '2024-02-26',
    time: '11:00 AM',
    contactNumber: '+91 98765 11111',
    status: 'pending',
    fee: 800
  },
  {
    id: 'a4',
    hospitalId: '1',
    hospitalName: 'City General Hospital',
    doctorName: 'Dr. Sarah Johnson',
    patientName: 'Emily Brown',
    patientAge: 24,
    condition: 'Arrhythmia',
    date: '2024-02-27',
    time: '09:30 AM',
    contactNumber: '+91 98765 22222',
    status: 'pending',
    fee: 800
  }
];

export const MOCK_BILLS: Bill[] = [];

export const MOCK_RECORDS: PatientRecord[] = [
  {
    id: 'r1',
    title: 'Neurology Consultation Report',
    date: '2024-02-15',
    type: 'Consultation',
    doctor: 'Dr. Anita Desai',
    hospital: 'Apollo Speciality Clinic',
    summary: 'Patient reported mild headaches. MRI recommended.'
  },
  {
    id: 'r2',
    title: 'Annual Health Checkup',
    date: '2024-01-10',
    type: 'General Checkup',
    doctor: 'Dr. Rajesh Kumar',
    hospital: 'City General Hospital',
    summary: 'Routine health checkup. All vitals normal.'
  }
];

export const STATES = ["Maharashtra", "Karnataka", "Delhi", "Tamil Nadu", "Gujarat"];
export const DISTRICTS: Record<string, string[]> = {
  "Maharashtra": ["Mumbai", "Pune", "Nagpur"],
  "Karnataka": ["Bangalore", "Mysore", "Hubli"],
  "Delhi": ["New Delhi", "North Delhi", "South Delhi"],
};
export const CITIES: Record<string, string[]> = {
  "Mumbai": ["Andheri", "Bandra", "Colaba"],
  "Pune": ["Hinjewadi", "Kothrud", "Viman Nagar"],
  "Bangalore": ["Indiranagar", "Koramangala", "Whitefield"],
  "New Delhi": ["Connaught Place", "Saket", "Dwarka"],
};
