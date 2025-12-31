
import React, { useState, useEffect } from 'react';
import { User, Booking, Training, TimeSlot } from './types';
import { TRAININGS as INITIAL_TRAININGS, INITIAL_SLOTS } from './constants';
import Login from './components/Login';
import Logo from './components/Logo';
import TrainingCard from './components/TrainingCard';
import CalendarView from './components/CalendarView';
import MyBookings from './components/MyBookings';
import AIAssistant from './components/AIAssistant';
import AdminDashboard from './components/AdminDashboard';
import BookingSuccessModal from './components/BookingSuccessModal';
import { LogOut, Calendar, GraduationCap, ArrowRight, Share2, Check, Settings, Layout } from 'lucide-react';

const ADMIN_EMAIL = 'admin@fifehouse.org';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [view, setView] = useState<'staff' | 'admin'>('staff');
  
  const [trainings, setTrainings] = useState<Training[]>(() => {
    const saved = localStorage.getItem('fifehouse_trainings');
    return saved ? JSON.parse(saved) : INITIAL_TRAININGS;
  });
  
  const [slots, setSlots] = useState<TimeSlot[]>(() => {
    const saved = localStorage.getItem('fifehouse_slots');
    return saved ? JSON.parse(saved) : INITIAL_SLOTS;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('fifehouse_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [selectedTraining, setSelectedTraining] = useState<Training | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [recentBooking, setRecentBooking] = useState<{ training: Training, slot: TimeSlot } | null>(null);

  useEffect(() => {
    const savedEmail = localStorage.getItem('fifehouse_user_email');
    if (savedEmail) {
      setUser({ email: savedEmail, isAdmin: savedEmail.toLowerCase() === ADMIN_EMAIL });
    }

    const handleHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const training = trainings.find(t => t.id === hash);
        if (training) setSelectedTraining(training);
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    setIsInitializing(false);

    return () => window.removeEventListener('hashchange', handleHash);
  }, [trainings]);

  useEffect(() => {
    if (user) localStorage.setItem('fifehouse_user_email', user.email);
    else localStorage.removeItem('fifehouse_user_email');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('fifehouse_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('fifehouse_trainings', JSON.stringify(trainings));
  }, [trainings]);

  useEffect(() => {
    localStorage.setItem('fifehouse_slots', JSON.stringify(slots));
  }, [slots]);

  const handleLogin = (email: string) => {
    const isAdmin = email.toLowerCase() === ADMIN_EMAIL;
    setUser({ email, isAdmin });
    if (isAdmin) setView('admin');
    else setView('staff');
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedTraining(null);
    setView('staff');
  };

  const handleBook = (slot: TimeSlot) => {
    if (!user || !selectedTraining) return;

    if (bookings.some(b => b.slotId === slot.id && b.userEmail === user.email)) {
      alert("You've already booked this session!");
      return;
    }

    const newBooking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      userEmail: user.email,
      trainingId: selectedTraining.id,
      slotId: slot.id,
      date: slot.date,
      time: slot.time,
      timestamp: Date.now()
    };

    setBookings(prev => [...prev, newBooking]);
    setSlots(prev => prev.map(s => s.id === slot.id ? { ...s, enrolledCount: s.enrolledCount + 1 } : s));
    setRecentBooking({ training: selectedTraining, slot });
  };

  const handleCancel = (id: string) => {
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      setSlots(prev => prev.map(s => s.id === booking.slotId ? { ...s, enrolledCount: Math.max(0, s.enrolledCount - 1) } : s));
    }
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const copyModuleLink = (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    navigator.clipboard.writeText(url);
    setCopySuccess(id);
    setTimeout(() => setCopySuccess(null), 2000);
  };

  if (isInitializing) return <div className="min-h-screen flex items-center justify-center bg-slate-50"><div className="animate-pulse text-slate-400 font-bold tracking-widest uppercase text-xs">FifeHouse IT...</div></div>;

  if (!user) return <Login onLogin={handleLogin} />;

  if (user.isAdmin && view === 'admin') {
    return (
      <AdminDashboard 
        user={user} 
        trainings={trainings} 
        slots={slots} 
        bookings={bookings}
        onSetTrainings={setTrainings}
        onSetSlots={setSlots}
        onSetBookings={setBookings}
        onLogout={handleLogout}
        onSwitchView={() => setView('staff')}
      />
    );
  }

  const userBookings = bookings.filter(b => b.userEmail === user.email);
  const bookedSlotIds = userBookings.map(b => b.slotId);

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans selection:bg-blue-100 selection:text-blue-900">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-4">
              <a href="#" onClick={() => setSelectedTraining(null)}>
                <Logo className="h-14" showText={false} />
              </a>
              <div className="h-8 w-px bg-slate-200 mx-1"></div>
              <h1 className="font-black text-lg text-[#004e92] tracking-tight uppercase">
                IT Training <span className="text-slate-400 font-medium">Portal</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-3">
              {user.isAdmin && (
                <button 
                  onClick={() => setView('admin')}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition shadow-lg active:scale-95"
                >
                  <Settings className="w-4 h-4" />
                  Admin Dashboard
                </button>
              )}
              <div className="hidden md:block text-right">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mb-1">Signed in as</p>
                <p className="text-sm font-bold text-slate-700">{user.email}</p>
              </div>
              <button onClick={handleLogout} className="p-2.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all border border-transparent hover:border-red-100">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 text-[#004e92] rounded-full text-xs font-black uppercase tracking-widest mb-2">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            Live Staff Portal
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-800 tracking-tight leading-tight">Empowering FifeHouse Through Technology</h2>
          <p className="text-slate-500 text-lg md:text-xl font-medium leading-relaxed">
            Enhance your workflow with expert-led sessions. Select a module below to view available session dates.
          </p>
        </section>

        <section>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Available Tracks</h3>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainings.map(t => (
              <div key={t.id} className="relative group">
                <TrainingCard training={t} isActive={selectedTraining?.id === t.id} onSelect={setSelectedTraining} />
                <button onClick={(e) => { e.stopPropagation(); copyModuleLink(t.id); }} className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur shadow-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white text-slate-400 hover:text-blue-600 border border-slate-100">
                  {copySuccess === t.id ? <Check className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4" />}
                </button>
              </div>
            ))}
          </div>
        </section>

        {selectedTraining ? (
          <section id="calendar" className="animate-in fade-in slide-in-from-top-6 duration-700">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-teal-600 rounded-xl text-white shadow-lg shadow-teal-200">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">Schedule Your Session</h3>
              </div>
              <div className="bg-white px-6 py-2 rounded-2xl border border-slate-200 shadow-sm font-bold text-slate-700">
                {selectedTraining.title}
              </div>
            </div>
            <CalendarView selectedTraining={selectedTraining} onBook={handleBook} bookedSlots={bookedSlotIds} availableSlots={slots} />
          </section>
        ) : (
          <div className="bg-slate-50 border-4 border-dashed border-slate-200 rounded-[3rem] py-24 text-center flex flex-col items-center group">
            <div className="p-6 bg-white rounded-3xl shadow-sm mb-6 transition-transform group-hover:scale-110 duration-500">
              <ArrowRight className="w-10 h-10 text-slate-300" />
            </div>
            <h4 className="text-slate-400 font-black text-xl tracking-tight">Select a training track above to see dates</h4>
          </div>
        )}

        <section className="pt-12 border-t border-slate-200">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2.5 bg-purple-600 rounded-xl text-white shadow-lg shadow-purple-200">
              <Layout className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-slate-800 tracking-tight">My Booked Sessions</h3>
          </div>
          <MyBookings bookings={userBookings} trainings={trainings} onCancel={handleCancel} />
        </section>
      </main>

      <AIAssistant />

      {recentBooking && user && (
        <BookingSuccessModal training={recentBooking.training} slot={recentBooking.slot} userEmail={user.email} onClose={() => setRecentBooking(null)} />
      )}
    </div>
  );
};

export default App;
