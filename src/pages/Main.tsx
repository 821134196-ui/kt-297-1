import { useEffect, useRef } from 'react';
import TopBar from '@/components/ui/TopBar';
import SchemePanel from '@/components/ui/SchemePanel';
import ControlPanel from '@/components/ui/ControlPanel';
import InfoCard from '@/components/ui/InfoCard';
import QuizModal from '@/components/ui/QuizModal';
import SceneRoot from '@/components/scene/SceneRoot';
import useSceneStore from '@/store/sceneStore';
import useSchemeStore from '@/store/schemeStore';
import { useAnimation } from '@/hooks/useAnimation';
import { useValidation } from '@/hooks/useValidation';

export default function Main() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { selectedPartId, isManualMode, validationMessage } = useSceneStore();
  const currentScheme = useSchemeStore((state) => state.getCurrentScheme());

  useAnimation();
  useValidation();

  useEffect(() => {
    if (currentScheme?.parts) {
      useSceneStore.getState().setInstalledParts(
        currentScheme.parts.map((p) => p.id)
      );
    }
  }, [currentScheme?.id]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen bg-gradient-to-br from-wood-900 via-wood-800 to-wood-900 overflow-hidden"
    >
      <SceneRoot className="absolute inset-0" />

      <TopBar />

      <div className="absolute left-0 top-16 bottom-0 z-20">
        <SchemePanel />
      </div>

      <div className="absolute right-0 top-16 bottom-0 z-20 w-48">
        <ControlPanel />
      </div>

      {selectedPartId && <InfoCard />}

      <QuizModal />

      {validationMessage && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-brick-600/90 text-paper-100 rounded-lg shadow-lg backdrop-blur-sm animate-bounce-in">
          <p className="text-sm font-medium">{validationMessage}</p>
        </div>
      )}

      {isManualMode && (
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-40 px-4 py-2 bg-gold-600/80 text-wood-900 rounded-full text-sm font-medium backdrop-blur-sm">
          手动拆装模式 · 拖拽构件进行组装
        </div>
      )}

      <div className="absolute bottom-4 right-4 z-30 text-paper-200/50 text-xs">
        左键旋转 · 右键平移 · 滚轮缩放
      </div>
    </div>
  );
}
