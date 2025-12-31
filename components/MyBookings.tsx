
import React, { useState } from 'react';
import { Calendar, Trash2, MapPin, X, Check, Info } from 'lucide-react';
import { Booking, Training } from '../types';

interface MyBookingsProps {
  bookings: Booking[];
  trainings: Training[];
  onCancel: (id: string) => void;
}

const MyBookings: React.FC<MyBookingsProps> = ({ bookings, trainings, onCancel }) => {
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  if (bookings.length === 0) {
    return (
      <div className="bg-white p-12 rounded-[2rem] border-2 border-dashed border-slate-200 text-center">
        <div className="inline-block p-6 bg-slate-50 rounded-full mb-4">
          <Calendar className="w-10 h-10 text-slate-300" />
        </div>
        <h3 className="text-xl font-black text-slate-800">No Sessions Booked</h3>
        <p className="text-slate-500 mt-2 max-w-xs mx-auto font-medium">Select a training track above and pick a date to start learning.</p>
      </div>
    );
  }

  const sortedBookings = [...bookings].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedBookings.map(booking => {
        const training = trainings.find(t => t.id === booking.trainingId);
        const isConfirming = confirmingId === booking.id;
        
        return (
          <div key={booking.id} className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm relative flex flex-col hover:shadow-xl hover:border-slate-300 transition-all duration-300">
            
            <div className="flex justify-between items-start mb-4">
              <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-full border ${
                training?.color === 'blue' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                training?.color === 'teal' ? 'bg-teal-50 text-teal-700 border-teal-100' : 
                'bg-purple-50 text-purple-700 border-purple-100'
              }`}>
                {training?.title || 'Training Track'}
              </span>

              {!isConfirming ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setConfirmingId(booking.id);
                  }}
                  className="p-3 -m-3 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors active:scale-90"
                >
                  <Trash2 className="w-5 h-5 pointer-events-none" />
                </button>
              ) : (
                <div className="flex gap-2 animate-in fade-in slide-in-from-right-2">
                  <button
                    type="button"
                    onClick={() => {
                      onCancel(booking.id);
                      setConfirmingId(null);
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-red-600 text-white rounded-xl hover:bg-red-700 transition shadow-lg text-xs font-black uppercase"
                  >
                    <Check className="w-4 h-4" />
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingId(null)}
                    className="p-2 bg-slate-100 text-slate-500 rounded-xl hover:bg-slate-200 transition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3 text-slate-800 font-black text-lg">
                <Calendar className="w-5 h-5 text-[#004e92]" />
                {new Date(booking.date).toLocaleDateString(undefined, { month: 'long', day: 'numeric' })}
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-slate-600 text-sm font-bold bg-slate-50 py-2.5 px-3 rounded-xl border border-slate-100">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                  {booking.time}
                </div>
                <div className="flex items-center gap-2 text-slate-600 text-sm font-bold bg-slate-50 py-2.5 px-3 rounded-xl border border-slate-100">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  Online
                </div>
              </div>
            </div>

            <div className="mt-auto pt-4 border-t border-slate-50 flex flex-col gap-3">
              <div className="flex items-start gap-2 text-[10px] text-slate-400 font-medium leading-tight">
                <Info className="w-3 h-3 mt-0.5 shrink-0" />
                <span>To change time, cancel this and book a new slot.</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyBookings;
