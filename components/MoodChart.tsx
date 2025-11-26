
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MoodEntry } from '../types';

const moodData: MoodEntry[] = [
  { date: 'Mon', mood: 4 },
  { date: 'Tue', mood: 3 },
  { date: 'Wed', mood: 5 },
  { date: 'Thu', mood: 3 },
  { date: 'Fri', mood: 4 },
  { date: 'Sat', mood: 5 },
  { date: 'Sun', mood: 2 },
];

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const moodLabels = ['Awful', 'Bad', 'Okay', 'Good', 'Great'];
    return (
      <div className="p-2 bg-white rounded-lg shadow-lg border border-slate-200">
        <p className="font-semibold">{`Day: ${label}`}</p>
        <p className="text-blue-600">{`Mood: ${moodLabels[payload[0].value - 1]}`}</p>
      </div>
    );
  }
  return null;
};

const MoodChart: React.FC = () => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={moodData}
        margin={{
          top: 5,
          right: 20,
          left: -10,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis dataKey="date" tick={{ fill: '#64748b' }} stroke="#94a3b8" />
        <YAxis domain={[1, 5]} tickCount={5} tick={{ fill: '#64748b' }} stroke="#94a3b8" />
        <Tooltip content={<CustomTooltip />} />
        <Line type="monotone" dataKey="mood" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5, fill: '#3b82f6' }} activeDot={{ r: 8 }}/>
      </LineChart>
    </ResponsiveContainer>
  );
};

export default MoodChart;