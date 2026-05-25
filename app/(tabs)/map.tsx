import { useMemoryStore } from '@/src/store/memoryStore';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import Animated, { FadeInUp, useAnimatedStyle, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapScreen() {
    const memories = useMemoryStore((state) => state.memories);
    const loadMemories = useMemoryStore((state) => state.loadMemories);
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const bounce = useSharedValue(0);

    useFocusEffect(
        useCallback(() => {
            loadMemories();
            bounce.value = withRepeat(withSequence(withTiming(1, { duration: 600 }), withTiming(0, { duration: 600 })), -1, true);
        }, [bounce, loadMemories]),
    );

    const geotagged = useMemo(
        () => memories.filter((memory) => typeof memory.latitude === 'number' && typeof memory.longitude === 'number'),
        [memories],
    );

    const selected = geotagged.find((memory) => memory.id === selectedId) || geotagged[0];
    const initialRegion = {
        latitude: selected?.latitude || 4.711,
        longitude: selected?.longitude || -74.0721,
        latitudeDelta: 0.08,
        longitudeDelta: 0.08,
    };

    const pinStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: bounce.value * -6 }],
    }));

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.mapWrap}>
                <MapView style={StyleSheet.absoluteFill} initialRegion={initialRegion} region={selected ? {
                    latitude: selected.latitude || initialRegion.latitude,
                    longitude: selected.longitude || initialRegion.longitude,
                    latitudeDelta: 0.08,
                    longitudeDelta: 0.08,
                } : initialRegion}>
                    {geotagged.map((memory) => (
                        <Marker
                            key={memory.id}
                            coordinate={{ latitude: memory.latitude || 0, longitude: memory.longitude || 0 }}
                            onPress={() => setSelectedId(memory.id)}
                        >
                            <Animated.View style={[styles.marker, memory.id === selected?.id && pinStyle]}>
                                <Text style={styles.markerText}>TM</Text>
                            </Animated.View>
                        </Marker>
                    ))}
                </MapView>

                <View style={styles.searchPill}>
                    <Text style={styles.searchText}>{geotagged.length} recuerdos con GPS</Text>
                </View>
            </View>

            {selected ? (
                <Animated.View entering={FadeInUp.duration(360)} style={styles.card}>
                    <Image source={{ uri: selected.imageUri }} style={styles.cardImage} />
                    <View style={styles.cardBody}>
                        <Text style={styles.cardTitle} numberOfLines={1}>{selected.title}</Text>
                        <Text style={styles.cardMeta} numberOfLines={1}>{selected.locationName}</Text>
                        <Text style={styles.cardMeta}>
                            {selected.latitude?.toFixed(4)}, {selected.longitude?.toFixed(4)}
                        </Text>
                    </View>
                    <Pressable style={styles.openButton} onPress={() => router.push(`/memory/${selected.id}`)}>
                        <Text style={styles.openButtonText}>Abrir</Text>
                    </Pressable>
                </Animated.View>
            ) : (
                <View style={styles.empty}>
                    <Text style={styles.emptyTitle}>Mapa listo para tus viajes</Text>
                    <Text style={styles.emptyText}>Guarda un recuerdo con permiso de ubicacion para verlo como marcador.</Text>
                </View>
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F8FAFC' },
    mapWrap: { flex: 1, overflow: 'hidden', backgroundColor: '#DBEAFE' },
    searchPill: { position: 'absolute', top: 16, left: 16, right: 16, borderRadius: 22, backgroundColor: '#FFFFFFEE', paddingHorizontal: 16, minHeight: 44, justifyContent: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
    searchText: { color: '#0F172A', fontSize: 13, fontWeight: '800' },
    marker: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#1E3A8A', borderWidth: 3, borderColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
    markerText: { color: '#FFFFFF', fontSize: 11, fontWeight: '900' },
    card: { margin: 14, borderRadius: 12, padding: 10, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', flexDirection: 'row', alignItems: 'center', gap: 12 },
    cardImage: { width: 64, height: 64, borderRadius: 10, backgroundColor: '#DBEAFE' },
    cardBody: { flex: 1 },
    cardTitle: { color: '#0F172A', fontSize: 15, fontWeight: '900' },
    cardMeta: { color: '#64748B', fontSize: 12, marginTop: 3 },
    openButton: { borderRadius: 18, backgroundColor: '#1E3A8A', minHeight: 36, justifyContent: 'center', paddingHorizontal: 14 },
    openButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
    empty: { margin: 16, padding: 18, borderRadius: 12, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0' },
    emptyTitle: { color: '#0F172A', fontSize: 18, fontWeight: '900' },
    emptyText: { color: '#64748B', fontSize: 13, lineHeight: 19, marginTop: 6 },
});
