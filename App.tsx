
import React, { useState } from 'react';
import { Screen } from './types';
import HomeScreen from './components/screens/HomeScreen';
import MoodTrackerScreen from './components/screens/MoodTrackerScreen';
import ChatScreen from './components/screens/ChatScreen';
import ExercisesScreen from './components/screens/ExercisesScreen';
import CommunityScreen from './components/screens/CommunityScreen';
import TicketScreen from './components/screens/TicketScreen';
import TherapistsScreen from './components/screens/TherapistsScreen';
import NotificationsScreen from './components/screens/NotificationsScreen';
import SubscriptionScreen from './components/screens/SubscriptionScreen';
import ProfileScreen from './components/screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import LoginScreen from './components/screens/LoginScreen';
import AdminDashboardScreen from './components/screens/AdminDashboardScreen';
import ParentDashboardScreen from './components/screens/ParentDashboardScreen';

export type UserRole = 'user' | 'admin' | 'parent';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.Home);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsLoggedIn(true);
    // Parents see a different default screen
    if (role === 'parent') {
      setActiveScreen(Screen.Home); 
    }
  };

  const handleLogout = () => {
    setUserRole(null);
    setIsLoggedIn(false);
    setActiveScreen(Screen.Home);
  };

  const renderContent = () => {
    if (userRole === 'admin') {
      return <AdminDashboardScreen onLogout={handleLogout} />;
    }
    if (userRole === 'parent') {
      return <ParentDashboardScreen onLogout={handleLogout} />;
    }
    
    // User role content
    switch (activeScreen) {
      case Screen.Home:
        return <HomeScreen setActiveScreen={setActiveScreen} />;
      case Screen.Mood:
        return <MoodTrackerScreen />;
      case Screen.Chat:
        return <ChatScreen />;
      case Screen.Exercises:
        return <ExercisesScreen />;
      case Screen.Community:
        return <CommunityScreen />;
      case Screen.Support:
        return <TicketScreen />;
      case Screen.Therapists:
        return <TherapistsScreen />;
      case Screen.Notifications:
        return <NotificationsScreen userRole={userRole} setActiveScreen={setActiveScreen} />;
      case Screen.Subscription:
        return <SubscriptionScreen />;
      case Screen.Profile:
        return <ProfileScreen onLogout={handleLogout} />;
      default:
        return <HomeScreen setActiveScreen={setActiveScreen} />;
    }
  };
  
  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen font-sans text-slate-800 bg-slate-50 flex flex-col">
      <main className="flex-grow pb-20 md:pb-0">
        <div className="max-w-4xl mx-auto p-4 md:p-6">
          {renderContent()}
        </div>
      </main>
      {userRole === 'user' && <BottomNav activeScreen={activeScreen} setActiveScreen={setActiveScreen} />}
    </div>
  );
};

export default App;