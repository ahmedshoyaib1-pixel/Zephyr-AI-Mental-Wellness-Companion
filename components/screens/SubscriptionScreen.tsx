
import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { Subscription } from '../../types';

const subscriptionPlans: Subscription[] = [
    {
        plan: 'Free',
        price: '$0 / month',
        features: [
            'Daily Mood Check-ins',
            'Basic AI Chat Companion',
            'Access to Community Forum',
            '3 Wellness Exercises'
        ]
    },
    {
        plan: 'Premium',
        price: '$9.99 / month',
        features: [
            'Everything in Free, plus:',
            'Unlimited AI Chat History',
            'Advanced Mood Analytics',
            'Full Library of Wellness Exercises',
            'Priority Support',
            'Connect with Therapists'
        ]
    }
];

const SubscriptionScreen: React.FC = () => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Unlock Premium</h1>
                <p className="text-slate-500 mt-1">Choose a plan that fits your wellness journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subscriptionPlans.map(sub => (
                    <div key={sub.plan} className={`p-6 rounded-2xl border ${
                        sub.plan === 'Premium' ? 'bg-blue-600 text-white border-blue-700' : 'bg-white border-slate-200'
                    }`}>
                        <h2 className="text-2xl font-bold">{sub.plan}</h2>
                        <p className={`text-xl font-semibold mt-2 ${sub.plan === 'Premium' ? 'text-blue-200' : 'text-slate-800'}`}>{sub.price}</p>
                        
                        <ul className="mt-6 space-y-3">
                            {sub.features.map(feature => (
                                <li key={feature} className="flex items-center gap-3">
                                    <CheckCircle size={18} className={sub.plan === 'Premium' ? 'text-blue-300' : 'text-green-500'} />
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        
                        <button className={`w-full mt-8 py-3 rounded-lg font-semibold transition-colors ${
                             sub.plan === 'Premium' 
                                ? 'bg-white text-blue-600 hover:bg-blue-100' 
                                : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}>
                            {sub.plan === 'Premium' ? 'Upgrade to Premium' : 'Current Plan'}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SubscriptionScreen;