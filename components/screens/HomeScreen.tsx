
import React from 'react';
import { ArrowRight, MessageSquare, Smile, Heart, Star, LifeBuoy } from 'lucide-react';
import MoodChart from '../MoodChart';
import { Screen } from '../../types';

interface HomeScreenProps {
  setActiveScreen: (screen: Screen) => void;
}

const QuickActionCard: React.FC<{
  title: string;
  description: string;
  icon: React.ElementType;
  onClick: () => void;
}> = ({ title, description, icon: Icon, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-slate-100"
  >
    <div className="flex justify-between items-center">
      <div className="flex items-center">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
          <Icon size={20} />
        </div>
        <div className="ml-4">
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <p className="text-sm text-slate-500">{description}</p>
        </div>
      </div>
      <ArrowRight className="text-slate-400" size={20} />
    </div>
  </div>
);

const HomeScreen: React.FC<HomeScreenProps> = ({ setActiveScreen }) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Good morning, Alex!</h1>
          <p className="text-slate-500">Let's make today a good one.</p>
        </div>
      </div>

      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Your Week in Moods</h2>
        <div className="h-64">
          <MoodChart />
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-800 mb-3">Quick Actions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <QuickActionCard title="Chat with Zephyr" description="Talk about what's on your mind." icon={MessageSquare} onClick={() => setActiveScreen(Screen.Chat)} />
          <QuickActionCard title="Mood Check-in" description="Log how you're feeling right now." icon={Smile} onClick={() => setActiveScreen(Screen.Mood)}/>
          <QuickActionCard title="Wellness Exercises" description="Find a calming activity." icon={Heart} onClick={() => setActiveScreen(Screen.Exercises)}/>
          <QuickActionCard title="Go Premium" description="Unlock more features." icon={Star} onClick={() => setActiveScreen(Screen.Subscription)}/>
          <QuickActionCard title="Get Support" description="Contact us for help or feedback." icon={LifeBuoy} onClick={() => setActiveScreen(Screen.Support)}/>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;