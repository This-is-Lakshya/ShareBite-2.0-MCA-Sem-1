import { LayoutDashboard, FileText, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

type View = 'dashboard' | 'requests' | 'profile';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function Sidebar({ currentView, onViewChange }: SidebarProps) {
  const navigate = useNavigate();
  
  const handleLogout = () => {
    // Clear localStorage
    localStorage.removeItem('userType');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('organizationName');
    localStorage.removeItem('userName');
    
    // Redirect to home
    navigate('/');
  };

  const menuItems = [
    { id: 'dashboard' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'requests' as View, label: 'New Requests', icon: FileText },
    { id: 'profile' as View, label: 'Profile', icon: User },
  ];

  return (
    <div className="w-64 h-full bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 hidden lg:block">
        <h1 className="text-2xl bg-gradient-to-r from-[#ff5f3f] to-[#fda600] bg-clip-text text-transparent">
          ShareBite
        </h1>
        <p className="text-sm text-gray-500 mt-1">NGO Dashboard</p>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 p-4 pt-6 lg:pt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}