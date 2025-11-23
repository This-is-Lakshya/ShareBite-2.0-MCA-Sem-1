import { useState } from 'react';
import { Send, ArrowLeft, Search, X } from 'lucide-react';
import { Input } from '../ui/input';

interface Contact {
  id: number;
  name: string;
  lastMessage: string;
  time: string;
  unread: number;
  avatar: string;
}

interface Message {
  id: number;
  text: string;
  sender: 'me' | 'them';
  time: string;
}

interface ChatInterfaceProps {
  onClose?: () => void;
}

const contacts: Contact[] = [
  { id: 1, name: 'Rajesh Kumar', lastMessage: 'Thank you for accepting!', time: '10:30 AM', unread: 2, avatar: 'RK' },
  { id: 2, name: 'Priya Sharma', lastMessage: 'When can you collect the food?', time: 'Yesterday', unread: 0, avatar: 'PS' },
  { id: 3, name: 'Amit Patel', lastMessage: 'I have 100 packets ready', time: '2 days ago', unread: 1, avatar: 'AP' },
];

const mockMessages: Message[] = [
  { id: 1, text: 'Hi, I have surplus food to donate', sender: 'them', time: '10:20 AM' },
  { id: 2, text: 'Hello! Thank you for reaching out. What type of food is it?', sender: 'me', time: '10:22 AM' },
  { id: 3, text: 'It\'s cooked rice and vegetables, about 50 kg', sender: 'them', time: '10:25 AM' },
  { id: 4, text: 'Great! We can accept it. What\'s your location?', sender: 'me', time: '10:27 AM' },
  { id: 5, text: 'Connaught Place, Delhi', sender: 'them', time: '10:28 AM' },
  { id: 6, text: 'Thank you for accepting!', sender: 'them', time: '10:30 AM' },
];

export function ChatInterface({ onClose }: ChatInterfaceProps) {
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          text: newMessage,
          sender: 'me',
          time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      setNewMessage('');
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full w-full border-l border-gray-200 flex flex-col bg-white">
      {!selectedContact ? (
        <>
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg text-gray-900">Messages</h3>
              {onClose && (
                <button onClick={onClose} className="lg:hidden p-1 hover:bg-gray-100 rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredContacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => setSelectedContact(contact)}
                className="w-full p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center text-white flex-shrink-0">
                    {contact.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-sm text-gray-900 truncate">{contact.name}</p>
                      <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{contact.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500 truncate">{contact.lastMessage}</p>
                      {contact.unread > 0 && (
                        <span className="ml-2 px-2 py-0.5 bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white text-xs rounded-full flex-shrink-0">
                          {contact.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="p-4 border-b border-gray-200 flex items-center gap-3">
            <button onClick={() => setSelectedContact(null)} className="p-1 hover:bg-gray-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#ff5f3f] to-[#fda600] flex items-center justify-center text-white">
              {selectedContact.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm text-gray-900 truncate">{selectedContact.name}</h3>
              <p className="text-xs text-gray-500">Online</p>
            </div>
            {onClose && (
              <button onClick={onClose} className="lg:hidden p-1 hover:bg-gray-100 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] sm:max-w-[70%] rounded-lg px-4 py-2 ${
                  message.sender === 'me'
                    ? 'bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white'
                    : 'bg-gray-100 text-gray-900'
                }`}>
                  <p className="text-sm break-words">{message.text}</p>
                  <p className={`text-xs mt-1 ${message.sender === 'me' ? 'text-white/80' : 'text-gray-500'}`}>
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <button
                onClick={handleSendMessage}
                className="p-2 bg-gradient-to-r from-[#ff5f3f] to-[#fda600] text-white rounded-lg hover:opacity-90 transition-opacity flex-shrink-0"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
