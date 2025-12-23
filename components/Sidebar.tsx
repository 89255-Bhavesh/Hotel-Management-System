
import React from 'react';
import { 
  LayoutDashboard, 
  BedDouble, 
  Users, 
  CalendarCheck, 
  CreditCard, 
  Settings, 
  LogOut,
  Sparkles
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  role: UserRole;
  activeView: string;
  onSetView: (view: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeView, onSetView, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: 'rooms', label: 'Rooms', icon: BedDouble, roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: 'bookings', label: 'Bookings', icon: CalendarCheck, roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: 'staff', label: 'Staff Mgmt', icon: Users, roles: [UserRole.ADMIN] },
    { id: 'billing', label: 'Billing', icon: CreditCard, roles: [UserRole.ADMIN, UserRole.STAFF] },
    { id: 'ai-insights', label: 'AI Insights', icon: Sparkles, roles: [UserRole.ADMIN] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: [UserRole.ADMIN] },
  ];

  const filteredItems = menuItems.filter(item => item.roles.includes(role));

  return (
    <div className="w-64 h-screen bg-slate-900 text-slate-300 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6">
        <h1 className="text-xl font-bold text-white flex items-center gap-2">
          <BedDouble className="text-indigo-400" /> GrandHorizon
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {filteredItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSetView(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              activeView === item.id 
                ? 'bg-indigo-600 text-white' 
                : 'hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500/10 hover:text-red-400 transition-colors"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
