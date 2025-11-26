
import React from 'react';
import { Bell, LifeBuoy } from 'lucide-react';
import { Notification, Screen } from '../../types';
import { UserRole } from '../../App';

const userNotifications: Notification[] = [
  {
    id: 1,
    title: 'Your weekly summary is ready',
    message: 'Check out your mood patterns and progress from the last 7 days.',
    timestamp: '2 hours ago',
    read: false,
  },
  {
    id: 2,
    title: 'New exercise available',
    message: 'Try the new "Mindful Gratitude" exercise to boost your mood.',
    timestamp: '1 day ago',
    read: false,
  },
  {
    id: 3,
    title: 'Welcome to Zephyr!',
    message: 'We\'re glad to have you. Explore the app to get started.',
    timestamp: '3 days ago',
    read: true,
  },
];

const parentNotifications: Notification[] = [
    {
        id: 4,
        title: 'New Article: Supporting Your Teen',
        message: 'Read our latest guide on how to talk to your child about mental health.',
        timestamp: '4 hours ago',
        read: false,
    },
    {
        id: 5,
        title: 'Weekly Report for Alex',
        message: 'Your child\'s weekly mood summary is now available on your dashboard.',
        timestamp: '1 day ago',
        read: true,
    }
];

interface NotificationsScreenProps {
    userRole: UserRole | null;
    setActiveScreen: (screen: Screen) => void;
}

const NotificationsScreen: React.FC<NotificationsScreenProps> = ({ userRole, setActiveScreen }) => {
    const notifications = userRole === 'parent' ? parentNotifications : userNotifications;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Notifications</h1>
                    <p className="text-slate-500 mt-1">Here are your latest updates and alerts.</p>
                </div>
                 <button
                    onClick={() => setActiveScreen(Screen.Support)}
                    className="flex items-center space-x-2 bg-blue-100 text-blue-700 font-semibold py-2 px-4 rounded-lg hover:bg-blue-200 transition-colors"
                    aria-label="Get Support"
                    title="Get Support"
                >
                    <LifeBuoy size={18} />
                    <span className="hidden sm:inline">Get Support</span>
                </button>
            </div>


            <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
                <ul className="divide-y divide-slate-200">
                    {notifications.map(notification => (
                        <li key={notification.id} className={`p-4 flex items-start space-x-4 ${!notification.read ? 'bg-blue-50' : ''}`}>
                            <div className={`mt-1 flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center ${
                                !notification.read ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'
                            }`}>
                                <Bell size={18} />
                            </div>
                            <div className="flex-grow">
                                <h3 className={`font-semibold text-slate-800 ${!notification.read ? 'font-bold' : ''}`}>{notification.title}</h3>
                                <p className="text-sm text-slate-600">{notification.message}</p>
                                <p className="text-xs text-slate-400 mt-1">{notification.timestamp}</p>
                            </div>
                            <button className="text-xs font-semibold text-blue-600 hover:underline">
                                {notification.read ? 'Viewed' : 'Mark as read'}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default NotificationsScreen;