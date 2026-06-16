import { create } from 'zustand';
import type { Scheme } from '../types/scheme';
import schemes from '../data/schemes';

interface SchemeState {
  currentSchemeId: string;
  schemes: Scheme[];
  categoryFilter: 'all' | 'building' | 'joint';

  setCurrentScheme: (id: string) => void;
  setCategoryFilter: (filter: 'all' | 'building' | 'joint') => void;
  getCurrentScheme: () => Scheme | undefined;
  getFilteredSchemes: () => Scheme[];
}

const useSchemeStore = create<SchemeState>((set, get) => ({
  currentSchemeId: schemes[0]?.id || '',
  schemes,
  categoryFilter: 'all',

  setCurrentScheme: (id) => set({ currentSchemeId: id }),
  setCategoryFilter: (filter) => set({ categoryFilter: filter }),
  getCurrentScheme: () => {
    const state = get();
    return state.schemes.find((s) => s.id === state.currentSchemeId);
  },
  getFilteredSchemes: () => {
    const state = get();
    if (state.categoryFilter === 'all') return state.schemes;
    return state.schemes.filter((s) => s.category === state.categoryFilter);
  },
}));

export default useSchemeStore;
