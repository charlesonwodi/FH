
import React, { useState } from 'react';
import { User, Training, TimeSlot, Booking } from '../types';
import Logo from './Logo';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  Plus, 
  ArrowLeft, 
  LogOut, 
  Trash2,
  LayoutDashboard,
  AlertCircle,
  Clock,
  Pencil,
  Save,
  X,
  Filter,
  XCircle,
  Search
} from 'lucide-react';

interface AdminDashboardProps {
  user: User;
  trainings: Training[];
  slots: TimeSlot[];
  bookings: Booking[];
  onSetTrainings: (update: Training[] | ((prev: Training[]) => Training[])) => void;
  onSetSlots: (update: TimeSlot[] | ((prev: TimeSlot[]) => TimeSlot[])) => void;
  onSetBookings: (update: Booking[] | ((prev: Booking[]) => Booking[])) => void;
  onLogout: () => void;
  onSwitchView: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  user, trainings, slots, bookings, onSetTrainings, onSetSlots, onSetBookings, onLogout, onSwitchView 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'registrants' | 'courses' | 'calendar'>('overview');
  
  // Filter states for Registrants
  const [filterTrainingId, setFilterTrainingId] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('');

  // Form states
  const [newTraining, setNewTraining] = useState<Partial<Training>>({ 
    color: 'blue', 
    icon: 'Monitor',
    title: '',
    description: ''
  });
  const [formError, setFormError] = useState<string | null>(null);
  
  const [newSlot, setNewSlot] = useState<Partial<TimeSlot>>({ 
    trainer: 'IT Admin', 
    capacity: 15, 
    time: '10:00 AM' 
  });

  // Edit states
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<TimeSlot>>({});

  const addTraining = () => {
    if (!newTraining.title?.trim() || !newTraining.description?.trim()) {
      setFormError("Please provide both a title and a detailed description.");
      return;
    }

    const training: Training = {
      id: `track-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      title: newTraining.title.trim(),
      description: newTraining.description.trim(),
      topics: [],
      color: (newTraining.color as any) || 'blue',
      icon: 'Monitor'
    };

    onSetTrainings(prev => [...prev, training]);
    setNewTraining({ color: 'blue', icon: 'Monitor', title: '', description: '' });
    setFormError(null);
    alert("Training track published successfully!");
  };

  const removeTraining = (id: string) => {
    const training = trainings.find(t => t.id === id);
    if (!training) return;

    if (window.confirm(`Are you sure you want to delete "${training.title}"? This will also remove all scheduled dates and staff bookings for this course.`)) {
      onSetTrainings(prev => prev.filter(t => t.id !== id));
      onSetSlots(prev => prev.filter(s => s.trainingId !== id));
      onSetBookings(prev => prev.filter(b => b.trainingId !== id));
    }
  };

  const addSlot = () => {
    if (!newSlot.trainingId || !newSlot.date) {
      alert("Please select a course and a date.");
      return;
    }
    const slot: TimeSlot = {
      id: `slot-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      trainingId: newSlot.trainingId,
      date: newSlot.date,
      time: newSlot.time || '10:00 AM',
      trainer: newSlot.trainer || 'IT Admin',
      capacity: newSlot.capacity || 15,
      enrolledCount: 0
    };
    onSetSlots(prev => [...prev, slot]);
    alert("Session slot added! This is now visible in the Staff View.");
  };

  const startEditing = (slot: TimeSlot) => {
    setEditingSlotId(slot.id);
    setEditValues({
      date: slot.date,
      time: slot.time,
      capacity: slot.capacity
    });
  };

  const saveEdit = (id: string) => {
    onSetSlots(prev => prev.map(s => {
      if (s.id === id) {
        return { ...s, ...editValues };
      }
      return s;
    }));

    onSetBookings(prev => prev.map(b => {
      if (b.slotId === id) {
        return { 
          ...b, 
          date: editValues.date || b.date, 
          time: editValues.time || b.time 
        };
      }
      return b;
    }));

    setEditingSlotId(null);
  };

