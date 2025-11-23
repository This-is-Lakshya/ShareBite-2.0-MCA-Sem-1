import { useState } from 'react';
import { Bell } from 'lucide-react';

const notifications = [
  { id: 1, message: 'New food donation request from Rajesh Kumar', time: '5 min ago', unread: true },
  { id: 2, message: 'Priya Sharma accepted your contact request', time: '1 hour ago', unread: true },
  { id: 3, message: 'New message from Amit Patel', time: '2 hours ago', unread: false },
  { id: 4, message: 'You accepted a request from Sarah Johnson', time: '1 day ago', unread: false },
];

export function NotificationPanel() {
  const [isOpen, setIsOpen] = useState(false);
  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="relative flex justify-end">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
      >
        <Bell className="w-6 h-6 text-gray-700" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-5 h-5 bg-gradient-to-r from-[#ff5f3f] to-[#fda600] rounded-full text-white text-xs flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute top-12 right-0 w-80 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-gray-900">Notifications</h3>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                  notification.unread ? 'bg-orange-50' : ''
                }`}
              >
                <p className="text-sm text-gray-900">{notification.message}</p>
                <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
              </div>
            ))}
          </div>
          <div className="p-3 text-center border-t border-gray-200">
            <button className="text-sm text-[#ff6e32] hover:underline">
              View all notifications
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
