export type QuizType = 'jointType' | 'componentName' | 'assemblyOrder';

export interface QuizQuestion {
  id: string;
  type: QuizType;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  schemeId?: string;
  partId?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

export interface QuizState {
  isOpen: boolean;
  currentQuestionIndex: number;
  questions: QuizQuestion[];
  score: number;
  totalAnswered: number;
  correctCount: number;
  selectedAnswer: number | null;
  showResult: boolean;
}
