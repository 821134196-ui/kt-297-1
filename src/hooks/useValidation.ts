import { useCallback } from 'react';
import useSceneStore from '../store/sceneStore';
import useSchemeStore from '../store/schemeStore';
import { validateAssembly, getPartName } from '../utils/validation';
import type { ValidationRule } from '../types/scheme';

export function useValidation() {
  const scheme = useSchemeStore((state) => state.getCurrentScheme());
  const {
    installedPartIds,
    validationMessage,
    setValidationMessage,
    addInstalledPart,
    removeInstalledPart,
  } = useSceneStore();

  const validationRule = scheme?.validationRule as ValidationRule | undefined;

  const canInstallPart = useCallback(
    (partId: string): { valid: boolean; message?: string } => {
      if (!validationRule) {
        return { valid: true };
      }
      return validateAssembly(partId, installedPartIds, validationRule);
    },
    [validationRule, installedPartIds]
  );

  const tryInstallPart = useCallback(
    (partId: string): boolean => {
      const result = canInstallPart(partId);
      if (result.valid) {
        addInstalledPart(partId);
        setValidationMessage(null);
        return true;
      } else {
        setValidationMessage(result.message || '安装顺序错误');
        return false;
      }
    },
    [canInstallPart, addInstalledPart, setValidationMessage]
  );

  const tryRemovePart = useCallback(
    (partId: string): boolean => {
      if (!validationRule) {
        removeInstalledPart(partId);
        return true;
      }

      const dependents: string[] = [];
      for (const [part, prereqs] of Object.entries(validationRule.prerequisites)) {
        if (prereqs.includes(partId) && installedPartIds.includes(part)) {
          dependents.push(part);
        }
      }

      if (dependents.length > 0) {
        const names = dependents.map((id) => getPartName(id, scheme?.parts || [])).join('、');
        setValidationMessage(`需先拆除：${names}`);
        return false;
      }

      removeInstalledPart(partId);
      setValidationMessage(null);
      return true;
    },
    [validationRule, installedPartIds, removeInstalledPart, setValidationMessage, scheme?.parts]
  );

  const isPartInstalled = useCallback(
    (partId: string): boolean => {
      return installedPartIds.includes(partId);
    },
    [installedPartIds]
  );

  const clearValidationMessage = useCallback(() => {
    setValidationMessage(null);
  }, [setValidationMessage]);

  const getInstallProgress = useCallback((): { current: number; total: number; percentage: number } => {
    const total = scheme?.parts.length || 0;
    const current = installedPartIds.length;
    return {
      current,
      total,
      percentage: total > 0 ? (current / total) * 100 : 0,
    };
  }, [scheme?.parts.length, installedPartIds.length]);

  return {
    validationMessage,
    installedPartIds,
    canInstallPart,
    tryInstallPart,
    tryRemovePart,
    isPartInstalled,
    clearValidationMessage,
    getInstallProgress,
  };
}
