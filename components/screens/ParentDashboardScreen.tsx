
import React from 'react';
import { LogOut, User, BarChart2 } from 'lucide-react';
import MoodChart from '../MoodChart';

const ParentDashboardScreen: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <User size={32} className="text-slate-700" />
          <h1 className="text-3xl font-bold text-slate-900">Parent Dashboard</h1>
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
            <BarChart2 className="text-blue-600" size={24} />
            <h2 className="text-xl font-semibold text-slate-800">
                Your Child's Weekly Mood Overview
            </h2>
        </div>
        <p className="text-sm text-slate-500 mb-4">
            This chart shows your child's mood entries for the past week. Use this as a starting point for supportive conversations.
        </p>
         <div className="h-72">
          <MoodChart />
        </div>
      </div>

       <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-800">A Note for Parents</h3>
            <p className="text-sm text-blue-700 mt-1">
                Your role is to be supportive and understanding. If you notice concerning patterns, consider opening a conversation with your child or seeking professional advice.
            </p>
        </div>
    </div>
  );
};

export default ParentDashboardScreen;