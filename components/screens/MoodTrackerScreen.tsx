
import React, { useState } from 'react';
import MoodChart from '../MoodChart';
import { MoodEntry } from '../../types';

const MOOD_HISTORY_KEY = 'zephyr-mood-history';

const moodOptions = [
  { level: 1, label: 'Awful', emoji: '😞' },
  { level: 2, label: 'Bad', emoji: '😟' },
  { level: 3, label: 'Okay', emoji: '😐' },
  { level: 4, label: 'Good', emoji: '😊' },
  { level: 5, label: 'Great', emoji: '😄' },
];

const MoodTrackerScreen: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSaveMood = () => {
    if (selectedMood === null) return;
    setIsSaving(true);
    setSaveSuccess(false);

    const newEntry: MoodEntry = {
      date: new Date().toISOString(),
      mood: selectedMood,
      note: note,
    };

    setTimeout(() => {
      try {
        const existingEntries = JSON.parse(localStorage.getItem(MOOD_HISTORY_KEY) || '[]');
        const updatedEntries = [...existingEntries, newEntry];
        localStorage.setItem(MOOD_HISTORY_KEY, JSON.stringify(updatedEntries));

        setSelectedMood(null);
        setNote('');
        setSaveSuccess(true);
        // Hide success message after a few seconds
        setTimeout(() => setSaveSuccess(false), 3000);

      } catch (error) {
        console.error("Failed to save mood entry", error);
      } finally {
        setIsSaving(false);
      }
    }, 500); // Simulate network delay
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Mood Check-in</h1>
        <p className="text-slate-500 mt-1">Select an option that best describes your current mood.</p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        {saveSuccess && (
          <div className="mb-4 p-3 bg-green-100 text-green-800 border border-green-200 rounded-lg text-sm text-center">
            Your mood has been logged successfully!
          </div>
        )}
        <h2 className="text-lg font-semibold text-center text-slate-800 mb-5">How are you feeling right now?</h2>
        <div className="flex justify-around items-center">
          {moodOptions.map((mood) => (
            <button
              key={mood.level}
              onClick={() => setSelectedMood(mood.level)}
              className={`flex flex-col items-center space-y-2 p-2 rounded-lg transition-all duration-200 transform ${
                selectedMood === mood.level
                  ? 'bg-blue-100 scale-110'
                  : 'hover:bg-slate-100'
              }`}
            >
              <span className="text-4xl">{mood.emoji}</span>
              <span className={`text-xs font-medium ${selectedMood === mood.level ? 'text-blue-700' : 'text-slate-500'}`}>
                {mood.label}
              </span>
            </button>
          ))}
        </div>

        {selectedMood && (
          <div className="mt-6 animate-fade-in">
            <textarea
              className="w-full p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              rows={3}
              placeholder="Want to add a note? (Optional)"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            ></textarea>
            <button 
              onClick={handleSaveMood}
              disabled={isSaving}
              className="w-full mt-4 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-md disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              {isSaving ? (
                <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mx-auto"></span>
              ) : (
                'Save Mood'
              )}
            </button>
          </div>
        )}
      </div>

       <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-slate-100">
        <h2 className="text-lg font-semibold text-slate-800 mb-4">Your Mood History</h2>
        <div className="h-64">
          <MoodChart />
        </div>
      </div>
    </div>
  );
};

export default MoodTrackerScreen;