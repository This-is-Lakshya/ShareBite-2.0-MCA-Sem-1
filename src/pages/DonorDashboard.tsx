import { useState } from 'react';
import { Sidebar } from '../components/donor/Sidebar';
import { Dashboard } from '../components/donor/Dashboard';
import { RaiseRequest } from '../components/donor/RaiseRequest';
import { Profile } from '../components/donor/Profile';
import { Menu, X } from 'lucide-react';

type View = 'dashboard' | 'raise' | 'profile';

export function DonorDashboard() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <div className="flex h-screen bg-white overflow-hidden">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <button
          onClick={() => setShowSidebar(!showSidebar)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          {showSidebar ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        <h1 className="text-xl bg-gradient-to-r from-[#ff5f3f] to-[#fda600] bg-clip-text text-transparent">
          ShareBite Donor
        </h1>
        <div className="w-10"></div>
      </div>

      {/* Sidebar - Desktop always visible, Mobile overlay */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 
        transform transition-transform duration-300 ease-in-out
        ${showSidebar ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <Sidebar 
          currentView={currentView} 
          onViewChange={(view) => {
            setCurrentView(view);
            setShowSidebar(false);
          }} 
        />
      </div>

      {/* Overlay for mobile sidebar */}
      {showSidebar && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setShowSidebar(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden pt-14 lg:pt-0">
        {/* Middle Content - Scrollable */}
        <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6">
          {currentView === 'dashboard' && <Dashboard />}
          {currentView === 'raise' && <RaiseRequest />}
          {currentView === 'profile' && <Profile />}
        </div>
      </div>
    </div>
  );
}
