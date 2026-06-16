import { useState, useCallback } from 'react';
import {
  Layers,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Gauge,
  Scissors,
  Hand,
  Camera,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import useSceneStore from '@/store/sceneStore';
import { useAnimation } from '@/hooks/useAnimation';
import { downloadImage } from '@/utils/screenshot';

interface TooltipButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
}

function TooltipButton({ icon: Icon, label, onClick, active, disabled }: TooltipButtonProps) {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={onClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        disabled={disabled}
        className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center',
          'border transition-all duration-200',
          active
            ? 'bg-gold-500/20 border-gold-500/50 text-gold-300 shadow-gold'
            : 'bg-wood-700/50 border-wood-600/50 text-paper-200 hover:bg-wood-600/50 hover:border-gold-500/30 hover:text-gold-300',
          disabled && 'opacity-50 cursor-not-allowed'
        )}
      >
        <Icon className="w-5 h-5" />
      </button>
      {showTooltip && (
        <div className="absolute right-14 top-1/2 -translate-y-1/2 whitespace-nowrap z-50 animate-fade-in">
          <div className="px-3 py-1.5 bg-wood-900/95 backdrop-blur-sm border border-gold-500/30 rounded-lg text-sm text-gold-200 font-song shadow-wood-lg">
            {label}
          </div>
          <div className="absolute right-0 top-1/2 translate-x-1 -translate-y-1/2 w-2 h-2 bg-wood-900/95 border-r border-t border-gold-500/30 rotate-45" />
        </div>
      )}
    </div>
  );
}

export default function ControlPanel() {
  const {
    isClipping,
    toggleClipping,
    isManualMode,
    setIsManualMode,
    isExploded,
  } = useSceneStore();

  const {
    toggleExplosion,
    togglePlay,
    nextStep,
    prevStep,
    animationSpeed,
    setAnimationSpeed,
    playState,
    currentStep,
    totalSteps,
  } = useAnimation();

  const handleSpeedChange = useCallback(() => {
    const speeds = [0.5, 1, 1.5, 2];
    const currentIndex = speeds.indexOf(animationSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    setAnimationSpeed(speeds[nextIndex]);
  }, [animationSpeed, setAnimationSpeed]);

  const handleScreenshot = useCallback(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      const dataUrl = (canvas as HTMLCanvasElement).toDataURL('image/png');
      downloadImage(dataUrl, `榫卯结构-${Date.now()}.png`);
    }
  }, []);

  const speedLabel = `${animationSpeed}x`;
  const stepLabel = totalSteps > 0 ? `${currentStep + 1}/${totalSteps}` : '';

  return (
    <div className="h-full bg-wood-800/80 backdrop-blur-sm border-l border-gold-500/20 p-3">
      <div className="flex flex-col gap-2">
        <div className="pb-2 mb-1 border-b border-gold-500/20">
          <p className="text-xs text-paper-300/50 text-center font-song mb-2">视图</p>
          <div className="flex flex-col gap-2">
            <TooltipButton
              icon={Layers}
              label={isExploded ? '收起爆炸图' : '爆炸图'}
              onClick={toggleExplosion}
              active={isExploded}
            />
            <TooltipButton
              icon={Scissors}
              label={isClipping ? '关闭剖切' : '剖切视图'}
              onClick={toggleClipping}
              active={isClipping}
            />
          </div>
        </div>

        <div className="pb-2 mb-1 border-b border-gold-500/20">
          <p className="text-xs text-paper-300/50 text-center font-song mb-2">拆装</p>
          <div className="flex flex-col gap-2">
            <div className="flex gap-1 justify-center">
              <TooltipButton
                icon={SkipBack}
                label="上一步"
                onClick={prevStep}
                disabled={currentStep <= 0}
              />
              <TooltipButton
                icon={playState === 'playing' ? Pause : Play}
                label={playState === 'playing' ? '暂停' : '播放'}
                onClick={togglePlay}
                active={playState === 'playing'}
              />
              <TooltipButton
                icon={SkipForward}
                label="下一步"
                onClick={nextStep}
                disabled={currentStep >= totalSteps - 1}
              />
            </div>
            <TooltipButton
              icon={Gauge}
              label={`速度 ${speedLabel}`}
              onClick={handleSpeedChange}
              active={animationSpeed !== 1}
            />
          </div>
        </div>

        <div className="pb-2 mb-1 border-b border-gold-500/20">
          <p className="text-xs text-paper-300/50 text-center font-song mb-2">模式</p>
          <TooltipButton
            icon={Hand}
            label={isManualMode ? '退出手动模式' : '手动模式'}
            onClick={() => setIsManualMode(!isManualMode)}
            active={isManualMode}
          />
        </div>

        <div>
          <p className="text-xs text-paper-300/50 text-center font-song mb-2">导出</p>
          <TooltipButton
            icon={Camera}
            label="截图保存"
            onClick={handleScreenshot}
          />
        </div>
      </div>
    </div>
  );
}
