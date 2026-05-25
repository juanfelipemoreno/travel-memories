import { Directory, File, Paths } from 'expo-file-system';

const memoriesDirectory = new Directory(Paths.document, 'memories');

export function ensureMemoriesDirectory() {
    if (!memoriesDirectory.exists) {
        memoriesDirectory.create({ intermediates: true });
    }
}

export function persistPhotoToInternalStorage(sourceUri: string) {
    ensureMemoriesDirectory();

    const extension = sourceUri.split('.').pop()?.split('?')[0] || 'jpg';
    const fileName = `memory-${Date.now()}.${extension}`;
    const source = new File(sourceUri);
    const destination = new File(memoriesDirectory, fileName);

    source.copy(destination);
    return destination.uri;
}
