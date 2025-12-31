
import React, { useState } from 'react';
import Logo from './Logo';
import { ShieldCheck, User, Lock, KeyRound } from 'lucide-react';

interface LoginProps {
  onLogin: (email: string) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState<'staff' | 'admin'>('staff');

  const handleStaffSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid FifeHouse email address.');
      return;
    }
    setError('');
    onLogin(email);
  };

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Specific security check as requested: login is admin
    if (adminUser === 'admin' && adminPass === 'admin') {
      setError('');
      onLogin('admin@fifehouse.org');
    } else {
      setError('Invalid Administrator Credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 font-sans">
      <div className="bg-white rounded-[3.5rem] shadow-2xl max-w-lg w-full overflow-hidden border border-slate-200">
        
        {/* Header Section */}
        <div className="p-10 text-center bg-white border-b border-slate-50">
          <div className="flex justify-center mb-6">
            <Logo className="h-32" showText={false} />
          </div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight uppercase leading-tight">
            Training <span className="text-[#004e92]">Portal</span>
          </h1>
          <p className="text-slate-500 mt-2 text-sm font-medium">Official FifeHouse IT Management</p>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-slate-50 p-2 mx-6 mt-4 rounded-3xl border border-slate-200/50">
          <button 
            onClick={() => { setActiveTab('staff'); setError(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'staff' 
              ? 'bg-white text-blue-600 shadow-md' 
              : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <User className="w-4 h-4" />
            Staff
          </button>
          <button 
            onClick={() => { setActiveTab('admin'); setError(''); }}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
              activeTab === 'admin' 
              ? 'bg-[#004e92] text-white shadow-md' 
              : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Admin
          </button>
        </div>

        {/* Form Content */}
        <div className="p-10 pt-6">
          {activeTab === 'staff' ? (
            <form onSubmit={handleStaffSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Staff Email</label>
                <div className="relative">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@fifehouse.org"
                    className="w-full pl-14 pr-6 py-5 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-[#004e92] outline-none transition bg-slate-50 font-bold text-lg"
                    required
                  />
                </div>
              </div>
              {error && <p className="text-red-500 text-xs font-bold px-1 animate-pulse">{error}</p>}
              <button
                type="submit"
                className="w-full bg-[#004e92] hover:bg-blue-900 text-white font-black py-5 rounded-2xl transition-all shadow-xl shadow-blue-900/10 active:scale-[0.98] text-lg uppercase tracking-widest"
              >
                Access Portal
              </button>
            </form>
          ) : (
            <form onSubmit={handleAdminSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Admin Username</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input
                    type="text"
                    value={adminUser}
                    onChange={(e) => setAdminUser(e.target.value)}
                    placeholder="Enter Username"
                    className="w-full pl-14 pr-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-[#004e92] outline-none transition bg-slate-50 font-bold"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Password</label>
                <div className="relative">
                  <KeyRound className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-300" />
                  <input
                    type="password"
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-14 pr-6 py-4 rounded-2xl border border-slate-200 focus:ring-4 focus:ring-blue-100 focus:border-[#004e92] outline-none transition bg-slate-50 font-bold"
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-600">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <p className="text-xs font-black uppercase tracking-tight">{error}</p>
                </div>
              )}

              <button 
                type="submit"
                className="w-full bg-slate-800 hover:bg-black text-white font-black py-5 rounded-2xl transition-all shadow-xl active:scale-[0.98] text-lg uppercase tracking-widest mt-4"
              >
                Launch Admin Panel
              </button>
            </form>
          )}
        </div>
        
        <div className="p-8 bg-slate-50 text-center border-t border-slate-100">
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.3em]">
            FifeHouse Confidential &bull; Secure Management
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
