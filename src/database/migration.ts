import { db } from './db';

export function initializeDatabase() {
    db.execSync(`
    CREATE TABLE IF NOT EXISTS memories(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    imageUri TEXT,
    latitude REAL,
    longitude REAL,
    createdAt TEXT,
    favorite INTEGER DEFAULT 0
    )
`);
}
