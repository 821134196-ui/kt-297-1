import { useCallback, useMemo } from 'react';
import useQuizStore from '../store/quizStore';
import type { QuizQuestion, QuizType } from '../types/quiz';

export function useQuiz() {
  const {
    isOpen,
    currentQuestionIndex,
    questions,
    score,
    totalAnswered,
    correctCount,
    selectedAnswer,
    showResult,
    openQuiz,
    closeQuiz,
    startQuiz,
    selectAnswer,
    nextQuestion,
    resetQuiz,
    getCurrentQuestion,
    shuffleQuestions,
  } = useQuizStore();

  const currentQuestion = useMemo(() => getCurrentQuestion(), [getCurrentQuestion]);

  const isLastQuestion = currentQuestionIndex >= questions.length - 1;
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  const getQuestionsByType = useCallback(
    (type: QuizType): QuizQuestion[] => {
      return questions.filter((q) => q.type === type);
    },
    [questions]
  );

  const getQuestionsByDifficulty = useCallback(
    (difficulty: 'easy' | 'medium' | 'hard'): QuizQuestion[] => {
      return questions.filter((q) => q.difficulty === difficulty);
    },
    [questions]
  );

  const isCorrect = showResult && selectedAnswer === currentQuestion?.correctAnswer;
  const isWrong = showResult && selectedAnswer !== currentQuestion?.correctAnswer;

  return {
    isOpen,
    currentQuestionIndex,
    questions,
    score,
    totalAnswered,
    correctCount,
    selectedAnswer,
    showResult,
    currentQuestion,
    isLastQuestion,
    accuracy,
    isCorrect,
    isWrong,
    totalQuestions: questions.length,
    openQuiz,
    closeQuiz,
    startQuiz,
    selectAnswer,
    nextQuestion,
    resetQuiz,
    shuffleQuestions,
    getQuestionsByType,
    getQuestionsByDifficulty,
  };
}
