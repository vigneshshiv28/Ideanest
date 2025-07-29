import {create} from 'zustand';
import { Idea } from '@/types/ideas';

interface IdeaStore {
    ideas: Idea[];
    setIdeas: (ideas: Idea[]) => void;
    addIdea: (idea: Idea) => void;
    addIdeas: (ideas: Idea[]) => void;
    updateIdea: (updatedIdea: Idea) => void;
}

export const useIdeaStore = create<IdeaStore>((set) => ({
  ideas: [],
  setIdeas: (ideas) => set({ ideas }),
  addIdea: (idea) => set((state) => ({ ideas: [...state.ideas, idea] })),
  addIdeas: (ideas) => set((state) => ({ideas:[...state.ideas,...ideas]})),
  updateIdea: (updatedIdea) =>
    set((state) => ({
      ideas: state.ideas.map((idea) =>
        idea.id === updatedIdea.id ? updatedIdea : idea
      ),
    })),
  
}))
