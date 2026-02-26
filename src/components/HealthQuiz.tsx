import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  Flame, 
  Star,
  ArrowRight,
  Brain
} from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    question: "What is the normal blood pressure range for a healthy adult?",
    options: ["120/80 mmHg", "150/100 mmHg", "90/60 mmHg", "180/120 mmHg"],
    correctAnswer: 0,
    explanation: "A normal blood pressure reading is typically around 120/80 mmHg. High blood pressure (hypertension) is often 140/90 or higher."
  },
  {
    id: 2,
    question: "What is the average resting heart rate for an adult?",
    options: ["40-50 bpm", "60-100 bpm", "110-130 bpm", "140-160 bpm"],
    correctAnswer: 1,
    explanation: "A normal resting heart rate for adults ranges from 60 to 100 beats per minute."
  },
  {
    id: 3,
    question: "How much water should an average adult drink daily?",
    options: ["1 liter", "2-3 liters", "5-6 liters", "10 liters"],
    correctAnswer: 1,
    explanation: "Health authorities commonly recommend about 2-3 liters (8-12 cups) of water per day for most adults."
  },
  {
    id: 4,
    question: "Which vitamin is primarily obtained from sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    correctAnswer: 3,
    explanation: "Vitamin D is often called the 'sunshine vitamin' because your body produces it when your skin is exposed to sunlight."
  },
  {
    id: 5,
    question: "What is the main function of red blood cells?",
    options: ["Fight infections", "Clot blood", "Carry oxygen", "Digest food"],
    correctAnswer: 2,
    explanation: "Red blood cells contain hemoglobin, which allows them to carry oxygen from your lungs to the rest of your body."
  }
];

interface HealthQuizProps {
  onClose: () => void;
}

const HealthQuiz: React.FC<HealthQuizProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === QUESTIONS[currentStep].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsCompleted(true);
    }
  };

  if (isCompleted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 rounded-3xl text-center space-y-8 apple-shadow max-w-sm mx-auto"
      >
        <div className="relative flex justify-center">
          <motion.div
            initial={{ rotate: -20, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            className="w-24 h-24 bg-teal-accent rounded-full flex items-center justify-center apple-shadow"
          >
            <Trophy className="text-white w-12 h-12" />
          </motion.div>
          {/* Subtle Confetti Effect */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 0 }}
              animate={{ opacity: [0, 1, 0], y: -40, x: (i - 6) * 10 }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
              className="absolute w-1 h-1 bg-teal-accent rounded-full"
            />
          ))}
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900">Quiz Completed!</h2>
          <p className="text-slate-500">Great job on testing your knowledge.</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase">Score</p>
            <p className="text-2xl font-bold text-teal-accent">{score}/{QUESTIONS.length}</p>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <p className="text-xs font-bold text-slate-400 uppercase">Points</p>
            <p className="text-2xl font-bold text-teal-accent">+{score * 20}</p>
          </div>
        </div>

        <div className="p-4 bg-teal-soft rounded-2xl border border-teal-100 text-left">
          <div className="flex items-center gap-2 mb-1">
            <Star className="w-4 h-4 text-teal-accent fill-teal-accent" />
            <span className="text-xs font-bold text-teal-accent uppercase">Health Tip of the Day</span>
          </div>
          <p className="text-sm text-slate-600 italic">
            "Consistency is key. Small healthy choices every day lead to big results over time."
          </p>
        </div>

        <button 
          onClick={onClose}
          className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow"
        >
          Back to Dashboard
        </button>
      </motion.div>
    );
  }

  const currentQuestion = QUESTIONS[currentStep];

  return (
    <div className="w-full max-w-sm mx-auto space-y-6">
      {/* Top Section */}
      <div className="flex items-center justify-between">
        <div className="flex-1 mr-4">
          <div className="flex justify-between text-xs font-bold text-slate-400 uppercase mb-2">
            <span>Question {currentStep + 1}/{QUESTIONS.length}</span>
            <span>Score: {score}</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / QUESTIONS.length) * 100}%` }}
              className="h-full bg-teal-accent"
            />
          </div>
        </div>
        <button onClick={onClose} className="p-2 bg-slate-50 rounded-full text-slate-400 hover:text-slate-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Question Card */}
      <motion.div 
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="apple-card p-6 space-y-6"
      >
        <h3 className="text-lg font-bold text-slate-900 leading-tight">
          {currentQuestion.question}
        </h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isCorrect = idx === currentQuestion.correctAnswer;
            const isSelected = idx === selectedOption;
            
            let btnClass = "w-full p-4 text-left rounded-2xl border transition-all duration-200 font-medium ";
            if (!isAnswered) {
              btnClass += "bg-white border-slate-100 hover:border-teal-accent hover:bg-teal-soft text-slate-700";
            } else {
              if (isCorrect) {
                btnClass += "bg-emerald-50 border-emerald-200 text-emerald-700";
              } else if (isSelected) {
                btnClass += "bg-rose-50 border-rose-200 text-rose-700";
              } else {
                btnClass += "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
              }
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleAnswer(idx)}
                className={btnClass}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                  {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-500" />}
                </div>
              </button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-4 pt-4 border-t border-slate-100"
            >
              <div className="p-4 bg-slate-50 rounded-2xl">
                <p className="text-xs font-bold text-slate-400 uppercase mb-1">Explanation</p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
              <button 
                onClick={nextQuestion}
                className="w-full py-4 px-6 bg-teal-accent text-white rounded-2xl font-semibold apple-shadow flex items-center justify-center gap-2 group"
              >
                {currentStep === QUESTIONS.length - 1 ? 'Finish Quiz' : 'Next Question'}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default HealthQuiz;
