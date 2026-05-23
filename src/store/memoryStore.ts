import { create } from 'zustand';

export const useMemoryStore = create((set) => ({
    memories: [],

    setMemories: (data: any) => {
        set({
            memories: data,
        });
    },
}));
