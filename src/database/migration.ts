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
    locationName TEXT,
    createdAt TEXT,
    favorite INTEGER DEFAULT 0
    )
`);

    const columns = db.getAllSync<{ name: string }>('PRAGMA table_info(memories)');
    const hasLocationName = columns.some((column) => column.name === 'locationName');

    if (!hasLocationName) {
        db.execSync('ALTER TABLE memories ADD COLUMN locationName TEXT');
    }
}
