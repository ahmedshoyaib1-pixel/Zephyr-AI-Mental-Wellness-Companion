
// FIX: Add missing import for React to resolve 'Cannot find namespace React' error.
import React from 'react';

export enum Screen {
  Home = 'Home',
  Mood = 'Mood',
  Chat = 'Chat',
  Exercises = 'Exercises',
  Community = 'Community',
  Support = 'Support',
  Therapists = 'Therapists',
  Notifications = 'Notifications',
  Subscription = 'Subscription',
  Profile = 'Profile',
}

export interface MoodEntry {
  date: string;
  mood: number; // 1 (Awful) to 5 (Great)
  note?: string;
}

export type FeedbackType = 'like' | 'dislike';

export interface SessionFeedback {
  type: FeedbackType;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  isStreaming?: boolean;
  feedback?: SessionFeedback | null;
}

export interface Exercise {
  title: string;
  description: string;
  icon: React.ElementType;
}

export interface CommunityPost {
  id: number;
  author: string;
  title: string;
  content: string;
  comments: number;
}

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: 'open' | 'resolved';
  submittedAt: string;
}

export interface Notification {
  id: number;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface Therapist {
  id: number;
  name: string;
  specialty: string;
  imageUrl: string;
}

export interface TherapistAppointment {
  id: string;
  therapistId: number;
  therapistName: string;
  therapistImageUrl: string;
  userId: string; // Mock user ID
  dateTime: string;
}

export interface Subscription {
    plan: 'Free' | 'Premium';
    price: string;
    features: string[];
}