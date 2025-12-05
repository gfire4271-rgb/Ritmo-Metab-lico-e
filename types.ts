export interface QuizAnswer {
  questionId: number;
  answerText: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
}

export type AppState = 'quiz' | 'analyzing' | 'sales';
