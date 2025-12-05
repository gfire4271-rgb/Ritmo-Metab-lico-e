import React, { useState } from 'react';
import { QuizQuestion, QuizAnswer } from '../types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface QuizProps {
  onComplete: (answers: QuizAnswer[]) => void;
}

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é o seu principal objetivo hoje?",
    options: [
      "Perder 3kg a 5kg (Desinchar)",
      "Perder 5kg a 10kg (Recuperar roupas)",
      "Perder mais de 15kg (Transformação total)",
      "Apenas tonificar e saúde"
    ]
  },
  {
    id: 2,
    question: "O que mais te atrapalha na dieta?",
    options: [
      "Ansiedade e vontade de doces",
      "Metabolismo muito lento/Idade",
      "Falta de tempo para cozinhar",
      "Começo bem, mas desisto rápido"
    ]
  },
  {
    id: 3,
    question: "Como é seu nível de energia durante o dia?",
    options: [
      "Acordo cansada(o) e sigo sem energia",
      "Tenho picos, mas muito sono pós-almoço",
      "Normal, mas sinto fraqueza se não comer",
      "Tenho boa energia, mas não perco peso"
    ]
  },
  {
    id: 4,
    question: "Você já tentou outros métodos antes?",
    options: [
      "Sim, remédios e chás (Sem sucesso)",
      "Sim, dietas restritivas (Efeito sanfona)",
      "Academia (Mas a balança não desce)",
      "Não, essa é minha primeira tentativa séria"
    ]
  }
];

export const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleOptionSelect = (option: string) => {
    setSelectedOption(option);
  };

  const handleNext = () => {
    if (!selectedOption) return;

    const newAnswers = [...answers, { questionId: currentQuestion.id, answerText: selectedOption }];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
    } else {
      onComplete(newAnswers);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-100 flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-emerald-600 p-5 text-center shrink-0">
          <h2 className="text-white text-lg md:text-xl font-bold">Análise de Perfil Metabólico</h2>
          <p className="text-emerald-100 text-xs md:text-sm mt-1">Descubra o que impede seu emagrecimento</p>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-slate-100 shrink-0">
          <div 
            className="h-full bg-emerald-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Area */}
        <div className="p-6 md:p-8 flex flex-col h-full">
          <span className="text-xs font-bold text-emerald-600 tracking-wider uppercase mb-2 block">
            Pergunta {currentQuestionIndex + 1} de {questions.length}
          </span>
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 leading-tight">
            {currentQuestion.question}
          </h3>

          <div className="space-y-3 mb-6">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(option)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group active:scale-[0.98] touch-manipulation
                  ${selectedOption === option 
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-sm ring-1 ring-emerald-500' 
                    : 'border-slate-100 active:bg-slate-50 text-slate-600'
                  }`}
              >
                <span className="font-medium text-sm md:text-base leading-snug">{option}</span>
                {selectedOption === option ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-200 shrink-0" />
                )}
              </button>
            ))}
          </div>

          <div className="mt-auto">
            <button
              onClick={handleNext}
              disabled={!selectedOption}
              className={`w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 active:scale-95
                ${selectedOption 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
            >
              {currentQuestionIndex === questions.length - 1 ? 'Ver Resultado' : 'Continuar'}
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};