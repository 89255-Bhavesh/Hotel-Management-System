
import React, { useState, useEffect } from 'react';
import { UserRole, User } from './types';
import { MOCK_USERS, MOCK_ROOMS } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RoomList from './components/RoomList';
import GuestPortal from './components/GuestPortal';
// Added BedDouble to the imports to fix the "Cannot find name 'BedDouble'" error
import { LogIn, Hotel, Sparkles, BrainCircuit, BedDouble } from 'lucide-react';
import { getBusinessInsights } from './services/geminiService';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeView, setActiveView] = useState('dashboard');
  const [aiInsight, setAiInsight] = useState<string>('');
  const [isLoadingInsight, setIsLoadingInsight] = useState(false);

  // Auto-login for demo purposes
  useEffect(() => {
    // Default to Guest view on start
    // In real app, this would be handled by auth state
  }, []);

  const handleLogin = (role: UserRole) => {
    const user = MOCK_USERS.find(u => u.role === role);
    if (user) {
      setCurrentUser(user);
      setActiveView(role === UserRole.GUEST ? 'guest-home' : 'dashboard');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveView('login');
  };

  const fetchInsights = async () => {
    setIsLoadingInsight(true);
    const stats = {
      occupancy: 78,
      revPAR: 144,
      cancelledBookings: 5,
      trendingType: 'Suites'
    };
    const response = await getBusinessInsights(stats);
    setAiInsight(response);
    setIsLoadingInsight(false);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] translate-x-1/2 translate-y-1/2"></div>
        
        <div className="bg-slate-900 w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-800 relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-2xl mb-4 text-white">
              <Hotel size={40} />
            </div>
            <h1 className="text-3xl font-bold text-white">GrandHorizon</h1>
            <p className="text-slate-400 mt-2">Hospitality Management System</p>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest text-center mb-6">Select Access Mode</p>
            
            <button 
              onClick={() => handleLogin(UserRole.ADMIN)}
              className="w-full flex items-center justify-between bg-slate-800 border border-slate-700 p-4 rounded-2xl hover:bg-slate-700 hover:border-indigo-500 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-slate-900 p-2 rounded-lg text-indigo-400 group-hover:text-indigo-300">
                  <BrainCircuit size={24} />
                </div>
                <div className="text-left">
                  <p className="text-white font-bold">Admin Portal</p>
                  <p className="text-slate-400 text-sm">Revenue & Management</p>
                </div>
              </div>
              <LogIn className="text-slate-600 group-hover:text-indigo-400" size={20} />
            </button>

            <button 
              onClick={() => handleLogin(UserRole.STAFF)}
              className="w-full flex items-center justify-between bg-slate-800 border border-slate-700 p-4 rounded-2xl hover:bg-slate-700 hover:border-emerald-500 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="bg-slate-900 p-2 rounded-lg text-emerald-400 group-hover:text-emerald-300">
                  <Sparkles size={24} />
                </div>
                <div className="text-left">
                  <p className="text-white font-bold">Reception Desk</p>
                  <p className="text-slate-400 text-sm">Check-in & Operations</p>
                </div>
              </div>
              <LogIn className="text-slate-600 group-hover:text-emerald-400" size={20} />
            </button>

            <button 
              onClick={() => handleLogin(UserRole.GUEST)}
              className="w-full flex items-center justify-between bg-indigo-600 p-4 rounded-2xl hover:bg-indigo-700 transition-all group shadow-lg shadow-indigo-600/20"
            >
              <div className="flex items-center gap-4">
                <div className="bg-white/20 p-2 rounded-lg text-white">
                  <Hotel size={24} />
                </div>
                <div className="text-left">
                  <p className="text-white font-bold">Guest Experience</p>
                  <p className="text-indigo-100 text-sm">Bookings & Concierge</p>
                </div>
              </div>
              <LogIn className="text-white" size={20} />
            </button>
          </div>
          
          <p className="text-center text-slate-500 text-xs mt-10">
            &copy; 2024 Horizon Hospitality Group. All rights reserved.
          </p>
        </div>
      </div>
    );
  }

  // Render view content based on role and active view
  const renderContent = () => {
    if (currentUser.role === UserRole.GUEST) {
      return <GuestPortal />;
    }

    switch (activeView) {
      case 'dashboard': return <Dashboard />;
      case 'rooms': return <RoomList rooms={MOCK_ROOMS} />;
      case 'ai-insights':
        return (
          <div className="max-w-4xl space-y-6">
            <div className="bg-indigo-600 p-8 rounded-2xl text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
                  <Sparkles size={24} /> Smart Business Insights
                </h2>
                <p className="text-indigo-100 mb-6">Powered by Gemini AI to optimize your hotel's performance.</p>
                <button 
                  onClick={fetchInsights}
                  disabled={isLoadingInsight}
                  className="bg-white text-indigo-600 px-6 py-3 rounded-xl font-bold hover:bg-slate-100 transition-colors disabled:opacity-50"
                >
                  {isLoadingInsight ? 'Analyzing...' : 'Generate New Insight'}
                </button>
              </div>
              <Sparkles size={120} className="absolute -right-8 -bottom-8 opacity-10" />
            </div>

            {aiInsight && (
              <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                <div className="flex gap-4 items-start">
                  <div className="bg-indigo-100 p-3 rounded-xl text-indigo-600">
                    <BrainCircuit size={24} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-bold text-xl">AI Analysis Result</h3>
                    <p className="text-slate-600 leading-relaxed text-lg italic">"{aiInsight}"</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      default: return <div className="p-12 text-center text-slate-400">View under development: {activeView}</div>;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      {currentUser.role !== UserRole.GUEST && (
        <Sidebar 
          role={currentUser.role} 
          activeView={activeView} 
          onSetView={setActiveView} 
          onLogout={handleLogout} 
        />
      )}

      <main className={`flex-1 transition-all ${currentUser.role !== UserRole.GUEST ? 'ml-64' : ''}`}>
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-4">
            {currentUser.role === UserRole.GUEST && (
               <div className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <BedDouble className="text-indigo-600" /> GrandHorizon
              </div>
            )}
            {currentUser.role !== UserRole.GUEST && (
               <h2 className="text-lg font-semibold capitalize text-slate-700">{activeView.replace('-', ' ')}</h2>
            )}
          </div>

          <div className="flex items-center gap-4">
            {currentUser.role === UserRole.GUEST && (
              <nav className="hidden md:flex gap-6 mr-6">
                <button className="text-slate-600 hover:text-indigo-600 font-medium">Home</button>
                <button className="text-slate-600 hover:text-indigo-600 font-medium">Rooms</button>
                <button className="text-slate-600 hover:text-indigo-600 font-medium">Offers</button>
                <button className="text-slate-600 hover:text-indigo-600 font-medium">My Bookings</button>
              </nav>
            )}
            
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold leading-tight">{currentUser.name}</p>
                <p className="text-xs text-slate-500 uppercase">{currentUser.role}</p>
              </div>
              <img src={currentUser.avatar} alt="Avatar" className="w-10 h-10 rounded-xl object-cover ring-2 ring-indigo-50" />
              {currentUser.role === UserRole.GUEST && (
                 <button 
                  onClick={handleLogout}
                  className="ml-2 p-2 text-slate-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogIn size={20} />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;
