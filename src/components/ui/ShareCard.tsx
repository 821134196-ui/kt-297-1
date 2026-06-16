import { Download, Share2, X, Layers, Hexagon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ComponentInfo } from '@/types/joint';

interface ShareCardProps {
  componentInfo?: ComponentInfo | null;
  partName?: string;
  isOpen?: boolean;
  onClose?: () => void;
  schemeName?: string;
}

export default function ShareCard({
  componentInfo,
  partName,
  isOpen = true,
  onClose,
  schemeName = '榫卯·解构',
}: ShareCardProps) {
  const handleDownload = () => {
    console.log('下载知识卡片');
  };

  const handleShare = () => {
    console.log('分享知识卡片');
  };

  if (!isOpen) return null;

  const displayName = partName || componentInfo?.name || '构件名称';
  const description = componentInfo?.description || '这是一件精美的中国传统木构件，展示了古代工匠的智慧与技艺。';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="absolute inset-0 bg-wood-900/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative animate-scale-in">
        {onClose && (
          <button
            onClick={onClose}
            className={cn(
              'absolute -top-3 -right-3 z-10 w-8 h-8 rounded-full',
              'bg-wood-700 border-2 border-gold-500/40 text-gold-300',
              'flex items-center justify-center',
              'hover:bg-wood-600 hover:text-gold-200',
              'transition-colors'
            )}
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <div
          id="share-card"
          className={cn(
            'w-80 rounded-2xl overflow-hidden',
            'border-2 border-gold-500/40',
            'bg-gradient-to-b from-wood-700 to-wood-800',
            'shadow-wood-lg'
          )}
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                90deg,
                transparent,
                transparent 2px,
                rgba(201, 168, 108, 0.03) 2px,
                rgba(201, 168, 108, 0.03) 4px
              )
            `,
          }}
        >
          <div className="relative h-48 bg-gradient-to-br from-wood-600 to-wood-800 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-4 left-4 w-16 h-16 border-2 border-gold-500 rounded-full" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-2 border-gold-500 rotate-45" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-gold-500/50 rounded-full" />
            </div>

            <div className="relative z-10">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-wood-500 to-wood-700 border-2 border-gold-500/40 flex items-center justify-center shadow-lg">
                <Layers className="w-12 h-12 text-gold-400/70" />
              </div>
            </div>

            <div className="absolute top-3 left-3 flex items-center gap-1.5">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Hexagon className="w-4 h-4 text-wood-900" strokeWidth={2.5} />
              </div>
              <span className="text-xs text-gold-300 font-song font-bold">{schemeName}</span>
            </div>

            {componentInfo?.type && (
              <div className="absolute top-3 right-3">
                <span className="px-2 py-1 text-xs rounded bg-wood-900/50 text-gold-300 border border-gold-500/30 font-song">
                  {componentInfo.type === 'column' && '柱子'}
                  {componentInfo.type === 'beam' && '梁枋'}
                  {componentInfo.type === 'fang' && '额枋'}
                  {componentInfo.type === 'dou' && '斗'}
                  {componentInfo.type === 'gong' && '拱'}
                  {componentInfo.type === 'tenon' && '榫头'}
                  {componentInfo.type === 'mortise' && '卯眼'}
                  {componentInfo.type === 'base' && '台基'}
                </span>
              </div>
            )}
          </div>

          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-1 h-8 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full" />
              <div>
                <h3 className="text-xl font-bold text-gold-200 font-song">{displayName}</h3>
                {componentInfo && (
                  <p className="text-xs text-paper-300/60">中国古建筑构件</p>
                )}
              </div>
            </div>

            <div className="relative pl-4 py-1 mb-4">
              <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gold-500/30" />
              <p className="text-sm text-paper-200/80 leading-relaxed line-clamp-4">
                {description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gold-500/20">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-gold-500" />
                <span className="text-xs text-paper-300/50">榫卯·解构</span>
              </div>
              <div className="w-16 h-6 rounded bg-wood-900/30 flex items-center justify-center">
                <span className="text-[10px] text-gold-500/50 font-song">知识卡片</span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={handleDownload}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl',
              'bg-wood-700 border border-gold-500/30 text-gold-200',
              'hover:bg-wood-600 hover:border-gold-500/50',
              'transition-colors'
            )}
          >
            <Download className="w-5 h-5" />
            <span className="font-song">保存图片</span>
          </button>
          <button
            onClick={handleShare}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl',
              'bg-gradient-to-r from-gold-500 to-gold-600',
              'text-wood-900 font-bold',
              'hover:from-gold-400 hover:to-gold-500',
              'transition-colors'
            )}
          >
            <Share2 className="w-5 h-5" />
            <span className="font-song">分享</span>
          </button>
        </div>
      </div>
    </div>
  );
}
