
import React, { useEffect, useState } from 'react';
import { CheckCircle2, Calendar, X, Loader2, ExternalLink } from 'lucide-react';
import { Training, TimeSlot } from '../types';
import { geminiService } from '../services/geminiService';
import { getCalendarWebLinks } from '../utils/calendarUtils';

interface BookingSuccessModalProps {
  training: Training;
  slot: TimeSlot;
  userEmail: string;
  onClose: () => void;
}

const BookingSuccessModal: React.FC<BookingSuccessModalProps> = ({ training, slot, userEmail, onClose }) => {
  const [summary, setSummary] = useState<string>('');
  const [isDrafting, setIsDrafting] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      // Repurposing the email generator to create a session summary
      const content = await geminiService.generateConfirmationEmail(training.title, slot.date, slot.time);
      setSummary(content || '');
      setIsDrafting(false);
    };
    fetchSummary();
  }, [training, slot]);

  const { outlookUrl } = getCalendarWebLinks(
    `FifeHouse: ${training.title}`,
    slot.date,
    slot.time,
    `Training session for ${training.title}. Scheduled for ${slot.time}. Join link will be provided via Teams.`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden flex flex-col animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-teal-600 p-8 text-white text-center relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-white/20 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-black tracking-tight">Booking Confirmed!</h2>
          <p className="text-teal-100 mt-1 opacity-90">Your training spot is successfully reserved.</p>
        </div>

        <div className="p-8 space-y-6">
          {/* Training Info Card */}
          <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-white rounded-lg shadow-sm">
                <Calendar className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Session Scheduled</p>
                <p className="text-sm font-semibold text-slate-700">{training.title}</p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-xs font-medium text-slate-500 mb-4">
              <div className="bg-white p-2 rounded-lg border border-slate-100 flex flex-col">
                <span className="text-[9px] uppercase text-slate-300 font-bold">Date</span>
                <span className="text-slate-700">{new Date(slot.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="bg-white p-2 rounded-lg border border-slate-100 flex flex-col">
                <span className="text-[9px] uppercase text-slate-300 font-bold">Time</span>
                <span className="text-slate-700">{slot.time}</span>
              </div>
            </div>

            <div className="relative min-h-[80px] bg-white/50 border border-slate-100 rounded-xl p-4 text-sm text-slate-600 italic leading-relaxed">
              {isDrafting ? (
                <div className="flex items-center justify-center h-16 text-slate-400 gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Preparing overview...
                </div>
              ) : (
                <p>"{summary}"</p>
              )}
            </div>
          </div>

          {/* Sync Options */}
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Sync to your Outlook</p>
              <div className="flex flex-col gap-3">
                <a
                  href={outlookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 rounded-2xl transition shadow-lg shadow-slate-900/20 active:scale-[0.98] group"
                >
                  <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg" className="w-5 h-5" alt="Outlook" />
                  Add to Outlook Calendar
                  <ExternalLink className="w-3 h-3 opacity-30 group-hover:opacity-100 transition" />
                </a>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full text-slate-400 hover:text-slate-600 font-bold py-2 rounded-xl transition text-xs uppercase tracking-widest"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccessModal;
