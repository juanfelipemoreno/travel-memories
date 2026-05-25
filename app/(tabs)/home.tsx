import { MemoryCard } from '@/src/components/memory/MemoryCard';
import { useMemoryStore } from '@/src/store/memoryStore';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    const memories = useMemoryStore((state) => state.memories);
    const loadMemories = useMemoryStore((state) => state.loadMemories);

    useFocusEffect(
        useCallback(() => {
            loadMemories();
        }, [loadMemories]),
    );

    const stats = useMemo(() => {
        const locations = new Set(memories.map((memory) => memory.locationName).filter(Boolean));
        return { total: memories.length, locations: locations.size };
    }, [memories]);

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
                <Animated.View entering={FadeInDown.duration(450)} style={styles.header}>
                    <View>
                        <Text style={styles.kicker}>Travel Memories</Text>
                        <Text style={styles.title}>Tus recuerdos de viaje</Text>
                    </View>
                    <Pressable
                        style={styles.cameraButton}
                        onPress={() => router.push('/(tabs)/camera')}
                    >
                        <Text style={styles.cameraButtonText}>Camara</Text>
                    </Pressable>
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(120).duration(450)} style={styles.stats}>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats.total}</Text>
                        <Text style={styles.statLabel}>recuerdos</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>{stats.locations}</Text>
                        <Text style={styles.statLabel}>lugares</Text>
                    </View>
                    <View style={styles.statItem}>
                        <Text style={styles.statNumber}>4</Text>
                        <Text style={styles.statLabel}>funciones nativas</Text>
                    </View>
                </Animated.View>

                <View style={styles.sectionRow}>
                    <Text style={styles.sectionTitle}>Recientes</Text>
                </View>

                {memories.length === 0 ? (
                    <View style={styles.empty}>
                        <Text style={styles.emptyTitle}>Aun no hay recuerdos</Text>
                        <Text style={styles.emptyText}>
                            Toma una foto, agrega detalles y guardala en el almacenamiento interno.
                        </Text>
                        <Pressable
                            style={styles.primaryButton}
                            onPress={() => router.push('/(tabs)/camera')}
                        >
                            <Text style={styles.primaryButtonText}>Crear primer recuerdo</Text>
                        </Pressable>
                    </View>
                ) : (
                    memories.map((memory, index) => (
                        <MemoryCard key={memory.id} memory={memory} index={index} />
                    ))
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F8FAFC' },
    content: { paddingBottom: 28 },
    header: {
        paddingHorizontal: 18,
        paddingVertical: 16,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    kicker: { color: '#38BDF8', fontSize: 12, fontWeight: '800', textTransform: 'uppercase' },
    title: { color: '#0F172A', fontSize: 23, fontWeight: '900', marginTop: 2 },
    cameraButton: {
        minHeight: 42,
        borderRadius: 21,
        backgroundColor: '#1E3A8A',
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    cameraButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    stats: {
        margin: 16,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        flexDirection: 'row',
        overflow: 'hidden',
    },
    statItem: {
        flex: 1,
        paddingVertical: 16,
        alignItems: 'center',
        borderRightWidth: 1,
        borderRightColor: '#E2E8F0',
    },
    statNumber: { color: '#1E3A8A', fontSize: 22, fontWeight: '900' },
    statLabel: {
        color: '#64748B',
        fontSize: 11,
        fontWeight: '700',
        marginTop: 3,
        textAlign: 'center',
    },
    sectionRow: {
        paddingHorizontal: 16,
        paddingBottom: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 12,
    },
    sectionTitle: { color: '#0F172A', fontSize: 16, fontWeight: '900' },
    sectionHint: { flex: 1, color: '#64748B', fontSize: 11, textAlign: 'right' },
    empty: {
        margin: 16,
        padding: 20,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        backgroundColor: '#FFFFFF',
    },
    emptyTitle: { color: '#0F172A', fontSize: 19, fontWeight: '900', marginBottom: 8 },
    emptyText: { color: '#64748B', fontSize: 14, lineHeight: 21, marginBottom: 18 },
    primaryButton: {
        minHeight: 48,
        borderRadius: 24,
        backgroundColor: '#1E3A8A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
});
