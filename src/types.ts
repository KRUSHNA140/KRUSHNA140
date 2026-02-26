export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  experience: string;
  verified: boolean;
  rating: number;
  consultationFee: number;
}

export interface Review {
  id: string;
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  state: string;
  district: string;
  city: string;
  distance: string;
  totalBeds: number;
  availableBeds: number;
  occupiedBeds: number;
  doctorsCount: number;
  facilities: string[];
  treatments: string[];
  rating: number;
  reviewsCount: number;
  reviews: Review[];
  commonFeedback: string;
  image: string;
  address: string;
  contact: string;
  activePatients: number;
  doctors: Doctor[];
  status: 'pending' | 'approved' | 'rejected';
}

export interface Appointment {
  id: string;
  hospitalId: string;
  hospitalName: string;
  doctorName: string;
  patientName: string;
  patientAge: number;
  condition: string;
  date: string;
  time: string;
  contactNumber: string;
  status: 'pending' | 'approved' | 'rejected' | 'completed' | 'cancelled';
  fee: number;
  billId?: string;
}

export interface Bill {
  id: string;
  appointmentId: string;
  consultationFee: number;
  medicineCharges: number;
  testCharges: number;
  additionalCharges: number;
  totalAmount: number;
  date: string;
  status: 'paid' | 'unpaid';
}

export interface PatientRecord {
  id: string;
  title: string;
  date: string;
  type: string;
  doctor: string;
  hospital: string;
  summary: string;
}
