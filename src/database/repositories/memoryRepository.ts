import { db } from '../db';
import { Memory } from '@/src/types/memory';

export const memoryRepository = {
    findAll() {
        return db.getAllSync<Memory>('SELECT * FROM memories ORDER BY datetime(createdAt) DESC');
    },

    findById(id: number) {
        return db.getFirstSync<Memory>('SELECT * FROM memories WHERE id = ?', [id]);
    },

    save(memory: Omit<Memory, 'id' | 'favorite'>) {
        db.runSync(
            `
            INSERT INTO memories(
                title,
                description,
                imageUri,
                latitude,
                longitude,
                locationName,
                createdAt
            )
            VALUES(
            ?,?,?,?,?,?,?
            )
            `,
            [
                memory.title,
                memory.description,
                memory.imageUri,
                memory.latitude,
                memory.longitude,
                memory.locationName,
                memory.createdAt,
            ],
        );
    },

    toggleFavorite(id: number, favorite: number) {
        db.runSync('UPDATE memories SET favorite = ? WHERE id = ?', [favorite ? 0 : 1, id]);
    },

    delete(id: number) {
        db.runSync('DELETE FROM memories WHERE id = ?', [id]);
    },
};
