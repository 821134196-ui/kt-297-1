import { BookOpen, Trophy, Hexagon } from 'lucide-react';
import { cn } from '@/lib/utils';
import useSchemeStore from '@/store/schemeStore';
import useQuizStore from '@/store/quizStore';

interface TopBarProps {
  className?: string;
}

export default function TopBar({ className }: TopBarProps) {
  const { getCurrentScheme } = useSchemeStore();
  const { openQuiz, score } = useQuizStore();
  const currentScheme = getCurrentScheme();

  const handleQuizClick = () => {
    openQuiz();
  };

  return (
    <div
      className={cn(
        'h-16 bg-wood-800/90 backdrop-blur-sm border-b border-gold-500/30',
        'flex items-center justify-between px-6 shadow-wood',
        className
      )}
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-gold">
          <Hexagon className="w-6 h-6 text-wood-900" strokeWidth={2.5} />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gold-300 font-song tracking-wider">
            榫卯·解构
          </h1>
          <p className="text-xs text-paper-300/70">中国古建筑榫卯结构科普</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-paper-100/60 text-sm">当前方案</span>
        <div className="px-4 py-1.5 bg-wood-700/50 rounded-lg border border-gold-500/20">
          <span className="text-gold-200 font-medium font-song text-lg">
            {currentScheme?.name || '未选择'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1.5 bg-wood-700/50 rounded-lg border border-gold-500/20">
          <Trophy className="w-5 h-5 text-gold-400" />
          <span className="text-gold-200 font-bold">{score}</span>
          <span className="text-paper-300/60 text-sm">分</span>
        </div>

        <button
          onClick={handleQuizClick}
          className={cn(
            'flex items-center gap-2 px-5 py-2 rounded-lg',
            'bg-gradient-to-r from-gold-500 to-gold-600',
            'text-wood-900 font-bold',
            'hover:from-gold-400 hover:to-gold-500',
            'active:from-gold-600 active:to-gold-700',
            'transition-all duration-200 shadow-gold',
            'hover:shadow-lg hover:scale-105'
          )}
        >
          <BookOpen className="w-5 h-5" />
          <span className="font-song">知识测验</span>
        </button>
      </div>
    </div>
  );
}
