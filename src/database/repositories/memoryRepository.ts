import { db } from '../db';

export const memoryRepository = {
    findAll() {
        return db.getAllSync('SELECT * FROM memories');
    },

    save(memory: any) {
        db.runSync(
            `
            INSERT INTO memories(
                title,
                description,
                imageUri,
                latitude,
                longitude,
                createdAt
            )
            VALUES(
            ?,?,?,?,?,?
            )
            `,
            [
                memory.title,
                memory.description,
                memory.imageUri,
                memory.latitude,
                memory.longitude,
                memory.createdAt,
            ],
        );
    },
};
