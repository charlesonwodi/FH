
import React from 'react';
import { Training } from '../types';
import { TRAINING_ICONS } from '../constants';

interface TrainingCardProps {
  training: Training;
  onSelect: (training: Training) => void;
  isActive: boolean;
}

const TrainingCard: React.FC<TrainingCardProps> = ({ training, onSelect, isActive }) => {
  const colorMap: Record<string, string> = {
    blue: 'border-blue-500 bg-blue-50',
    teal: 'border-teal-500 bg-teal-50',
    purple: 'border-purple-500 bg-purple-50',
  };

  const iconColorMap: Record<string, string> = {
    blue: 'text-blue-600 bg-blue-100',
    teal: 'text-teal-600 bg-teal-100',
    purple: 'text-purple-600 bg-purple-100',
  };

  return (
    <button
      onClick={() => onSelect(training)}
      className={`text-left p-6 rounded-2xl border-2 transition-all duration-200 transform hover:-translate-y-1 hover:shadow-lg w-full ${
        isActive ? colorMap[training.color] : 'border-slate-100 bg-white'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-3 rounded-xl ${iconColorMap[training.color]}`}>
          {TRAINING_ICONS[training.icon]}
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-800">{training.title}</h3>
          <p className="text-sm text-slate-500 mt-1 line-clamp-3 leading-relaxed">{training.description}</p>
        </div>
      </div>
    </button>
  );
};

export default TrainingCard;
