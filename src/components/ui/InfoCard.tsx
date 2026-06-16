import { useState, useEffect } from 'react';
import { X, Info, History, Hammer, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';
import useSceneStore from '@/store/sceneStore';
import useSchemeStore from '@/store/schemeStore';
import { getComponentInfo, getPartTypeName } from '@/data/components';
import type { ComponentInfo } from '@/types/joint';

type TabType = 'function' | 'history' | 'craft' | 'stress';

export default function InfoCard() {
  const { selectedPartId, setSelectedPartId } = useSceneStore();
  const { getCurrentScheme } = useSchemeStore();
  const [activeTab, setActiveTab] = useState<TabType>('function');
  const [componentInfo, setComponentInfo] = useState<ComponentInfo | null>(null);
  const [partName, setPartName] = useState('');
  const [partType, setPartType] = useState<string>('');

  const currentScheme = getCurrentScheme();

  useEffect(() => {
    if (selectedPartId && currentScheme) {
      const part = currentScheme.parts.find((p) => p.id === selectedPartId);
      if (part) {
        setPartName(part.name);
        setPartType(getPartTypeName(part.type));
        const info = getComponentInfo(part.infoId);
        setComponentInfo(info || null);
      }
    } else {
      setComponentInfo(null);
    }
  }, [selectedPartId, currentScheme]);

  const handleClose = () => {
    setSelectedPartId(null);
  };

  const tabs: { key: TabType; label: string; icon: typeof Info }[] = [
    { key: 'function', label: '作用', icon: Info },
    { key: 'history', label: '历史', icon: History },
    { key: 'craft', label: '工艺', icon: Hammer },
    { key: 'stress', label: '受力示意', icon: Activity },
  ];

  if (!selectedPartId || !componentInfo) {
    return null;
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'function':
        return <p className="text-paper-100/90 leading-relaxed">{componentInfo.function}</p>;
      case 'history':
        return <p className="text-paper-100/90 leading-relaxed">{componentInfo.history}</p>;
      case 'craft':
        return <p className="text-paper-100/90 leading-relaxed">{componentInfo.craft}</p>;
      case 'stress':
        return (
          <div className="flex items-center justify-center h-40">
            <div className="text-center">
              <Activity className="w-16 h-16 text-gold-500/50 mx-auto mb-2" />
              <p className="text-paper-300/60 text-sm">受力示意图</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 z-20 animate-slide-up">
      <div className="max-w-3xl mx-auto p-4 pb-6">
        <div
          className={cn(
            'relative rounded-t-2xl border-2 border-b-0 border-gold-500/30',
            'bg-gradient-to-b from-wood-700/95 to-wood-800/95',
            'backdrop-blur-sm shadow-wood-lg overflow-hidden'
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
          <button
            onClick={handleClose}
            className={cn(
              'absolute top-3 right-3 w-8 h-8 rounded-full',
              'bg-wood-900/50 text-paper-300/70',
              'flex items-center justify-center',
              'hover:bg-wood-900/70 hover:text-gold-300',
              'transition-colors z-10'
            )}
          >
            <X className="w-4 h-4" />
          </button>

          <div className="p-5 pb-0">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-10 bg-gradient-to-b from-gold-400 to-gold-600 rounded-full" />
              <div>
                <h2 className="text-2xl font-bold text-gold-200 font-song">
                  {partName}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 text-xs rounded bg-gold-500/20 text-gold-300 border border-gold-500/30">
                    {partType}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-paper-200/80 text-sm mb-4 leading-relaxed">
              {componentInfo.description}
            </p>
          </div>

          <div className="flex border-b border-gold-500/20 px-4">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    'flex items-center gap-1.5 px-4 py-2.5 text-sm',
                    'border-b-2 -mb-px transition-colors',
                    activeTab === tab.key
                      ? 'border-gold-400 text-gold-300'
                      : 'border-transparent text-paper-300/70 hover:text-gold-300'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-song">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="p-5 max-h-48 overflow-y-auto">
            {renderTabContent()}
          </div>

          <div className="h-2 bg-gradient-to-t from-wood-900/30 to-transparent" />
        </div>
      </div>
    </div>
  );
}
