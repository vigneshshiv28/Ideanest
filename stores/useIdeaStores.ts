
import { create } from 'zustand'
import { Idea } from '@/types/ideas'

interface IdeaStore {

  homeIdeas: Idea[]
  trendingIdeas: Idea[]
  
 
  homePage: number
  trendingPage: number
  homeHasMore: boolean
  trendingHasMore: boolean


  setHomeIdeas: (ideas: Idea[]) => void
  addHomeIdeas: (ideas: Idea[]) => void
  setTrendingIdeas: (ideas: Idea[]) => void
  addTrendingIdeas: (ideas: Idea[]) => void
  
  setHomeHasMore: (hasMore: boolean) => void
  setTrendingHasMore: (hasMore: boolean) => void
  
  incrementHomePage: () => void
  incrementTrendingPage: () => void

  updateIdea: (updatedIdea: Idea) => void
  recalculateUpvoteStatus: (userId: string | undefined) => void
  resetState: () => void
}

export const useIdeaStore = create<IdeaStore>((set) => ({
  homeIdeas: [],
  trendingIdeas: [],
  homePage: 0,
  trendingPage: 0,
  homeHasMore: true,
  trendingHasMore: true,

  setHomeIdeas: (ideas) => set({ homeIdeas: ideas }),
  addHomeIdeas: (ideas) => set((state) => ({ homeIdeas: [...state.homeIdeas, ...ideas] })),
  
  setTrendingIdeas: (ideas) => set({ trendingIdeas: ideas }),
  addTrendingIdeas: (ideas) => set((state) => ({ trendingIdeas: [...state.trendingIdeas, ...ideas] })),

  setHomeHasMore: (hasMore) => set({ homeHasMore: hasMore }),
  setTrendingHasMore: (hasMore) => set({ trendingHasMore: hasMore }),

  incrementHomePage: () => set((state) => ({ homePage: state.homePage + 1 })),
  incrementTrendingPage: () => set((state) => ({ trendingPage: state.trendingPage + 1 })),

  updateIdea: (updatedIdea) =>
    set((state) => ({
      homeIdeas: state.homeIdeas.map((idea) =>
        idea.id === updatedIdea.id ? updatedIdea : idea
      ),
      trendingIdeas: state.trendingIdeas.map((idea) =>
        idea.id === updatedIdea.id ? updatedIdea : idea
      ),
    })),

  recalculateUpvoteStatus: (userId) =>
    set((state) => ({
      
      homeIdeas: state.homeIdeas.map((idea) => ({
        ...idea,
        isUpvoted: userId ? idea.voterIds.includes(userId) : false,
      })),
      
      trendingIdeas: state.trendingIdeas.map((idea) => ({
        
        ...idea,
        isUpvoted: userId ? idea.voterIds.includes(userId) : false,
      })),
    })),

  resetState: () => set({
    homeIdeas: [],
    trendingIdeas: [],
    homePage: 0,
    trendingPage: 0,
    homeHasMore: true,
    trendingHasMore: true,
  }),
}));