import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type HabitType = 'study' | 'water' | 'walk' | 'eye-break' | 'sleep';

export interface Habit {
  id: string;
  type: HabitType;
  label: string;
  icon: string;
  energy: number;
  count: number;
}

interface Friend {
  id: string;
  name: string;
  avatar: string;
  score: number;
  status: 'online' | 'offline';
  lastActive: string;
}

interface AppState {
  screenTime: number; // in minutes
  orbitScore: number;
  habits: Habit[];
  friends: Friend[];
  textSize: 'normal' | 'large';
  highContrast: boolean;
  
  // Actions
  addScreenTime: (minutes: number) => void;
  completeHabit: (id: string) => void;
  addFocusMinutes: (minutes: number) => void;
  resetDaily: () => void;
  sendBoost: (friendId: string) => void;
  toggleTextSize: () => void;
  toggleHighContrast: () => void;
}

const INITIAL_HABITS: Habit[] = [
  { id: '1', type: 'study', label: 'Study Session', icon: 'FaBook', energy: 15, count: 0 },
  { id: '2', type: 'water', label: 'Drink Water', icon: 'FaTint', energy: 5, count: 0 },
  { id: '3', type: 'walk', label: 'Movement Break', icon: 'FaWalking', energy: 10, count: 0 },
  { id: '4', type: 'eye-break', label: 'Eye Break', icon: 'FaEye', energy: 5, count: 0 },
  { id: '5', type: 'sleep', label: 'Sleep on Time', icon: 'FaMoon', energy: 20, count: 0 },
];

const MOCK_FRIENDS: Friend[] = [
  { id: '1', name: 'Alex', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', score: 85, status: 'online', lastActive: 'Now' },
  { id: '2', name: 'Sam', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam', score: 62, status: 'offline', lastActive: '2h ago' },
  { id: '3', name: 'Jordan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan', score: 94, status: 'online', lastActive: '5m ago' },
  { id: '4', name: 'Taylor', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor', score: 45, status: 'offline', lastActive: '1d ago' },
];

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      screenTime: 120, // Initial mock value
      orbitScore: 75,
      habits: INITIAL_HABITS,
      friends: MOCK_FRIENDS,
      textSize: 'normal',
      highContrast: false,

      addScreenTime: (minutes) => set((state) => {
        // Simple formula: more screen time = lower score (capped at 0)
        // Every 30 mins reduces score by 1
        const penalty = Math.floor(minutes / 30);
        const newScore = Math.max(0, Math.min(100, state.orbitScore - penalty));
        return { 
          screenTime: state.screenTime + minutes,
          orbitScore: newScore
        };
      }),

      completeHabit: (id) => set((state) => {
        const habitIndex = state.habits.findIndex(h => h.id === id);
        if (habitIndex === -1) return state;

        const newHabits = [...state.habits];
        newHabits[habitIndex] = {
          ...newHabits[habitIndex],
          count: newHabits[habitIndex].count + 1
        };

        // Increase score based on habit energy
        const newScore = Math.min(100, state.orbitScore + newHabits[habitIndex].energy);

        return {
          habits: newHabits,
          orbitScore: newScore
        };
      }),

      addFocusMinutes: (minutes) => set((state) => {
        // Focus sessions boost score significantly (e.g. 1 point per 5 mins)
        const boost = Math.floor(minutes / 5);
        const newScore = Math.min(100, state.orbitScore + boost);
        return { orbitScore: newScore };
      }),

      resetDaily: () => set({
        screenTime: 0,
        habits: INITIAL_HABITS,
        orbitScore: 80 // Reset to baseline
      }),

      sendBoost: (friendId) => {
        // Visual effect logic would be handled in component
        console.log(`Boost sent to ${friendId}`);
      },
      
      toggleTextSize: () => set((state) => ({ 
        textSize: state.textSize === 'normal' ? 'large' : 'normal' 
      })),
      
      toggleHighContrast: () => set((state) => ({ 
        highContrast: !state.highContrast 
      })),
    }),
    {
      name: 'orbit-storage',
    }
  )
);
