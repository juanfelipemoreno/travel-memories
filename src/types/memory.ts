export interface Memory {
    id: number;
    title: string;
    description: string;
    imageUri: string;
    latitude: number | null;
    longitude: number | null;
    locationName: string;
    createdAt: string;
    favorite: number;
}
