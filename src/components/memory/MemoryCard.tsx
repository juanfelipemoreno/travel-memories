import { Memory } from '@/src/types/memory';
import { formatMemoryDate } from '@/src/utils/date';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInUp, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type MemoryCardProps = {
    memory: Memory;
    index?: number;
};

export function MemoryCard({ memory, index = 0 }: MemoryCardProps) {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const date = formatMemoryDate(memory.createdAt, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    });

    return (
        <Animated.View entering={FadeInUp.delay(index * 90).springify()} style={animatedStyle}>
            <Pressable
                onPress={() => router.push(`/memory/${memory.id}`)}
                onPressIn={() => {
                    scale.value = withSpring(0.98);
                }}
                onPressOut={() => {
                    scale.value = withSpring(1);
                }}
                style={styles.card}
            >
                <Image source={{ uri: memory.imageUri }} style={styles.image} />
                <View style={styles.overlay}>
                    <Text style={styles.location}>{memory.locationName || 'Sin ubicacion'}</Text>
                </View>
                <View style={styles.body}>
                    <View style={styles.titleRow}>
                        <Text style={styles.title} numberOfLines={1}>
                            {memory.title}
                        </Text>
                        <Text style={styles.favorite}>{memory.favorite ? 'Favorito' : 'Nuevo'}</Text>
                    </View>
                    <Text style={styles.description} numberOfLines={2}>
                        {memory.description || 'Sin descripcion'}
                    </Text>
                    <View style={styles.metaRow}>
                        <Text style={styles.meta}>1 foto</Text>
                        <Text style={styles.meta}>{date}</Text>
                    </View>
                </View>
            </Pressable>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    card: {
        marginHorizontal: 16,
        marginBottom: 16,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    image: { height: 170, width: '100%', backgroundColor: '#DBEAFE' },
    overlay: { position: 'absolute', top: 12, left: 12, right: 12 },
    location: {
        alignSelf: 'flex-start',
        overflow: 'hidden',
        borderRadius: 999,
        backgroundColor: 'rgba(15,23,42,0.72)',
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '700',
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    body: { padding: 14 },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    title: { flex: 1, color: '#0F172A', fontSize: 17, fontWeight: '800' },
    favorite: { color: '#1E3A8A', fontSize: 11, fontWeight: '800' },
    description: { color: '#64748B', fontSize: 13, lineHeight: 18, marginTop: 6 },
    metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#E2E8F0' },
    meta: { color: '#64748B', fontSize: 12, fontWeight: '600' },
});
