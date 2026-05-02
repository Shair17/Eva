import { create } from 'zustand';

interface NumberStoreState {
  number: number;
  setNumber: (value: number) => void;
  increment: () => void;
  decrement: () => void;
}

export const useNumberStore = create<NumberStoreState>(set => ({
  number: 0,
  setNumber: (value: number) => set({ number: value }),
  increment: () => set(state => ({ number: state.number + 1 })),
  decrement: () => set(state => ({ number: state.number - 1 })),
}));
