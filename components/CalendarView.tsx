
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, User } from 'lucide-react';
import { TimeSlot, Training } from '../types';

interface CalendarViewProps {
  selectedTraining: Training;
  onBook: (slot: TimeSlot) => void;
  bookedSlots: string[];
  availableSlots: TimeSlot[];
}

const CalendarView: React.FC<CalendarViewProps> = ({ selectedTraining, onBook, bookedSlots, availableSlots }) => {
  // Set default starting view to January 2026
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0, 1));
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const startDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));

  const monthName = currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' });
  
  // Filter slots for the specific training track
  const trainingSlots = availableSlots.filter(s => s.trainingId === selectedTraining.id);
  const slotsForDate = trainingSlots.filter(s => s.date === selectedDate);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row min-h-[500px]">
      <div className="md:w-3/5 p-6 border-r border-slate-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-800">{monthName}</h3>
          <div className="flex gap-1">
            <button onClick={prevMonth} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={nextMonth} className="p-2 hover:bg-slate-50 rounded-lg text-slate-400">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center mb-2 font-bold text-slate-400 text-xs">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <div key={i} className="py-2">{d}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: startDay(currentMonth) }).map((_, i) => <div key={`empty-${i}`} className="h-12" />)}
          {Array.from({ length: daysInMonth(currentMonth) }).map((_, i) => {
            const day = i + 1;
            const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const hasSlots = trainingSlots.some(s => s.date === dateStr);
            const isSelected = selectedDate === dateStr;

            return (
              <button
                key={day}
                onClick={() => hasSlots && setSelectedDate(dateStr)}
                disabled={!hasSlots}
                className={`h-12 rounded-lg flex flex-col items-center justify-center transition-all ${
                  !hasSlots ? 'text-slate-200 cursor-not-allowed' : 
                  isSelected ? 'bg-teal-600 text-white shadow-md' : 'hover:bg-teal-50 text-slate-600'
                }`}
              >
                <span className="text-sm font-medium">{day}</span>
                {hasSlots && !isSelected && <div className="w-1 h-1 bg-teal-400 rounded-full mt-1" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="md:w-2/5 p-6 bg-slate-50">
        <div className="mb-4">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Available Slots</h4>
          <p className="text-slate-600 mt-1 font-bold">
            {selectedDate ? new Date(selectedDate).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }) : 'Select a date on the calendar'}
          </p>
        </div>

        <div className="space-y-3">
          {slotsForDate.length > 0 ? (
            slotsForDate.map((slot) => {
              const isBooked = bookedSlots.includes(slot.id);
              const isFull = slot.enrolledCount >= slot.capacity;
              return (
                <div key={slot.id} className={`p-4 rounded-xl border-2 transition-all ${isBooked ? 'bg-green-50 border-green-200' : 'bg-white border-white shadow-sm hover:border-teal-300'}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2 text-slate-800 font-bold">
                      <Clock className="w-4 h-4 text-teal-600" />
                      {slot.time}
                    </div>
                    {isBooked ? (
                      <span className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded">BOOKED</span>
                    ) : isFull ? (
                      <span className="text-xs font-bold text-red-600 bg-red-100 px-2 py-1 rounded uppercase">Fully Booked</span>
                    ) : (
                      <span className="text-xs font-bold text-slate-400">{slot.capacity - slot.enrolledCount} spots left</span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                    <User className="w-3.5 h-3.5" />
                    Trainer: {slot.trainer}
                  </div>
                  {!isBooked && !isFull && (
                    <button
                      onClick={() => onBook(slot)}
                      className="w-full bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold py-2 rounded-lg transition"
                    >
                      Book Session
                    </button>
                  )}
                </div>
              );
            })
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-slate-400 space-y-2 text-center">
              <div className="p-4 bg-white rounded-full shadow-sm"><Clock className="w-8 h-8 opacity-20" /></div>
              <p className="text-sm">No sessions scheduled for this day.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CalendarView;
