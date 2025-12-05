import React, { useState, useEffect } from 'react';
import { Quiz } from './components/Quiz';
import { SalesPage } from './components/SalesPage';
import { generatePersonalizedAnalysis } from './services/geminiService';
import { QuizAnswer, AppState } from './types';
import { Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('quiz');
  const [analysis, setAnalysis] = useState<string>("");

  // Sticky CTA logic for mobile users (optional enhancement)
  useEffect(() => {
    // Only active on sales page
  }, [appState]);

  const handleQuizComplete = async (answers: QuizAnswer[]) => {
    setAppState('analyzing');
    
    // Smooth scroll to top
    window.scrollTo(0, 0);

    // Call Gemini API
    const result = await generatePersonalizedAnalysis(answers);
    
    // Simulate a bit of "thinking" time if the API is too fast, to build anticipation
    setTimeout(() => {
      setAnalysis(result);
      setAppState('sales');
      window.scrollTo(0, 0);
    }, 1500); 
  };

  if (appState === 'quiz') {
    return <Quiz onComplete={handleQuizComplete} />;
  }

  if (appState === 'analyzing') {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 text-center">
        <div className="relative">
          <div className="w-24 h-24 border-4 border-slate-100 border-t-emerald-500 rounded-full animate-spin mb-8"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl">🧠</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Analisando suas respostas...</h2>
        <p className="text-slate-500 max-w-xs animate-pulse">
          Nossa Inteligência Artificial está montando seu perfil metabólico personalizado.
        </p>
        
        <div className="mt-8 w-64 h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-emerald-500 animate-[width_2s_ease-in-out_infinite]" style={{width: '80%'}}></div>
        </div>
      </div>
    );
  }

  return <SalesPage personalizedAnalysis={analysis} />;
};

export default App;