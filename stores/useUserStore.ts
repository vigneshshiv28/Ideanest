import {create} from 'zustand';
import { User } from '@supabase/supabase-js'

interface UserStore{
    user: User | null;
    setUser: (user: User | null) => void;
    removeUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) =>{
    console.log("Store setUser called with:", user)
    set({ user })
},
  removeUser: () => set({ user: null }), 
}))


