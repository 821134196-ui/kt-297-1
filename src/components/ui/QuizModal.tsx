import { X, Trophy, CheckCircle, XCircle, ArrowRight, RotateCcw, BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';
import useQuizStore from '@/store/quizStore';

export default function QuizModal() {
  const {
    isOpen,
    closeQuiz,
    questions,
    currentQuestionIndex,
    score,
    correctCount,
    totalAnswered,
    selectedAnswer,
    showResult,
    startQuiz,
    selectAnswer,
    nextQuestion,
    getCurrentQuestion,
  } = useQuizStore();

  const currentQuestion = getCurrentQuestion();
  const isLastQuestion = currentQuestionIndex >= questions.length - 1;
  const isQuizFinished = totalAnswered >= questions.length && showResult;

  const handleStart = () => {
    startQuiz();
  };

  const handleClose = () => {
    closeQuiz();
  };

  const handleSelectAnswer = (index: number) => {
    selectAnswer(index);
  };

  const handleNext = () => {
    if (isLastQuestion && showResult) {
      closeQuiz();
    } else {
      nextQuestion();
    }
  };

  const handleRestart = () => {
    startQuiz();
  };

  const getDifficultyLabel = (difficulty: string) => {
    const map: Record<string, { label: string; className: string }> = {
      easy: { label: '简单', className: 'bg-green-500/20 text-green-300 border-green-500/30' },
      medium: { label: '中等', className: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' },
      hard: { label: '困难', className: 'bg-red-500/20 text-red-300 border-red-500/30' },
    };
    return map[difficulty] || map.easy;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-wood-900/70 backdrop-blur-sm" onClick={handleClose} />

      <div className="relative w-full max-w-lg animate-scale-in">
        <div
          className={cn(
            'relative rounded-2xl border-2 border-gold-500/40',
            'bg-gradient-to-b from-wood-700 to-wood-800',
            'shadow-wood-lg overflow-hidden'
          )}
        >
          <div className="absolute inset-0 opacity-5" style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 2px,
              rgba(201, 168, 108, 0.05) 2px,
              rgba(201, 168, 108, 0.05) 4px
            )
          `}}/>

          <button
            onClick={handleClose}
            className={cn(
              'absolute top-4 right-4 z-10 w-8 h-8 rounded-full',
              'bg-wood-900/50 text-paper-300/70',
              'flex items-center justify-center',
              'hover:bg-wood-900/70 hover:text-gold-300',
              'transition-colors z-10'
            )}
          >
            <X className="w-4 h-4" />
          </button>

          <div className="p-6 border-b border-gold-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-wood-900" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gold-200 font-song">知识测验</h2>
                  <p className="text-xs text-paper-300/60">第 {currentQuestionIndex + 1} / {questions.length} 题</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-wood-900/50 rounded-lg border border-gold-500/20">
                <Trophy className="w-4 h-4 text-gold-400" />
                <span className="text-gold-200 font-bold">{score}</span>
                <span className="text-paper-300/60 text-sm">分</span>
              </div>
            </div>

            <div className="mt-4">
              <div className="h-2 bg-wood-900/50 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-gold-400 to-gold-500 transition-all duration-500 rounded-full"
                  style={{ width: `${((currentQuestionIndex + (showResult ? 1 : 0)) / questions.length) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-1 text-xs text-paper-300/50">
                <span>已答 {totalAnswered} 题</span>
                <span>正确 {correctCount} 题</span>
              </div>
            </div>
          </div>

          <div className="p-6">
            {isQuizFinished ? (
              <div className="text-center py-6">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                  <Trophy className="w-10 h-10 text-wood-900" />
                </div>
                <h3 className="text-2xl font-bold text-gold-200 font-song mb-2">测验完成！</h3>
                <p className="text-paper-300/70 mb-4">恭喜你完成了知识测验</p>
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="p-3 bg-wood-900/50 rounded-lg border border-gold-500/20">
                  <p className="text-2xl font-bold text-gold-300">{score}</p>
                  <p className="text-xs text-paper-300/60">总得分</p>
                  </div>
                  <div className="p-3 bg-wood-900/50 rounded-lg border border-gold-500/20">
                    <p className="text-2xl font-bold text-green-400">{correctCount}</p>
                    <p className="text-xs text-paper-300/60">正确</p>
                  </div>
                  <div className="p-3 bg-wood-900/50 rounded-lg border border-gold-500/20">
                    <p className="text-2xl font-bold text-red-400">{questions.length - correctCount}</p>
                    <p className="text-xs text-paper-300/60">错误</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={handleRestart}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-3 rounded-lg',
                      'bg-wood-600 text-paper-100 border border-gold-500/30',
                      'hover:bg-wood-500 transition-colors'
                    )}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span className="font-song">重新开始</span>
                  </button>
                  <button
                    onClick={handleClose}
                    className={cn(
                      'flex-1 flex items-center justify-center gap-2 py-3 rounded-lg',
                      'bg-gradient-to-r from-gold-500 to-gold-600',
                      'text-wood-900 font-bold',
                      'hover:from-gold-400 hover:to-gold-500',
                      'transition-colors'
                    )}
                  >
                    <span className="font-song">完成</span>
                  </button>
                </div>
              </div>
            ) : totalAnswered === 0 && !showResult ? (
              <div className="text-center py-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-wood-900/50 flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-gold-400" />
                </div>
                <h3 className="text-xl font-bold text-gold-200 font-song mb-2">准备好了吗？</h3>
                <p className="text-paper-300/70 mb-6">共 {questions.length} 道题目，测试你的榫卯知识</p>
                <button
                  onClick={handleStart}
                  className={cn(
                    'w-full flex items-center justify-center gap-2 py-3 rounded-lg',
                    'bg-gradient-to-r from-gold-500 to-gold-600',
                    'text-wood-900 font-bold',
                    'hover:from-gold-400 hover:to-gold-500',
                    'transition-colors'
                  )}
                >
                  <span className="font-song">开始测验</span>
                </button>
              </div>
            ) : (
                currentQuestion && (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <span className={cn(
                      'px-2 py-0.5 text-xs rounded border',
                      getDifficultyLabel(currentQuestion.difficulty).className
                    )}>
                      {getDifficultyLabel(currentQuestion.difficulty).label}
                    </span>
                    <span className="text-xs text-paper-300/50">
                      {currentQuestion.points} 分
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-paper-100 font-song mb-6 leading-relaxed">
                    {currentQuestion.question}
                  </h3>

                  <div className="space-y-3 mb-6">
                    {currentQuestion.options.map((option, index) => {
                      const isSelected = selectedAnswer === index;
                      const isCorrect = index === currentQuestion.correctAnswer;
                      const showCorrect = showResult && isCorrect;
                      const showWrong = showResult && isSelected && !isCorrect;

                      return (
                        <button
                          key={index}
                          onClick={() => handleSelectAnswer(index)}
                          disabled={showResult}
                          className={cn(
                            'w-full p-4 rounded-xl text-left transition-all duration-200',
                            'border-2',
                            showCorrect && 'border-green-500/50 bg-green-500/10',
                            showWrong && 'border-red-500/50 bg-red-500/10',
                            !showResult && isSelected && 'border-gold-500/50 bg-gold-500/10',
                            !showResult && !isSelected && 'border-wood-600/50 bg-wood-700/30 hover:bg-wood-700/50 hover:border-gold-500/30',
                            showResult && !isSelected && !isCorrect && 'border-wood-600/30 bg-wood-700/20 opacity-50'
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <div className={cn(
                            'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                            showCorrect && 'bg-green-500 text-white',
                            showWrong && 'bg-red-500 text-white',
                            !showResult && isSelected && 'bg-gold-500 text-wood-900',
                            !showResult && !isSelected && 'bg-wood-600/50 text-paper-300'
                          )}>
                            {showCorrect && <CheckCircle className="w-5 h-5" />}
                            {showWrong && <XCircle className="w-5 h-5" />}
                            {!showResult && String.fromCharCode(65 + index)}
                          </div>
                            <span className={cn(
                            'font-song',
                            showCorrect && 'text-green-300',
                            showWrong && 'text-red-300',
                            !showResult && isSelected && 'text-gold-200',
                            !showResult && !isSelected && 'text-paper-200'
                          )}>
                            {option}
                          </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {showResult && (
                    <div className={cn(
                      'p-4 rounded-xl mb-6 border',
                      selectedAnswer === currentQuestion.correctAnswer
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-red-500/10 border-red-500/30'
                    )}>
                      <div className="flex items-center gap-2 mb-2">
                        {selectedAnswer === currentQuestion.correctAnswer ? (
                          <>
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="font-bold text-green-300 font-song">回答正确！</span>
                            <span className="text-green-400/70 text-sm">+{currentQuestion.points} 分</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-5 h-5 text-red-400" />
                            <span className="font-bold text-red-300 font-song">回答错误</span>
                          </>
                        )}
                      </div>
                      <p className="text-paper-200/80 text-sm leading-relaxed">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  )}

                  {showResult && (
                    <button
                      onClick={handleNext}
                      className={cn(
                        'w-full flex items-center justify-center gap-2 py-3 rounded-lg',
                        'bg-gradient-to-r from-gold-500 to-gold-600',
                        'text-wood-900 font-bold',
                        'hover:from-gold-400 hover:to-gold-500',
                        'transition-colors'
                      )}
                    >
                      <span className="font-song">
                        {isLastQuestion ? '查看结果' : '下一题'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
