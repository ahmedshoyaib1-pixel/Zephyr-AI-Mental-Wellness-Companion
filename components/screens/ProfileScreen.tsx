import React, { useState, useEffect, useMemo } from 'react';
import { LogOut, User, BarChart2, Calendar, Edit, Star, Ticket as TicketIcon, MessageSquare, Check, X, Camera, Cake } from 'lucide-react';
import { MoodEntry, TherapistAppointment, Ticket, ChatMessage } from '../../types';

const MOOD_HISTORY_KEY = 'zephyr-mood-history';
const APPOINTMENTS_STORAGE_KEY = 'zephyr-appointments';
const TICKET_STORAGE_KEY = 'zephyr-tickets';
const CHAT_HISTORY_KEY = 'zephyr-chat-history';
const USER_NAME_KEY = 'zephyr-user-name';
const USER_AVATAR_KEY = 'zephyr-user-avatar';
const USER_DOB_KEY = 'zephyr-user-dob';


const ProfileScreen: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [moodEntries, setMoodEntries] = useState<MoodEntry[]>([]);
  const [appointments, setAppointments] = useState<TherapistAppointment[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  
  const [userName, setUserName] = useState('Alex Johnson');
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState('');
  
  const [avatarUrl, setAvatarUrl] = useState('https://i.pravatar.cc/150?u=alex');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [isEditingDob, setIsEditingDob] = useState(false);
  const [tempDob, setTempDob] = useState('');
  
  useEffect(() => {
    try {
      const storedMoods = localStorage.getItem(MOOD_HISTORY_KEY);
      setMoodEntries(storedMoods ? JSON.parse(storedMoods) : []);

      const storedAppointments = localStorage.getItem(APPOINTMENTS_STORAGE_KEY);
      setAppointments(storedAppointments ? JSON.parse(storedAppointments) : []);
      
      const storedTickets = localStorage.getItem(TICKET_STORAGE_KEY);
      setTickets(storedTickets ? JSON.parse(storedTickets) : []);

      const storedChat = localStorage.getItem(CHAT_HISTORY_KEY);
      setChatHistory(storedChat ? JSON.parse(storedChat) : []);
      
      const storedName = localStorage.getItem(USER_NAME_KEY);
      setUserName(storedName || 'Alex Johnson');
      
      const storedAvatar = localStorage.getItem(USER_AVATAR_KEY);
      setAvatarUrl(storedAvatar || 'https://i.pravatar.cc/150?u=alex');

      const storedDob = localStorage.getItem(USER_DOB_KEY);
      setDateOfBirth(storedDob || '');

    // FIX: Explicitly type the catch clause variable to 'any'.
    // This resolves "Cannot find name 'error'" in strict TypeScript configurations where the variable defaults to 'unknown'.
    // This likely caused a parser failure, leading to the subsequent cascade of "Cannot find name" errors for other variables.
    } catch (error: any) {
      console.error("Failed to load user data from localStorage", error);
    }
  }, []);

  const chatSessionsByDate = useMemo(() => {
    const sessions: { [key: string]: ChatMessage[] } = {};
    chatHistory.forEach(message => {
      if (message.id === '1') return; 
      
      const timestamp = parseInt(message.id.split('-')[0], 10);
      if (isNaN(timestamp)) {
        return;
      }
      
      const date = new Date(timestamp).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      if (!sessions[date]) {
        sessions[date] = [];
      }
      sessions[date].push(message);
    });
    return sessions;
  }, [chatHistory]);

  const handleEditName = () => {
    setTempName(userName);
    setIsEditingName(true);
  };

  const handleSaveName = () => {
    if (tempName.trim()) {
      const newName = tempName.trim();
      setUserName(newName);
      localStorage.setItem(USER_NAME_KEY, newName);
    }
    setIsEditingName(false);
  };

  const handleCancelEditName = () => {
    setIsEditingName(false);
  };

  const handleChangeAvatar = () => {
    const newAvatarSeed = `user-${Date.now()}`;
    const newAvatarUrl = `https://i.pravatar.cc/150?u=${newAvatarSeed}`;
    setAvatarUrl(newAvatarUrl);
    localStorage.setItem(USER_AVATAR_KEY, newAvatarUrl);
  };

  const handleEditDob = () => {
    setTempDob(dateOfBirth);
    setIsEditingDob(true);
  };
  
  const handleSaveDob = () => {
    setDateOfBirth(tempDob);
    localStorage.setItem(USER_DOB_KEY, tempDob);
    setIsEditingDob(false);
  };

  const handleCancelEditDob = () => {
    setIsEditingDob(false);
  };
  
  const formatDob = (dob: string) => {
    if (!dob) return "Not set";
    const date = new Date(dob);
    // Adjust for timezone offset
    const userTimezoneOffset = date.getTimezoneOffset() * 60000;
    const adjustedDate = new Date(date.getTime() + userTimezoneOffset);
    return adjustedDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center space-x-4">
        <div className="relative group">
          <img
            src={avatarUrl}
            alt="User Avatar"
            className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
          />
          <button
            onClick={handleChangeAvatar}
            className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 flex items-center justify-center rounded-full transition-opacity cursor-pointer"
            aria-label="Change profile picture"
          >
            <Camera size={24} className="text-white opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </div>
        <div>
          {isEditingName ? (
            <div className="flex items-center gap-2">
              <input 
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="text-3xl font-bold text-slate-900 bg-slate-100 border border-slate-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && handleSaveName()}
              />
              <button onClick={handleSaveName} className="p-2 text-green-600 bg-green-100 rounded-full hover:bg-green-200 transition-colors" aria-label="Save name">
                <Check size={20} />
              </button>
              <button onClick={handleCancelEditName} className="p-2 text-red-600 bg-red-100 rounded-full hover:bg-red-200 transition-colors" aria-label="Cancel edit">
                <X size={20} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-slate-900">{userName}</h1>
              <button onClick={handleEditName} className="p-2 text-slate-500 hover:bg-slate-200 rounded-full transition-colors" aria-label="Edit name">
                <Edit size={18} />
              </button>
            </div>
          )}
          <p className="text-slate-500">alex.j@example.com</p>
           {isEditingDob ? (
            <div className="flex items-center gap-2 mt-2">
              <input 
                type="date"
                value={tempDob}
                onChange={(e) => setTempDob(e.target.value)}
                className="text-slate-600 bg-slate-100 border border-slate-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button onClick={handleSaveDob} className="p-1 text-green-600 bg-green-100 rounded-full hover:bg-green-200 transition-colors" aria-label="Save date of birth">
                <Check size={16} />
              </button>
              <button onClick={handleCancelEditDob} className="p-1 text-red-600 bg-red-100 rounded-full hover:bg-red-200 transition-colors" aria-label="Cancel edit">
                <X size={16} />
              </button>
            </div>
           ) : (
            <div className="flex items-center gap-3 mt-2 text-slate-600">
              <Cake size={16} />
              <span className="text-sm">{formatDob(dateOfBirth)}</span>
              <button onClick={handleEditDob} className="p-1 text-slate-500 hover:bg-slate-200 rounded-full transition-colors" aria-label="Edit date of birth">
                <Edit size={14} />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-green-100 text-green-600 p-3 rounded-lg"><BarChart2 size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Moods Logged</p>
            <p className="text-2xl font-bold text-slate-800">{moodEntries.length}</p>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-lg"><Calendar size={24} /></div>
          <div>
            <p className="text-sm text-slate-500">Appointments</p>
            <p className="text-2xl font-bold text-slate-800">{appointments.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center">
            <div>
                <h2 className="text-xl font-semibold text-slate-800 mb-2 flex items-center"><Star size={20} className="mr-2 text-yellow-500" /> Membership Status</h2>
                <p className="text-slate-600">You are on the <span className="font-bold text-blue-600">Premium Plan</span>.</p>
            </div>
            <button className="font-semibold text-blue-600 hover:underline text-sm">Manage Subscription</button>
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center"><TicketIcon size={20} className="mr-2 text-slate-600" /> Your Support Tickets</h2>
        {tickets.length > 0 ? (
          <ul className="space-y-3 max-h-48 overflow-y-auto pr-2">
            {tickets.map((ticket) => (
              <li key={ticket.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                <p className="text-sm text-slate-700 font-medium">{ticket.subject}</p>
                <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                  ticket.status === 'open' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                }`}>
                  {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500 text-center py-4">You haven't submitted any support tickets.</p>
        )}
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-xl font-semibold text-slate-800 mb-4 flex items-center"><MessageSquare size={20} className="mr-2 text-slate-600" /> Chat History</h2>
        {Object.keys(chatSessionsByDate).length > 0 ? (
          <ul className="space-y-3 max-h-48 overflow-y-auto pr-2">
            {Object.keys(chatSessionsByDate).map((date) => (
               <li key={date} className="p-3 bg-slate-50 rounded-lg">
                <p className="font-semibold text-slate-800">{date}</p>
                <p className="text-sm text-slate-500 mt-1">{chatSessionsByDate[date].length} messages exchanged.</p>
                <button className="text-sm font-semibold text-blue-600 hover:underline mt-2">View Session</button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500 text-center py-4">No chat history found.</p>
        )}
      </div>

      <div>
        <button
          onClick={onLogout}
          className="w-full flex justify-center items-center space-x-2 bg-slate-200 text-slate-700 font-semibold py-3 rounded-lg hover:bg-slate-300 transition-colors"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileScreen;