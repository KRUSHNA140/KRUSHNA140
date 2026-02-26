import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  MapPin, 
  Users, 
  Bed, 
  Activity, 
  Stethoscope, 
  MessageSquare, 
  Filter, 
  ChevronDown,
  ChevronLeft,
  Info,
  CheckCircle2,
  Clock,
  Send,
  ShieldCheck
} from 'lucide-react';
import { Hospital, Review, Doctor } from '../types';

interface HospitalDetailsViewProps {
  hospital: Hospital;
  isGuest: boolean;
  onBack: () => void;
  onBook: () => void;
}

const HospitalDetailsView: React.FC<HospitalDetailsViewProps> = ({ hospital, isGuest, onBack, onBook }) => {
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [sortBy, setSortBy] = useState<'latest' | 'rating'>('latest');
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredReviews = hospital.reviews
    .filter(rev => filterRating === 'all' || rev.rating === filterRating)
    .sort((a, b) => {
      if (sortBy === 'latest') return new Date(b.date).getTime() - new Date(a.date).getTime();
      return b.rating - a.rating;
    });

  const handleSubmitReview = () => {
    if (!newReview.comment.trim()) return;
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setNewReview({ rating: 5, comment: '' });
      // In a real app, we would update the hospital.reviews state here
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 pb-20"
    >
      {/* Top Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-teal-accent transition-colors mb-4"
      >
        <ChevronLeft className="w-5 h-5" />
        <span className="text-sm font-medium">Back to Results</span>
      </button>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="apple-card p-4 flex items-center gap-4 bg-white">
          <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center">
            <Star className="text-amber-500 w-6 h-6 fill-amber-500" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Overall Rating</p>
            <h4 className="text-xl font-bold text-slate-900">{hospital.rating}/5</h4>
          </div>
        </div>
        <div className="apple-card p-4 flex items-center gap-4 bg-white">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
            <MessageSquare className="text-blue-500 w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Reviews</p>
            <h4 className="text-xl font-bold text-slate-900">{hospital.reviewsCount}+</h4>
          </div>
        </div>
        <div className="apple-card p-4 flex items-center gap-4 bg-white">
          <div className="w-12 h-12 bg-teal-soft rounded-2xl flex items-center justify-center">
            <ThumbsUp className="text-teal-accent w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Common Feedback</p>
            <h4 className="text-sm font-bold text-slate-900">"{hospital.commonFeedback}"</h4>
          </div>
        </div>
      </div>

      {/* Hospital Info Section */}
      <div className="apple-card p-8 space-y-6 bg-white">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-navy-primary">{hospital.name}</h2>
          <p className="text-slate-500 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-teal-accent" /> {hospital.address}
          </p>
          <p className="text-xs text-slate-400 font-medium">Distance: {hospital.distance} from your location</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 apple-shadow-sm">
            <Users className="w-5 h-5 text-blue-500 mb-2" />
            <p className="text-[10px] font-bold text-slate-400 uppercase">Doctors</p>
            <p className="text-lg font-bold text-slate-900">{hospital.doctorsCount}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 apple-shadow-sm">
            <Bed className="w-5 h-5 text-emerald-500 mb-2" />
            <p className="text-[10px] font-bold text-slate-400 uppercase">Total Beds</p>
            <p className="text-lg font-bold text-slate-900">{hospital.totalBeds}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 apple-shadow-sm">
            <Activity className="w-5 h-5 text-teal-accent mb-2" />
            <p className="text-[10px] font-bold text-slate-400 uppercase">Available</p>
            <p className="text-lg font-bold text-teal-accent">{hospital.availableBeds}</p>
          </div>
          <div className={`p-4 rounded-2xl border apple-shadow-sm ${hospital.facilities.includes('ICU') ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100'}`}>
            <ShieldCheck className={`w-5 h-5 mb-2 ${hospital.facilities.includes('ICU') ? 'text-emerald-500' : 'text-slate-400'}`} />
            <p className="text-[10px] font-bold text-slate-400 uppercase">ICU Status</p>
            <p className={`text-lg font-bold ${hospital.facilities.includes('ICU') ? 'text-emerald-600' : 'text-slate-500'}`}>
              {hospital.facilities.includes('ICU') ? 'Available' : 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* Doctor Information Section */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-navy-primary flex items-center gap-2">
          <Stethoscope className="w-6 h-6 text-teal-accent" />
          Medical Experts
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hospital.doctors.map(doc => (
            <motion.div 
              key={doc.id}
              whileHover={{ y: -4 }}
              className="apple-card p-5 space-y-4 bg-white border border-slate-100"
            >
              <div className="flex justify-between items-start">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center border border-slate-100">
                    <img src={`https://picsum.photos/seed/${doc.id}/100/100`} alt={doc.name} className="w-full h-full rounded-2xl object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy-primary">{doc.name}</h4>
                    <p className="text-xs text-teal-accent font-semibold">{doc.specialization}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{doc.qualification}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                  <span className="text-xs font-bold text-amber-700">{doc.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <div className="space-y-1">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Experience</p>
                  <p className="text-sm font-bold text-slate-700">{doc.experience}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Consultation Fee</p>
                  <p className="text-sm font-bold text-teal-accent">₹{doc.consultationFee}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Review Section */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="text-xl font-bold text-navy-primary flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-blue-500" />
            Patient Reviews
          </h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-1.5">
              <Filter className="w-4 h-4 text-slate-400" />
              <select 
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value === 'all' ? 'all' : Number(e.target.value))}
                className="bg-transparent text-xs font-bold text-slate-600 outline-none cursor-pointer"
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
              </select>
            </div>
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-1.5">
              <Clock className="w-4 h-4 text-slate-400" />
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent text-xs font-bold text-slate-600 outline-none cursor-pointer"
              >
                <option value="latest">Latest First</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Submit Review Section */}
        {!isGuest && (
          <div className="apple-card p-6 bg-teal-soft/30 border border-teal-accent/10 space-y-4">
            <h4 className="text-sm font-bold text-slate-900">Share your experience</h4>
            <div className="flex items-center gap-2 mb-2">
              {[1, 2, 3, 4, 5].map(star => (
                <button 
                  key={star}
                  onClick={() => setNewReview({...newReview, rating: star})}
                  className="focus:outline-none"
                >
                  <Star className={`w-6 h-6 ${star <= newReview.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-300'}`} />
                </button>
              ))}
            </div>
            <div className="relative">
              <textarea 
                value={newReview.comment}
                onChange={(e) => setNewReview({...newReview, comment: e.target.value})}
                placeholder="Write your review here..."
                className="w-full p-4 bg-white border border-slate-200 rounded-2xl text-sm min-h-[100px] outline-none focus:ring-2 focus:ring-teal-accent/20"
              />
              <button 
                onClick={handleSubmitReview}
                disabled={isSubmitting || !newReview.comment.trim()}
                className="absolute bottom-4 right-4 p-2 bg-teal-accent text-white rounded-xl apple-shadow disabled:opacity-50"
              >
                {isSubmitting ? <Activity className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
              </button>
            </div>
          </div>
        )}

        {isGuest && (
          <div className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex items-center gap-3">
            <Info className="w-5 h-5 text-amber-500" />
            <p className="text-xs font-medium text-amber-700">Only logged-in patients can submit reviews. <span className="font-bold underline cursor-pointer">Login now</span></p>
          </div>
        )}

        <div className="space-y-4">
          {filteredReviews.length > 0 ? (
            filteredReviews.map(rev => (
              <motion.div 
                key={rev.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="apple-card p-6 space-y-3 bg-white border border-slate-100"
              >
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-500">
                      {rev.reviewerName.charAt(0)}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-slate-900">{rev.reviewerName}</h5>
                      <p className="text-[10px] text-slate-400">{rev.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'text-amber-500 fill-amber-500' : 'text-slate-200'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{rev.comment}</p>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-10 text-slate-400">
              <MessageSquare className="w-10 h-10 mx-auto mb-2 opacity-20" />
              <p className="text-sm">No reviews found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-lg px-6 z-50">
        <div className="apple-card p-4 bg-white/80 backdrop-blur-lg border border-white/20 apple-shadow-lg flex gap-4">
          <button 
            onClick={onBack}
            className="flex-1 py-3 px-6 bg-slate-100 text-slate-900 rounded-2xl font-bold hover:bg-slate-200 transition-colors"
          >
            Go Back
          </button>
          <button 
            onClick={onBook}
            disabled={isGuest}
            className="flex-[2] py-3 px-6 bg-teal-accent text-white rounded-2xl font-bold apple-shadow hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isGuest ? 'Login to Book' : 'Book Appointment'}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const ThumbsUp: React.FC<{ className?: string }> = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M7 10v12" />
    <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z" />
  </svg>
);

export default HospitalDetailsView;