  const removeSlot = (id: string) => {
    if (window.confirm("Delete this scheduled session? Staff who have booked this slot will have their registrations cancelled.")) {
      onSetSlots(prev => prev.filter(s => s.id !== id));
      onSetBookings(prev => prev.filter(b => b.slotId !== id));
    }
  };

  // Filter Logic for Registrants
  const filteredRegistrants = bookings.filter(b => {
    const matchesTraining = filterTrainingId === 'all' || b.trainingId === filterTrainingId;
    const matchesDate = !filterDate || b.date === filterDate;
    return matchesTraining && matchesDate;
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-4">
              <Logo className="h-12 brightness-200" showText={false} />
              <div className="h-8 w-px bg-slate-700 mx-1"></div>
              <h1 className="font-black text-lg tracking-tight uppercase">
                Admin <span className="text-slate-400 font-medium italic">Portal</span>
              </h1>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={onSwitchView} 
                className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg active:scale-95 border border-slate-700"
              >
                <ArrowLeft className="w-4 h-4" />
                Staff View
              </button>
              <button 
                onClick={onLogout} 
                className="p-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row gap-8">
        <aside className="md:w-72 space-y-2">
          <div className="bg-white p-2 rounded-[2.5rem] border border-slate-200 shadow-sm">
            {[
              { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
              { id: 'registrants', icon: Users, label: 'Registrants' },
              { id: 'courses', icon: BookOpen, label: 'Manage Courses' },
              { id: 'calendar', icon: Calendar, label: 'Schedule Slots' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center gap-3 px-6 py-4 rounded-[1.5rem] text-sm font-black uppercase tracking-tight transition-all duration-300 ${
                  activeTab === item.id 
                  ? 'bg-[#004e92] text-white shadow-xl shadow-blue-200 translate-x-1' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 bg-white rounded-[3rem] border border-slate-200 shadow-2xl overflow-hidden flex flex-col">
          <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white/80 backdrop-blur sticky top-0 z-10">
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">FifeHouse Management</p>
              <h2 className="text-3xl font-black text-slate-800 tracking-tight capitalize">{activeTab}</h2>
            </div>
          </div>

          <div className="p-10 flex-1 overflow-y-auto">
            {activeTab === 'overview' && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { label: 'Total Enrolled', value: bookings.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Active Tracks', value: trainings.length, icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
                    { label: 'Open Slots', value: slots.filter(s => s.enrolledCount < s.capacity).length, icon: Calendar, color: 'text-teal-600', bg: 'bg-teal-50' },
                  ].map((stat, i) => (
                    <div key={i} className={`${stat.bg} p-8 rounded-[2.5rem] border border-white shadow-sm`}>
                      <stat.icon className={`w-10 h-10 ${stat.color} mb-6`} />
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
                      <p className="text-5xl font-black text-slate-900 mt-2 tracking-tighter">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'registrants' && (
              <div className="space-y-6">
                {/* Filter Bar */}
                <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 flex flex-wrap items-end gap-6">
                  <div className="flex-1 min-w-[200px] space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      <Filter className="w-3 h-3" />
                      Filter by Course
                    </label>
                    <select 
                      value={filterTrainingId}
                      onChange={(e) => setFilterTrainingId(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none focus:ring-4 focus:ring-blue-100"
                    >
                      <option value="all">All Training Courses</option>
                      {trainings.map(t => (
                        <option key={t.id} value={t.id}>{t.title}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex-1 min-w-[200px] space-y-2">
                    <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                      <Calendar className="w-3 h-3" />
                      Filter by Date
                    </label>
                    <input 
                      type="date"
                      value={filterDate}
                      onChange={(e) => setFilterDate(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none focus:ring-4 focus:ring-blue-100"
                    />
                  </div>

                  {(filterTrainingId !== 'all' || filterDate) && (
                    <button 
                      onClick={() => { setFilterTrainingId('all'); setFilterDate(''); }}
                      className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all shadow-sm"
                    >
                      <XCircle className="w-4 h-4" />
                      Clear Filters
                    </button>
                  )}
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-3xl border border-slate-100 shadow-sm">
                  {filteredRegistrants.length > 0 ? (
                    <table className="w-full text-left border-collapse bg-white">
                      <thead>
                        <tr className="text-xs font-black text-slate-400 uppercase tracking-widest bg-slate-50 border-b border-slate-100">
                          <th className="py-6 px-8">Staff Member</th>
                          <th className="py-6 px-6">Course</th>
                          <th className="py-6 px-6">Session Details</th>
                          <th className="py-6 px-8 text-right">Enrollment Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {filteredRegistrants.map((b) => {
                          const training = trainings.find(t => t.id === b.trainingId);
                          return (
                            <tr key={b.id} className="text-sm hover:bg-blue-50/30 transition-colors">
                              <td className="py-6 px-8">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                                    <Search className="w-4 h-4 opacity-30" />
                                  </div>
                                  <span className="font-bold text-slate-700">{b.userEmail}</span>
                                </div>
                              </td>
                              <td className="py-6 px-6">
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase border whitespace-nowrap ${
                                  training?.color === 'blue' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                                  training?.color === 'teal' ? 'bg-teal-50 text-teal-700 border-teal-100' : 
                                  'bg-purple-50 text-purple-700 border-purple-100'
                                }`}>
                                  {training?.title || 'Unknown Course'}
                                </span>
                              </td>
                              <td className="py-6 px-6">
                                <div className="flex flex-col">
                                  <span className="text-slate-700 font-bold">{b.date}</span>
                                  <span className="text-slate-400 text-xs font-medium">{b.time}</span>
                                </div>
                              </td>
                              <td className="py-6 px-8 text-right">
                                <span className="text-slate-400 font-bold text-[11px] uppercase bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                                  {new Date(b.timestamp).toLocaleDateString()}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  ) : (
                    <div className="p-24 text-center bg-white">
                      <div className="inline-block p-6 bg-slate-50 rounded-full mb-4">
                        <Users className="w-10 h-10 text-slate-200" />
                      </div>
                      <h4 className="text-slate-800 font-black text-xl tracking-tight">No matching registrants found</h4>
                      <p className="text-slate-400 text-sm font-medium mt-1">Try adjusting your filters or clear them to see all bookings.</p>
                      <button 
                        onClick={() => { setFilterTrainingId('all'); setFilterDate(''); }}
                        className="mt-6 text-blue-600 font-black text-xs uppercase tracking-widest hover:underline"
                      >
                        Clear All Filters
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'courses' && (
              <div className="space-y-12">
                <div className="bg-slate-50 p-10 rounded-[2.5rem] border-4 border-dashed border-slate-200">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-white rounded-2xl shadow-sm"><Plus className="w-6 h-6 text-blue-600" /></div>
                    <h3 className="text-xl font-black text-slate-800 tracking-tight">Create New Training Track</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Course Title</label>
                      <input 
                        placeholder="e.g. Advanced SharePoint Management" 
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none focus:ring-4 focus:ring-blue-100"
                        onChange={(e) => setNewTraining(prev => ({ ...prev, title: e.target.value }))}
                        value={newTraining.title || ''}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">UI Theme Color</label>
                      <select 
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none"
                        onChange={(e) => setNewTraining(prev => ({ ...prev, color: e.target.value as any }))}
                        value={newTraining.color}
                      >
                        <option value="blue">Blue (Standard IT)</option>
                        <option value="teal">Teal (Migration / Data)</option>
                        <option value="purple">Purple (Support / CRM)</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 space-y-2">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description (Goals & Outcomes)</label>
                      <textarea 
                        placeholder="What will staff learn in this session?" 
                        className="w-full px-6 py-4 rounded-2xl border border-slate-200 text-sm font-bold bg-white h-32 resize-none outline-none focus:ring-4 focus:ring-blue-100"
                        onChange={(e) => setNewTraining(prev => ({ ...prev, description: e.target.value }))}
                        value={newTraining.description || ''}
                      />
                    </div>

                    {formError && (
                      <div className="md:col-span-2 flex items-center gap-2 text-red-500 text-xs font-bold px-2 bg-red-50 p-4 rounded-xl border border-red-100">
                        <AlertCircle className="w-4 h-4" />
                        {formError}
                      </div>
                    )}

                    <button 
                      onClick={addTraining} 
                      className="md:col-span-2 bg-[#004e92] text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest hover:bg-blue-900 transition-all shadow-xl active:scale-95"
                    >
                      Publish Training Track
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Active Tracks ({trainings.length})</h3>
                  <div className="grid grid-cols-1 gap-4">
                    {trainings.map(t => (
                      <div key={t.id} className="flex items-center justify-between p-8 bg-white border border-slate-100 rounded-[2.5rem] hover:border-slate-300 transition-all shadow-sm group">
                        <div className="flex items-center gap-6">
                          <div className={`p-4 rounded-2xl ${
                            t.color === 'blue' ? 'bg-blue-100 text-blue-600' : 
                            t.color === 'teal' ? 'bg-teal-100 text-teal-600' : 
                            'bg-purple-100 text-purple-600'
                          }`}>
                            <BookOpen className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className="text-xl font-black text-slate-800 tracking-tight">{t.title}</h4>
                            <p className="text-[10px] text-slate-400 font-bold uppercase mt-1 tracking-widest leading-none">Track ID: {t.id}</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => removeTraining(t.id)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all border border-red-100"
                        >
                          <Trash2 className="w-4 h-4" />
                          Delete Track
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'calendar' && (
              <div className="space-y-12">
                <div className="bg-slate-50 p-10 rounded-[2.5rem] border-4 border-dashed border-slate-200">
                  <h3 className="text-xl font-black text-slate-800 tracking-tight mb-8">Schedule Session</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <select 
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-blue-100"
                      onChange={(e) => setNewSlot(prev => ({ ...prev, trainingId: e.target.value }))}
                      value={newSlot.trainingId || ''}
                    >
                      <option value="">Select Course...</option>
                      {trainings.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
                    </select>
                    <input 
                      type="date" 
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-blue-100"
                      onChange={(e) => setNewSlot(prev => ({ ...prev, date: e.target.value }))}
                      value={newSlot.date || ''}
                    />
                    <select 
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-blue-100"
                      onChange={(e) => setNewSlot(prev => ({ ...prev, time: e.target.value }))}
                      value={newSlot.time || '10:00 AM'}
                    >
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                    </select>
                    <input 
                      type="number"
                      placeholder="Capacity"
                      className="w-full px-5 py-4 rounded-2xl border border-slate-200 text-sm font-bold bg-white outline-none focus:ring-2 focus:ring-blue-100"
                      onChange={(e) => setNewSlot(prev => ({ ...prev, capacity: parseInt(e.target.value) }))}
                      value={newSlot.capacity || 15}
                    />
                    <button onClick={addSlot} className="lg:col-span-4 bg-[#004e92] text-white py-5 rounded-[1.5rem] font-black uppercase tracking-widest active:scale-95 transition-all shadow-lg hover:bg-blue-900">
                      Add to Calendar
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                   <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-2">Scheduled Sessions ({slots.length})</h3>
                   {slots.length === 0 ? (
                     <div className="p-12 text-center bg-white border border-slate-100 rounded-[2.5rem] text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                       No sessions scheduled yet.
                     </div>
                   ) : (
                     <div className="grid grid-cols-1 gap-4">
                       {slots.map(s => {
                         const training = trainings.find(t => t.id === s.trainingId);
                         const isEditing = editingSlotId === s.id;

                         return (
                           <div key={s.id} className={`flex flex-col md:flex-row items-center justify-between p-8 bg-white border ${isEditing ? 'border-[#004e92] shadow-xl ring-2 ring-blue-50' : 'border-slate-100'} rounded-[2.5rem] group hover:border-slate-200 transition-all gap-6`}>
                             {isEditing ? (
                               <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                                 <div className="space-y-1">
                                   <p className="text-[10px] font-black text-slate-400 uppercase">Date</p>
                                   <input 
                                     type="date"
                                     value={editValues.date}
                                     onChange={(e) => setEditValues({ ...editValues, date: e.target.value })}
                                     className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none"
                                   />
                                 </div>
                                 <div className="space-y-1">
                                   <p className="text-[10px] font-black text-slate-400 uppercase">Time</p>
                                   <select 
                                     value={editValues.time}
                                     onChange={(e) => setEditValues({ ...editValues, time: e.target.value })}
                                     className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none"
                                   >
                                     <option value="09:00 AM">09:00 AM</option>
                                     <option value="10:00 AM">10:00 AM</option>
                                     <option value="11:00 AM">11:00 AM</option>
                                     <option value="01:00 PM">01:00 PM</option>
                                     <option value="02:00 PM">02:00 PM</option>
                                     <option value="03:00 PM">03:00 PM</option>
                                   </select>
                                 </div>
                                 <div className="space-y-1">
                                   <p className="text-[10px] font-black text-slate-400 uppercase">Capacity</p>
                                   <input 
                                     type="number"
                                     value={editValues.capacity}
                                     onChange={(e) => setEditValues({ ...editValues, capacity: parseInt(e.target.value) })}
                                     className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold outline-none"
                                   />
                                 </div>
                               </div>
                             ) : (
                               <div className="flex-1 flex items-center gap-10">
                                 <div className="text-center min-w-[80px]">
                                   <p className="text-[10px] font-black uppercase text-slate-300 tracking-widest mb-1">Date</p>
                                   <p className="text-lg font-black text-slate-800">{s.date}</p>
                                 </div>
                                 <div className="h-10 w-px bg-slate-100 hidden md:block" />
                                 <div className="flex-1">
                                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{training?.title || 'Active Track'}</p>
                                   <div className="flex items-center gap-2 text-slate-700">
                                     <Clock className="w-4 h-4 text-slate-400" />
                                     <p className="text-lg font-black">{s.time}</p>
                                   </div>
                                 </div>
                                 <div className="h-10 w-px bg-slate-100 hidden md:block" />
                                 <div className="text-center">
                                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Enrolled</p>
                                   <p className="text-lg font-black text-slate-800">{s.enrolledCount} / {s.capacity}</p>
                                 </div>
                               </div>
                             )}

                             <div className="flex items-center gap-2">
                               {isEditing ? (
                                 <>
                                   <button 
                                     onClick={() => saveEdit(s.id)}
                                     className="p-4 bg-green-600 text-white rounded-2xl hover:bg-green-700 transition-all shadow-lg"
                                     title="Save Changes"
                                   >
                                     <Save className="w-5 h-5" />
                                   </button>
                                   <button 
                                     onClick={() => setEditingSlotId(null)}
                                     className="p-4 bg-slate-200 text-slate-600 rounded-2xl hover:bg-slate-300 transition-all"
                                     title="Cancel"
                                   >
                                     <X className="w-5 h-5" />
                                   </button>
                                 </>
                               ) : (
                                 <>
                                   <button 
                                     onClick={() => startEditing(s)}
                                     className="p-4 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-2xl transition-all"
                                     title="Edit Session"
                                   >
                                     <Pencil className="w-5 h-5" />
                                   </button>
                                   <button 
                                     onClick={() => removeSlot(s.id)}
                                     className="p-4 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                                     title="Delete Session"
                                   >
                                     <Trash2 className="w-5 h-5" />
                                   </button>
                                 </>
                               )}
                             </div>
                           </div>
                         );
                       })}
                     </div>
                   )}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
