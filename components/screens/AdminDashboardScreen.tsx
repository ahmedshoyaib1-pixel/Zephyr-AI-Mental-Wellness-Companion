
import React, { useState, useEffect } from 'react';
import { LogOut, UserCog, Ticket as TicketIcon } from 'lucide-react';
import { Ticket } from '../../types';

const TICKET_STORAGE_KEY = 'zephyr-tickets';

const AdminDashboardScreen: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  useEffect(() => {
    try {
      const storedTickets = localStorage.getItem(TICKET_STORAGE_KEY);
      if (storedTickets) {
        setTickets(JSON.parse(storedTickets));
      }
    } catch (error) {
      console.error("Failed to load tickets from localStorage", error);
    }
  }, []);

  const handleResolveTicket = (ticketId: string) => {
    const updatedTickets = tickets.map(ticket =>
      ticket.id === ticketId ? { ...ticket, status: 'resolved' } : ticket
    );
    setTickets(updatedTickets);
    localStorage.setItem(TICKET_STORAGE_KEY, JSON.stringify(updatedTickets));
  };
  
  const openTicketsCount = tickets.filter(t => t.status === 'open').length;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <UserCog size={32} className="text-slate-700" />
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center space-x-2 bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors"
          aria-label="Log out"
          title="Log out"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
      
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="flex items-center space-x-3 mb-4">
            <TicketIcon className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold text-slate-800">
                User Support Tickets
                {openTicketsCount > 0 && (
                    <span className="ml-2 text-sm font-bold text-white bg-red-500 rounded-full px-2 py-0.5">{openTicketsCount}</span>
                )}
            </h2>
        </div>
        
        {tickets.length === 0 ? (
          <p className="text-slate-500 text-center py-4">No support tickets have been submitted yet.</p>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
            {tickets.sort((a,b) => a.status > b.status ? 1 : -1).map(ticket => (
              <div key={ticket.id} className="p-4 rounded-lg border border-slate-200 bg-slate-50">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                          ticket.status === 'open' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                      </span>
                      <h3 className="font-bold text-slate-800">{ticket.subject}</h3>
                    </div>
                    <p className="text-sm text-slate-600 mt-2">{ticket.description}</p>
                    <p className="text-xs text-slate-400 mt-2">Submitted: {new Date(ticket.submittedAt).toLocaleString()}</p>
                  </div>
                  {ticket.status === 'open' && (
                    <button 
                      onClick={() => handleResolveTicket(ticket.id)}
                      className="text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-md transition-colors"
                    >
                      Mark as Resolved
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardScreen;