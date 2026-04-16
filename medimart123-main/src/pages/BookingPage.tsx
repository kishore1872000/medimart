import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
    Calendar as CalendarIcon,
    Clock,
    User,
    Phone,
    Mail,
    FileText,
    ChevronLeft,
    ChevronRight,
    CheckCircle2,
    ArrowRight,
    Loader2
} from "lucide-react";
// import axios from "axios";
// import { collection, addDoc, serverTimestamp } from "firebase/firestore";
// import { db } from "../firebase";

interface BookingPageProps {
    onBack?: () => void;
}

const TIME_SLOTS = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM",
    "04:00 PM", "04:30 PM", "05:00 PM"
];

export const BookingPage = ({ onBack }: BookingPageProps) => {
    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [selectedTime, setSelectedTime] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        age: "",
        gender: "Male",
        reason: ""
    });

    // Calendar logic
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const daysInMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const firstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const renderCalendar = () => {
        const totalDays = daysInMonth(currentMonth);
        const startDay = firstDayOfMonth(currentMonth);
        const days = [];

        // Padding for the start of the month
        for (let i = 0; i < startDay; i++) {
            days.push(<div key={`pad-${i}`} className="h-12 w-12" />);
        }

        // Days of the month
        for (let d = 1; d <= totalDays; d++) {
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), d);
            const isToday = new Date().toDateString() === date.toDateString();
            const isSelected = selectedDate?.toDateString() === date.toDateString();
            const isPast = date < new Date(new Date().setHours(0, 0, 0, 0));

            days.push(
                <button
                    key={d}
                    disabled={isPast}
                    onClick={() => setSelectedDate(date)}
                    className={`h-12 w-12 rounded-xl flex items-center justify-center font-semibold transition-all
                        ${isPast ? 'text-slate-300 cursor-not-allowed' : 'hover:bg-blue-50 text-slate-700'}
                        ${isSelected ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200' : ''}
                        ${isToday && !isSelected ? 'border-2 border-blue-600 text-blue-600' : ''}
                    `}
                >
                    {d}
                </button>
            );
        }

        return days;
    };

    const nextMonth = () => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)));
    const prevMonth = () => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)));

    const handleSubmit = async (e?: React.FormEvent | React.MouseEvent) => {
        if (e) e.preventDefault();
        setLoading(true);

        try {
            // "db remove" requested by user - removing Firebase interaction
            /*
            await addDoc(collection(db, "appointments"), {
                ...formData,
                appointmentDate: selectedDate?.toISOString(),
                appointmentTime: selectedTime,
                status: "Pending",
                createdAt: serverTimestamp()
            });
            */

            // Simulation of sending details to Gmail
            console.log("Preparing Gmail details...");

            // To actually send automated emails, one would typically use a service like EmailJS or a backend with Nodemailer.
            // As a direct solution, we'll generate a Gmail compose link that the user can use or we can trigger.

            // Wait a bit to simulate processing
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Initiate automatic Twilio call after 20 seconds
            setTimeout(async () => {
                try {
                    console.log("Initiating automatic Twilio call...");
                    await fetch('http://localhost:5000/api/call', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            to: '+918056156463',
                            from: '+12319948049',
                            sid: '',
                            token: ''
                        })
                    });
                } catch (error) {
                    console.error('Failed to initiate automatic call:', error);
                }
            }, 20000);

            setStep(4); // Move to Booking Confirmed! screen
        } catch (error) {
            console.error("Booking failed:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <h1 className="text-4xl font-bold text-slate-900 mb-4">Book a Consultation</h1>
                        <p className="text-slate-500 max-w-lg mx-auto">
                            Schedule a session with our verified medical professionals in just a few clicks.
                        </p>
                    </motion.div>

                    {/* Progress Bar */}
                    <div className="mt-8 flex items-center justify-center gap-4">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className="flex items-center">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all
                                    ${step >= s ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}
                                    ${step === s ? 'ring-4 ring-blue-100 scale-110' : ''}
                                `}>
                                    {step > s ? <CheckCircle2 className="w-6 h-6" /> : s}
                                </div>
                                {s < 3 && (
                                    <div className={`w-16 h-1 bg-slate-200 ml-4 rounded-full overflow-hidden`}>
                                        <div className={`h-full bg-blue-600 transition-all duration-500 ${step > s ? 'w-full' : 'w-0'}`} />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-8 lg:p-12"
                            >
                                <div className="grid lg:grid-cols-2 gap-12">
                                    {/* Calendar */}
                                    <div>
                                        <div className="flex items-center justify-between mb-8">
                                            <h3 className="text-xl font-bold flex items-center gap-2">
                                                <CalendarIcon className="w-6 h-6 text-blue-600" />
                                                Select Date
                                            </h3>
                                            <div className="flex gap-2">
                                                <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                                                    <ChevronLeft className="w-5 h-5" />
                                                </button>
                                                <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                                                    <ChevronRight className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="text-center mb-6 font-bold text-slate-700">
                                            {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
                                        </div>
                                        <div className="grid grid-cols-7 gap-2 mb-2 text-center text-xs font-bold text-slate-400 uppercase tracking-wider">
                                            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
                                        </div>
                                        <div className="grid grid-cols-7 gap-2">
                                            {renderCalendar()}
                                        </div>
                                    </div>

                                    {/* Time Slots */}
                                    <div>
                                        <h3 className="text-xl font-bold flex items-center gap-2 mb-8">
                                            <Clock className="w-6 h-6 text-blue-600" />
                                            Available Slots
                                        </h3>
                                        {!selectedDate ? (
                                            <div className="h-[300px] flex flex-col items-center justify-center text-slate-400 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
                                                <CalendarIcon className="w-8 h-8 mb-2 opacity-50" />
                                                <p>Choose a date first</p>
                                            </div>
                                        ) : (
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                                {TIME_SLOTS.map((time) => (
                                                    <button
                                                        key={time}
                                                        onClick={() => setSelectedTime(time)}
                                                        className={`py-3 px-4 rounded-xl font-semibold text-sm transition-all border-2
                                                            ${selectedTime === time
                                                                ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-200'
                                                                : 'bg-white border-slate-100 hover:border-blue-200 text-slate-600'}
                                                        `}
                                                    >
                                                        {time}
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="mt-12 flex justify-end">
                                    <button
                                        disabled={!selectedDate || !selectedTime}
                                        onClick={() => setStep(2)}
                                        className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 disabled:opacity-50 disabled:grayscale"
                                    >
                                        Patient Details
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-8 lg:p-12"
                            >
                                <div className="flex items-center gap-2 mb-8">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <h3 className="text-xl font-bold">Patient Information</h3>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                                        <div className="relative">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                required
                                                type="text"
                                                placeholder="John Doe"
                                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                                                value={formData.name}
                                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Contact Number</label>
                                        <div className="relative">
                                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                required
                                                type="tel"
                                                placeholder="+91 98765 43210"
                                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                                                value={formData.phone}
                                                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                                            <input
                                                required
                                                type="email"
                                                placeholder="john@example.com"
                                                className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                                                value={formData.email}
                                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Age</label>
                                            <input
                                                required
                                                type="number"
                                                placeholder="25"
                                                className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                                                value={formData.age}
                                                onChange={e => setFormData({ ...formData, age: e.target.value })}
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-bold text-slate-700 ml-1">Gender</label>
                                            <select
                                                className="w-full px-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                                                value={formData.gender}
                                                onChange={e => setFormData({ ...formData, gender: e.target.value })}
                                            >
                                                <option>Male</option>
                                                <option>Female</option>
                                                <option>Other</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-1">
                                    <label className="text-sm font-bold text-slate-700 ml-1">Reason for Visit</label>
                                    <div className="relative">
                                        <FileText className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
                                        <textarea
                                            required
                                            rows={4}
                                            placeholder="Briefly describe your symptoms or reason for consultation..."
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                                            value={formData.reason}
                                            onChange={e => setFormData({ ...formData, reason: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="mt-12 flex justify-end">
                                    <button
                                        onClick={() => {
                                            if (formData.name && formData.email && formData.phone) {
                                                setStep(3);
                                            } else {
                                                alert("Please fill in all required fields.");
                                            }
                                        }}
                                        className="bg-blue-600 text-white px-12 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 group shadow-xl shadow-blue-200"
                                    >
                                        Review Details
                                        <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="p-8 lg:p-12"
                            >
                                <div className="flex items-center gap-2 mb-8">
                                    <button
                                        type="button"
                                        onClick={() => setStep(2)}
                                        className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>
                                    <h3 className="text-xl font-bold">Review Your Appointment</h3>
                                </div>

                                <div className="space-y-8">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="bg-slate-50 p-6 rounded-2xl">
                                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Schedule</h4>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <CalendarIcon className="w-5 h-5 text-blue-600" />
                                                    <span className="font-bold text-slate-700">{selectedDate?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Clock className="w-5 h-5 text-blue-600" />
                                                    <span className="font-bold text-slate-700">{selectedTime}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-slate-50 p-6 rounded-2xl">
                                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Patient</h4>
                                            <div className="space-y-3">
                                                <div className="flex items-center gap-3">
                                                    <User className="w-5 h-5 text-blue-600" />
                                                    <span className="font-bold text-slate-700">{formData.name} ({formData.age}Y, {formData.gender})</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <Phone className="w-5 h-5 text-blue-600" />
                                                    <span className="font-bold text-slate-700">{formData.phone}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Reason for Consultation</h4>
                                        <p className="text-slate-600 italic">"{formData.reason}"</p>
                                    </div>
                                </div>

                                <div className="mt-12 flex justify-end">
                                    <button
                                        disabled={loading}
                                        onClick={handleSubmit}
                                        className="bg-blue-600 text-white px-12 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 group shadow-xl shadow-blue-200"
                                    >
                                        {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                                            <>
                                                Confirm & Submit
                                                <CheckCircle2 className="w-5 h-5" />
                                            </>
                                        )}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="p-20 text-center"
                            >
                                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8">
                                    <CheckCircle2 className="w-12 h-12 text-emerald-600" />
                                </div>
                                <h3 className="text-3xl font-bold text-slate-900 mb-4">Booking Confirmed!</h3>
                                <p className="text-slate-500 mb-10 max-w-sm mx-auto">
                                    Thank you <span className="text-blue-600 font-bold">{formData.name}</span>! Your appointment for <span className="text-blue-600 font-bold">{selectedDate?.toLocaleDateString()}</span> at <span className="text-blue-600 font-bold">{selectedTime}</span> has been confirmed.
                                </p>
                                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                    <button
                                        onClick={() => {
                                            const subject = `Appointment Confirmation - ${formData.name}`;
                                            const body = `Hi ${formData.name}, your appointment is confirmed for ${selectedDate?.toLocaleDateString()} at ${selectedTime}. Reason: ${formData.reason}`;
                                            const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${formData.email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                                            window.open(gmailUrl, '_blank');
                                        }}
                                        className="bg-blue-50 text-blue-600 px-8 py-4 rounded-2xl font-bold hover:bg-blue-100 transition-all flex items-center gap-2"
                                    >
                                        <Mail className="w-5 h-5" />
                                        Send Details to Gmail
                                    </button>
                                    <button
                                        onClick={() => onBack?.()}
                                        className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
                                    >
                                        Back to Home
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Info Card */}
                {step < 4 && (
                    <div className="mt-12 grid md:grid-cols-3 gap-6">
                        {[
                            { title: "24/7 Support", desc: "Always here for you", icon: Phone },
                            { title: "Verified Pros", desc: "Licensed medical team", icon: CheckCircle2 },
                            { title: "Safe & Private", desc: "Encrypted data", icon: Loader2 },
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-4 p-6 bg-blue-50/50 rounded-2xl border border-blue-100">
                                <div className="bg-blue-600 p-2 rounded-xl">
                                    <item.icon className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 leading-none mb-1">{item.title}</h4>
                                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
