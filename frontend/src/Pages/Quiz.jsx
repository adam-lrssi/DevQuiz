import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QUIZ_DATA } from '../data/questions';
import { ChevronRight, RotateCcw, Home as HomeIcon, CheckCircle2, XCircle } from 'lucide-react';

const Quiz = () => {
  const { level } = useParams();
  const navigate = useNavigate();
  
  // États
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const questions = useMemo(() => {
    const allQuestions = QUIZ_DATA[level] || [];
    // Mélange (Shuffle)
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    // On en prend 10 (ou 15 selon ton choix)
    return shuffled.slice(0, 10);
  }, [level]);

  const question = questions[currentQuestion];

  const handleAnswerClick = (index) => {
    if (isAnswered) return;
    
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    if (index === question.correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-4xl font-bold mb-4">Terminé ! 🎉</h2>
        <p className="text-2xl mb-8">Votre score : <span className="text-primary-500 font-bold">{score} / {questions.length}</span></p>
        <div className="flex gap-4">
          <button onClick={() => window.location.reload()} className="flex items-center gap-2 bg-primary-500 px-6 py-3 rounded-lg font-bold">
            <RotateCcw size={20} /> Rejouer
          </button>
          <button onClick={() => navigate('/')} className="flex items-center gap-2 bg-secondary-800 px-6 py-3 rounded-lg font-bold text-white">
            <HomeIcon size={20} /> Accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-secondary-800 p-8 rounded-3xl shadow-2xl">
        {/* Progress Bar */}
        <div className="w-full bg-slate-700 h-2 rounded-full mb-8">
          <div 
            className="bg-primary-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          ></div>
        </div>

        <span className="text-primary-400 font-semibold uppercase tracking-widest text-sm">
          Question {currentQuestion + 1} sur {questions.length}
        </span>
        <h2 className="text-2xl font-bold mt-2 mb-8">{question.question}</h2>

        <div className="space-y-4">
          {question.options.map((option, index) => {
            const isCorrect = index === question.correct;
            const isWrong = selectedAnswer === index && !isCorrect;
            
            let buttonStyle = "bg-slate-700 hover:bg-slate-600";
            if (isAnswered) {
              if (isCorrect) buttonStyle = "bg-green-500/20 border-2 border-green-500 text-green-400";
              else if (isWrong) buttonStyle = "bg-red-500/20 border-2 border-red-500 text-red-400";
              else buttonStyle = "bg-slate-700 opacity-50";
            }

            return (
              <button
                key={index}
                disabled={isAnswered}
                onClick={() => handleAnswerClick(index)}
                className={`w-full text-left p-5 rounded-xl font-medium transition-all flex justify-between items-center ${buttonStyle}`}
              >
                {option}
                {isAnswered && isCorrect && <CheckCircle2 className="text-green-500" />}
                {isAnswered && isWrong && <XCircle className="text-red-500" />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <button
            onClick={handleNext}
            className="mt-8 w-full bg-primary-500 hover:bg-primary-600 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all"
          >
            {currentQuestion + 1 === questions.length ? "Voir les résultats" : "Suivant"}
            <ChevronRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;