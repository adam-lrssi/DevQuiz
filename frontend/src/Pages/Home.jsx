import React from 'react';
import { Play, BrainCircuit, Trophy, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const levels = [
    { id: 'easy', label: 'Débutant', color: 'bg-green-500', hover: 'hover:bg-green-600' },
    { id: 'medium', label: 'Intermédiaire', color: 'bg-yellow-500', hover: 'hover:bg-yellow-600' },
    { id: 'hard', label: 'Expert', color: 'bg-red-500', hover: 'hover:bg-red-600' },
  ];

  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          <BrainCircuit size={64} className="text-primary-500 animate-pulse" />
        </div>
        <h1 className="text-5xl font-extrabold mb-2 tracking-tight">
          Dev<span className="text-primary-500">Quiz</span>
        </h1>
        <p className="text-secondary-400 text-lg">
          Testez vos connaissances et devenez un maître du code.
        </p>
      </div>

      {/* Choix du niveau */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {levels.map((level) => (
          <button
            onClick={() => navigate(`/quiz/${level.id}`)}
            key={level.id}
            className={`${level.color} ${level.hover} transform transition-all hover:scale-105 p-8 rounded-2xl shadow-xl flex flex-col items-center group`}
          >
            <Play className="text-white mb-4 opacity-80 group-hover:opacity-100" size={32} />
            <span className="text-white font-bold text-xl uppercase tracking-widest">
              {level.label}
            </span>
          </button>
        ))}
      </div>

      
    </div>
  );
};

export default Home;