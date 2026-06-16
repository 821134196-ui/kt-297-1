import { create } from 'zustand';
import type { QuizQuestion, QuizState } from '../types/quiz';
import quizQuestions from '../data/quiz/questions';

interface QuizStore extends QuizState {
  openQuiz: () => void;
  closeQuiz: () => void;
  startQuiz: () => void;
  selectAnswer: (answerIndex: number) => void;
  nextQuestion: () => void;
  resetQuiz: () => void;
  getCurrentQuestion: () => QuizQuestion | null;
  shuffleQuestions: () => void;
}

const shuffleArray = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const useQuizStore = create<QuizStore>((set, get) => ({
  isOpen: false,
  currentQuestionIndex: 0,
  questions: quizQuestions,
  score: 0,
  totalAnswered: 0,
  correctCount: 0,
  selectedAnswer: null,
  showResult: false,

  openQuiz: () => set({ isOpen: true }),
  closeQuiz: () => set({ isOpen: false }),

  startQuiz: () => {
    const shuffled = shuffleArray(quizQuestions);
    set({
      questions: shuffled,
      currentQuestionIndex: 0,
      score: 0,
      totalAnswered: 0,
      correctCount: 0,
      selectedAnswer: null,
      showResult: false,
    });
  },

  selectAnswer: (answerIndex) => {
    const state = get();
    if (state.showResult) return;

    const currentQuestion = state.questions[state.currentQuestionIndex];
    const isCorrect = answerIndex === currentQuestion.correctAnswer;

    set({
      selectedAnswer: answerIndex,
      showResult: true,
      totalAnswered: state.totalAnswered + 1,
      correctCount: isCorrect ? state.correctCount + 1 : state.correctCount,
      score: isCorrect ? state.score + currentQuestion.points : state.score,
    });
  },

  nextQuestion: () => {
    const state = get();
    if (state.currentQuestionIndex < state.questions.length - 1) {
      set({
        currentQuestionIndex: state.currentQuestionIndex + 1,
        selectedAnswer: null,
        showResult: false,
      });
    }
  },

  resetQuiz: () =>
    set({
      currentQuestionIndex: 0,
      score: 0,
      totalAnswered: 0,
      correctCount: 0,
      selectedAnswer: null,
      showResult: false,
    }),

  getCurrentQuestion: () => {
    const state = get();
    return state.questions[state.currentQuestionIndex] || null;
  },

  shuffleQuestions: () => {
    const shuffled = shuffleArray(quizQuestions);
    set({ questions: shuffled });
  },
}));

export default useQuizStore;
