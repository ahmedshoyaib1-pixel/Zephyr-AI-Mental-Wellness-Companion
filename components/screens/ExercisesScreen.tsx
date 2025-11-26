
import React from 'react';
import { Wind, BrainCircuit, Waves, Star } from 'lucide-react';
import { Exercise } from '../../types';

const exercises: Exercise[] = [
  {
    title: 'Box Breathing',
    description: 'A simple technique to calm your nervous system and reduce stress.',
    icon: Wind,
  },
  {
    title: 'Mindful Observation',
    description: 'Engage your senses to ground yourself in the present moment.',
    icon: BrainCircuit,
  },
  {
    title: 'Body Scan Meditation',
    description: 'Bring awareness to different parts of your body to release tension.',
    icon: Waves,
  },
  {
    title: 'Positive Affirmations',
    description: 'Practice self-compassion by repeating positive statements.',
    icon: Star,
  },
];

const ExerciseCard: React.FC<{ exercise: Exercise }> = ({ exercise }) => {
    const { title, description, icon: Icon } = exercise;
    return (
        <div className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-slate-100 flex items-center space-x-4">
            <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                <Icon size={24} />
            </div>
            <div>
                <h3 className="font-semibold text-slate-800">{title}</h3>
                <p className="text-sm text-slate-500">{description}</p>
            </div>
        </div>
    );
};


const ExercisesScreen: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Wellness Exercises</h1>
        <p className="text-slate-500 mt-1">Find an activity to help you feel better.</p>
      </div>
      <div className="space-y-4">
        {exercises.map((exercise) => (
            <ExerciseCard key={exercise.title} exercise={exercise} />
        ))}
      </div>
    </div>
  );
};

export default ExercisesScreen;