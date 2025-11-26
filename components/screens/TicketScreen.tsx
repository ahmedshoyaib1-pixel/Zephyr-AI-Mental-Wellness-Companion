
import React, { useState } from 'react';
import { LifeBuoy, Send } from 'lucide-react';
import { Ticket } from '../../types';

const TICKET_STORAGE_KEY = 'zephyr-tickets';

const TicketScreen: React.FC = () => {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim() === '' || description.trim() === '') {
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(false);

    const newTicket: Ticket = {
      id: Date.now().toString(),
      subject,
      description,
      status: 'open',
      submittedAt: new Date().toISOString(),
    };

    setTimeout(() => {
      try {
        const existingTickets = JSON.parse(localStorage.getItem(TICKET_STORAGE_KEY) || '[]');
        const updatedTickets = [...existingTickets, newTicket];
        localStorage.setItem(TICKET_STORAGE_KEY, JSON.stringify(updatedTickets));
        
        setSubject('');
        setDescription('');
        setSubmitSuccess(true);
      } catch (error) {
        console.error("Failed to save ticket to localStorage", error);
      } finally {
        setIsSubmitting(false);
      }
    }, 1000); // Simulate network delay
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Submit a Ticket</h1>
        <p className="text-slate-500 mt-1">Report an issue or provide feedback. We're here to help.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex items-center space-x-3 mb-4">
            <LifeBuoy className="text-blue-600" size={24} />
            <h2 className="text-lg font-semibold text-slate-800">New Support Ticket</h2>
          </div>
          
          {submitSuccess && (
              <div className="p-3 bg-green-100 text-green-800 border border-green-200 rounded-lg text-sm">
                  Your ticket has been submitted successfully! Our team will review it shortly.
              </div>
          )}

          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="e.g., Issue with chat history"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">
              Description
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={5}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Please describe the issue in detail..."
            ></textarea>
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? (
                <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
              ) : (
                <>
                  <Send size={18} className="mr-2" />
                  Submit Ticket
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketScreen;