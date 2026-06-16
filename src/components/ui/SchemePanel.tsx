import { useState } from 'react';
import { ChevronLeft, ChevronRight, Building, Layers, Grid3X3, BookOpenText } from 'lucide-react';
import { cn } from '@/lib/utils';
import useSchemeStore from '@/store/schemeStore';
import type { Scheme } from '@/types/scheme';

const terminologyList = [
  { term: '榫', pinyin: 'sǔn', meaning: '构件上凸出的部分' },
  { term: '卯', pinyin: 'mǎo', meaning: '构件上凹进的部分' },
  { term: '梁', pinyin: 'liáng', meaning: '横向承重构件' },
  { term: '柱', pinyin: 'zhù', meaning: '竖向承重构件' },
  { term: '枋', pinyin: 'fāng', meaning: '连接柱子的横向构件' },
  { term: '斗拱', pinyin: 'dǒu gǒng', meaning: '柱与梁之间的承重构件' },
];

export default function SchemePanel() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { currentSchemeId, categoryFilter, setCurrentScheme, setCategoryFilter, getFilteredSchemes } = useSchemeStore();
  const filteredSchemes = getFilteredSchemes();

  const categories = [
    { key: 'all' as const, label: '全部', icon: Grid3X3 },
    { key: 'building' as const, label: '古建筑', icon: Building },
    { key: 'joint' as const, label: '榫卯类型', icon: Layers },
  ];

  const handleSchemeClick = (scheme: Scheme) => {
    setCurrentScheme(scheme.id);
  };

  return (
    <div
      className={cn(
        'relative h-full bg-wood-800/80 backdrop-blur-sm border-r border-gold-500/20',
        'transition-all duration-300 ease-out',
        isCollapsed ? 'w-12' : 'w-72'
      )}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className={cn(
          'absolute top-1/2 -translate-y-1/2 -right-3 z-10',
          'w-6 h-12 rounded-r-lg',
          'bg-wood-700 border border-gold-500/30 border-l-0',
          'flex items-center justify-center',
          'text-gold-400 hover:text-gold-300',
          'hover:bg-wood-600 transition-colors'
        )}
      >
        {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
      </button>

      {!isCollapsed && (
        <div className="h-full flex flex-col p-4 overflow-hidden">
          <h2 className="text-lg font-bold text-gold-300 font-song mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5" />
            方案选择
          </h2>

          <div className="flex gap-1 mb-4 p-1 bg-wood-900/50 rounded-lg">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.key}
                  onClick={() => setCategoryFilter(cat.key)}
                  className={cn(
                    'flex-1 flex flex-col items-center gap-1 py-2 px-2 rounded-md text-xs',
                    'transition-all duration-200',
                    categoryFilter === cat.key
                      ? 'bg-gold-500/20 text-gold-300 shadow-inner'
                      : 'text-paper-300/70 hover:text-gold-300 hover:bg-wood-700/50'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 pr-1 -mr-1">
            {filteredSchemes.map((scheme) => (
              <button
                key={scheme.id}
                onClick={() => handleSchemeClick(scheme)}
                className={cn(
                  'w-full p-3 rounded-lg text-left',
                  'border transition-all duration-200',
                  currentSchemeId === scheme.id
                    ? 'bg-gold-500/10 border-gold-500/50 shadow-gold'
                    : 'bg-wood-700/30 border-wood-600/50 hover:bg-wood-700/50 hover:border-gold-500/30'
                )}
              >
                <div className="relative w-full h-20 rounded-md overflow-hidden bg-wood-900/50 mb-2">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-wood-600 to-wood-800 border border-gold-500/20 flex items-center justify-center">
                      <Layers className="w-8 h-8 text-gold-500/50" />
                    </div>
                  </div>
                  {currentSchemeId === scheme.id && (
                    <div className="absolute top-1 right-1 px-2 py-0.5 bg-gold-500 text-wood-900 text-xs font-bold rounded">
                      当前
                    </div>
                  )}
                </div>
                <div>
                  <h3 className={cn(
                    'font-song font-bold',
                    currentSchemeId === scheme.id ? 'text-gold-300' : 'text-paper-100'
                  )}>
                    {scheme.name}
                  </h3>
                  <p className="text-xs text-paper-300/60 mt-1 line-clamp-2">
                    {scheme.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-gold-500/20">
            <h3 className="text-sm font-bold text-gold-300 font-song mb-2 flex items-center gap-2">
              <BookOpenText className="w-4 h-4" />
              术语对照
            </h3>
            <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
              {terminologyList.map((item, index) => (
                <div key={index} className="flex items-start gap-2 text-xs">
                  <span className="text-gold-400 font-bold font-song w-10 shrink-0">
                    {item.term}
                  </span>
                  <span className="text-paper-300/50 w-14 shrink-0">
                    {item.pinyin}
                  </span>
                  <span className="text-paper-200/70">
                    {item.meaning}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {isCollapsed && (
        <div className="h-full flex flex-col items-center py-4 gap-4">
          {categories.slice(0, 3).map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.key}
                onClick={() => setCategoryFilter(cat.key)}
                className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center',
                  'transition-all duration-200',
                  categoryFilter === cat.key
                    ? 'bg-gold-500/20 text-gold-300'
                    : 'text-paper-300/70 hover:text-gold-300 hover:bg-wood-700/50'
                )}
                title={cat.label}
              >
                <Icon className="w-5 h-5" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
