
import React, { useState, useEffect } from 'react';
import { Stethoscope, Calendar, Clock } from 'lucide-react';
import { Therapist, TherapistAppointment } from '../../types';

const APPOINTMENTS_STORAGE_KEY = 'zephyr-appointments';

const mockTherapists: Therapist[] = [
  {
    id: 1,
    name: 'Dr. Emily Carter',
    specialty: 'Cognitive Behavioral Therapy (CBT)',
    imageUrl: `https://i.pravatar.cc/150?u=emily`,
  },
  {
    id: 2,
    name: 'Dr. Ben Jacobs',
    specialty: 'Anxiety & Stress Management',
    imageUrl: `https://i.pravatar.cc/150?u=ben`,
  },
  {
    id: 3,
    name: 'Dr. Olivia Chen',
    specialty: 'Mindfulness & Meditation',
    imageUrl: `https://i.pravatar.cc/150?u=olivia`,
  },
];

const TherapistsScreen: React.FC = () => {
  const [bookingStatus, setBookingStatus] = useState<{[key: number]: boolean}>({});
  const [appointments, setAppointments] = useState<TherapistAppointment[]>([]);

  useEffect(() => {
    try {
      const storedAppointments = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      if (storedAppointments) {
        setAppointments(JSON.parse(storedAppointments));
      }
    } catch (error) {
      console.error("Failed to load appointments from localStorage", error);
    }
  }, []);

  const handleBookAppointment = (therapist: Therapist) => {
    setBookingStatus(prev => ({ ...prev, [therapist.id]: true }));
    setTimeout(() => {
        // Create a mock future date for the appointment
        const appointmentDate = new Date();
        appointmentDate.setDate(appointmentDate.getDate() + Math.floor(Math.random() * 28) + 7); // 1-5 weeks in the future
        
        const newAppointment: TherapistAppointment = {
            id: new Date().toISOString(),
            therapistId: therapist.id,
            therapistName: therapist.name,
            therapistImageUrl: therapist.imageUrl,
            userId: 'mockUser123', // Static user ID for mockup
            dateTime: appointmentDate.toISOString(),
        };

        const updatedAppointments = [...appointments, newAppointment];
        setAppointments(updatedAppointments);
        localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(updatedAppointments));

        alert(`Appointment booked with ${therapist.name}!`);
        setBookingStatus(prev => ({ ...prev, [therapist.id]: false }));
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Find a Therapist</h1>
        <p className="text-slate-500 mt-1">Connect with licensed professionals for online therapy.</p>
      </div>

      <div className="space-y-4">
        {mockTherapists.map(therapist => (
          <div key={therapist.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <img src={therapist.imageUrl} alt={therapist.name} className="w-16 h-16 rounded-full" />
                <div>
                    <h3 className="font-bold text-lg text-slate-800">{therapist.name}</h3>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                        <Stethoscope size={14} />
                        {therapist.specialty}
                    </p>
                </div>
            </div>
            <button
                onClick={() => handleBookAppointment(therapist)}
                disabled={bookingStatus[therapist.id]}
                className="flex items-center space-x-2 bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:bg-slate-400"
            >
                {bookingStatus[therapist.id] ? (
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                ) : (
                    <>
                        <Calendar size={18} />
                        <span>Book Now</span>
                    </>
                )}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-slate-200">
        <h2 className="text-xl font-bold text-slate-800 mb-4">Your Appointments</h2>
        {appointments.length === 0 ? (
          <div className="text-center py-8 bg-white rounded-xl shadow-sm border border-slate-100">
            <p className="text-slate-500">You have no scheduled appointments.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments
              .sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime())
              .map(appointment => {
                const appointmentDate = new Date(appointment.dateTime);
                const isUpcoming = appointmentDate > new Date();
                return (
                  <div key={appointment.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                     <div className="flex items-center space-x-4">
                        <img src={appointment.therapistImageUrl} alt={appointment.therapistName} className="w-12 h-12 rounded-full" />
                        <div>
                            <h3 className="font-semibold text-slate-800">{appointment.therapistName}</h3>
                            <p className="text-sm text-slate-500 flex items-center gap-2">
                                <Clock size={14} />
                                {appointmentDate.toLocaleString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </p>
                        </div>
                    </div>
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                        isUpcoming ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                        {isUpcoming ? 'Upcoming' : 'Completed'}
                    </span>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TherapistsScreen;