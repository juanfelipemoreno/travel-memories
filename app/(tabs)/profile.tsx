import { useMemoryStore } from '@/src/store/memoryStore';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProfileScreen() {
    const memories = useMemoryStore((state) => state.memories);
    const loadMemories = useMemoryStore((state) => state.loadMemories);

    useFocusEffect(
        useCallback(() => {
            loadMemories();
        }, [loadMemories]),
    );

    const stats = useMemo(() => {
        const locations = new Set(memories.map((memory) => memory.locationName).filter(Boolean));
        const favorites = memories.filter((memory) => memory.favorite).length;

        return {
            memories: memories.length,
            locations: locations.size,
            photos: memories.length,
            favorites,
        };
    }, [memories]);

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <Animated.View entering={FadeInDown.duration(420)} style={styles.header}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>TM</Text>
                    </View>
                    <Text style={styles.name}>Viajero Travel Memories</Text>
                    <Text style={styles.handle}>Tus Recuerdos</Text>
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(120).duration(420)} style={styles.stats}>
                    <View style={styles.stat}>
                        <Text style={styles.statNumber}>{stats.memories}</Text>
                        <Text style={styles.statLabel}>Recuerdos</Text>
                    </View>
                    <View style={styles.stat}>
                        <Text style={styles.statNumber}>{stats.locations}</Text>
                        <Text style={styles.statLabel}>Lugares</Text>
                    </View>
                    <View style={styles.stat}>
                        <Text style={styles.statNumber}>{stats.photos}</Text>
                        <Text style={styles.statLabel}>Fotos</Text>
                    </View>
                    <View style={styles.stat}>
                        <Text style={styles.statNumber}>{stats.favorites}</Text>
                        <Text style={styles.statLabel}>Favoritos</Text>
                    </View>
                </Animated.View>

                <Text style={styles.sectionTitle}>Galeria interna</Text>
                <View style={styles.grid}>
                    {memories.slice(0, 9).map((memory, index) => (
                        <Animated.View
                            key={memory.id}
                            entering={FadeInUp.delay(index * 60).springify()}
                            style={styles.tile}
                        >
                            <TouchableOpacity onPress={() => router.push(`/memory/${memory.id}`)}>
                                <Image source={{ uri: memory.imageUri }} style={styles.tileImage} />
                            </TouchableOpacity>
                        </Animated.View>
                    ))}
                    {memories.length === 0 ? (
                        <View style={styles.empty}>
                            <Text style={styles.emptyTitle}>Sin fotos guardadas</Text>
                            <Text style={styles.emptyText}>
                                Las fotos apareceran aqui despues de usar la camara.
                            </Text>
                        </View>
                    ) : null}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F8FAFC' },
    content: { paddingBottom: 28 },
    header: {
        backgroundColor: '#1E3A8A',
        paddingHorizontal: 18,
        paddingTop: 28,
        paddingBottom: 38,
        alignItems: 'center',
    },
    avatar: {
        width: 84,
        height: 84,
        borderRadius: 42,
        backgroundColor: '#38BDF8',
        borderWidth: 4,
        borderColor: '#FFFFFF55',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarText: { color: '#FFFFFF', fontSize: 25, fontWeight: '900' },
    name: { color: '#FFFFFF', fontSize: 21, fontWeight: '900', marginTop: 12 },
    handle: { color: '#DBEAFE', fontSize: 13, marginTop: 4, textAlign: 'center' },
    stats: {
        margin: 16,
        marginTop: -24,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        flexDirection: 'row',
        overflow: 'hidden',
    },
    stat: {
        flex: 1,
        paddingVertical: 15,
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: '#E2E8F0',
    },
    statNumber: { color: '#1E3A8A', fontSize: 20, fontWeight: '900' },
    statLabel: { color: '#64748B', fontSize: 11, marginTop: 4, fontWeight: '700' },
    sectionTitle: {
        marginHorizontal: 16,
        marginBottom: 10,
        color: '#0F172A',
        fontSize: 16,
        fontWeight: '900',
    },
    grid: { marginHorizontal: 16, flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
    tile: {
        width: '32%',
        aspectRatio: 1,
        borderRadius: 10,
        overflow: 'hidden',
        backgroundColor: '#DBEAFE',
    },
    tileImage: { width: '100%', height: '100%' },
    empty: {
        width: '100%',
        padding: 18,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    emptyTitle: { color: '#0F172A', fontSize: 17, fontWeight: '900' },
    emptyText: { color: '#64748B', fontSize: 13, marginTop: 6 },
    requirements: {
        margin: 16,
        padding: 16,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    requirementsTitle: { color: '#0F172A', fontSize: 16, fontWeight: '900', marginBottom: 10 },
    requirement: { color: '#475569', fontSize: 13, lineHeight: 22, fontWeight: '600' },
});
