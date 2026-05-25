import * as Location from 'expo-location';

export type MemoryLocation = {
    latitude: number | null;
    longitude: number | null;
    locationName: string;
};

export async function getCurrentMemoryLocation(): Promise<MemoryLocation> {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
        return {
            latitude: null,
            longitude: null,
            locationName: 'Ubicacion sin permiso',
        };
    }

    const current = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
    });

    const { latitude, longitude } = current.coords;
    let locationName = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;

    try {
        const [address] = await Location.reverseGeocodeAsync({ latitude, longitude });
        const city = address?.city || address?.subregion || address?.region;
        const country = address?.country;

        if (city || country) {
            locationName = [city, country].filter(Boolean).join(', ');
        }
    } catch {
        // Coordinates are still useful when reverse geocoding is unavailable.
    }

    return { latitude, longitude, locationName };
}
