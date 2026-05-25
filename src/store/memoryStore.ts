import { create } from 'zustand';
import { memoryRepository } from '@/src/database/repositories/memoryRepository';
import { Memory } from '@/src/types/memory';

type MemoryStore = {
    memories: Memory[];
    loadMemories: () => void;
    addMemory: (memory: Omit<Memory, 'id' | 'favorite'>) => void;
    toggleFavorite: (id: number, favorite: number) => void;
    deleteMemory: (id: number) => void;
};

export const useMemoryStore = create<MemoryStore>((set, get) => ({
    memories: [],

    loadMemories: () => {
        set({ memories: memoryRepository.findAll() });
    },

    addMemory: (memory) => {
        memoryRepository.save(memory);
        get().loadMemories();
    },

    toggleFavorite: (id, favorite) => {
        memoryRepository.toggleFavorite(id, favorite);
        get().loadMemories();
    },

    deleteMemory: (id) => {
        memoryRepository.delete(id);
        get().loadMemories();
    },
}));
