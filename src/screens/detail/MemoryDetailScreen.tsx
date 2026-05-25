import { memoryRepository } from '@/src/database/repositories/memoryRepository';
import { useMemoryStore } from '@/src/store/memoryStore';
import { Memory } from '@/src/types/memory';
import { formatMemoryDate } from '@/src/utils/date';
import * as MediaLibrary from 'expo-media-library';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MemoryDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const toggleFavorite = useMemoryStore((state) => state.toggleFavorite);
    const deleteMemory = useMemoryStore((state) => state.deleteMemory);
    const [memory, setMemory] = useState<Memory | null>(null);

    useEffect(() => {
        if (id) {
            setMemory(memoryRepository.findById(Number(id)));
        }
    }, [id]);

    if (!memory) {
        return (
            <SafeAreaView style={styles.center}>
                <Text style={styles.emptyTitle}>Recuerdo no encontrado</Text>
                <Pressable style={styles.primaryButton} onPress={() => router.replace('/(tabs)/home')}>
                    <Text style={styles.primaryButtonText}>Volver</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    const date = formatMemoryDate(memory.createdAt, {
        dateStyle: 'medium',
        timeStyle: 'short',
    });

    const refresh = () => setMemory(memoryRepository.findById(memory.id));

    const handleFavorite = () => {
        toggleFavorite(memory.id, memory.favorite);
        refresh();
    };

    const handleDelete = () => {
        Alert.alert('Eliminar recuerdo', 'Se eliminara el registro de la app.', [
            { text: 'Cancelar', style: 'cancel' },
            {
                text: 'Eliminar',
                style: 'destructive',
                onPress: () => {
                    deleteMemory(memory.id);
                    router.replace('/(tabs)/home');
                },
            },
        ]);
    };

    const handleExport = async () => {
        const { status } = await MediaLibrary.requestPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Permiso requerido', 'Activa permisos para guardar la foto en la galeria.');
            return;
        }

        await MediaLibrary.saveToLibraryAsync(memory.imageUri);
        Alert.alert('Exportado', 'La foto se guardo en la galeria del dispositivo.');
    };

    const handleShare = async () => {
        await Share.share({
            title: memory.title,
            message: `${memory.title}\n${memory.description}\n${memory.locationName}`,
            url: memory.imageUri,
        });
    };

    return (
        <SafeAreaView style={styles.screen}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Animated.View entering={FadeIn.duration(420)} style={styles.hero}>
                    <Image source={{ uri: memory.imageUri }} style={styles.heroImage} />
                    <View style={styles.heroOverlay} />
                    <Pressable style={styles.backButton} onPress={() => router.back()}>
                        <Text style={styles.backText}>Volver</Text>
                    </Pressable>
                    <View style={styles.heroText}>
                        <Text style={styles.title}>{memory.title}</Text>
                        <Text style={styles.location}>{memory.locationName || 'Sin ubicacion'}</Text>
                    </View>
                </Animated.View>

                <Animated.View entering={FadeInDown.delay(100).duration(420)} style={styles.body}>
                    <View style={styles.chips}>
                        <Text style={styles.chip}>{date}</Text>
                        <Text style={styles.chip}>1 foto</Text>
                        <Text style={styles.chip}>{memory.favorite ? 'Favorito' : 'Normal'}</Text>
                    </View>

                    <Text style={styles.sectionTitle}>Descripcion</Text>
                    <Text style={styles.description}>{memory.description || 'Este recuerdo no tiene descripcion.'}</Text>

                    <Text style={styles.sectionTitle}>Datos nativos</Text>
                    <View style={styles.nativeBox}>
                        <Text style={styles.nativeText}>Foto: almacenada como archivo interno</Text>
                        <Text style={styles.nativeText}>Base de datos: registro SQLite local</Text>
                        <Text style={styles.nativeText}>
                            GPS: {memory.latitude?.toFixed(5) || 'N/A'}, {memory.longitude?.toFixed(5) || 'N/A'}
                        </Text>
                    </View>

                    <View style={styles.actions}>
                        <Pressable style={styles.primaryButton} onPress={handleFavorite}>
                            <Text style={styles.primaryButtonText}>{memory.favorite ? 'Quitar favorito' : 'Marcar favorito'}</Text>
                        </Pressable>
                        <Pressable style={styles.secondaryButton} onPress={handleExport}>
                            <Text style={styles.secondaryButtonText}>Exportar</Text>
                        </Pressable>
                    </View>
                    <View style={styles.actions}>
                        <Pressable style={styles.secondaryButton} onPress={handleShare}>
                            <Text style={styles.secondaryButtonText}>Compartir</Text>
                        </Pressable>
                        <Pressable style={styles.dangerButton} onPress={handleDelete}>
                            <Text style={styles.dangerButtonText}>Eliminar</Text>
                        </Pressable>
                    </View>
                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F8FAFC' },
    center: { flex: 1, backgroundColor: '#F8FAFC', justifyContent: 'center', padding: 24 },
    hero: { height: 310, backgroundColor: '#DBEAFE' },
    heroImage: { width: '100%', height: '100%' },
    heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(15,23,42,0.34)' },
    backButton: { position: 'absolute', top: 14, left: 14, minHeight: 40, borderRadius: 20, backgroundColor: 'rgba(15,23,42,0.72)', justifyContent: 'center', paddingHorizontal: 14 },
    backText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
    heroText: { position: 'absolute', left: 18, right: 18, bottom: 18 },
    title: { color: '#FFFFFF', fontSize: 27, fontWeight: '900' },
    location: { color: '#DBEAFE', fontSize: 14, marginTop: 5, fontWeight: '700' },
    body: { padding: 16 },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
    chip: { overflow: 'hidden', borderRadius: 999, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', color: '#475569', fontSize: 12, fontWeight: '700', paddingHorizontal: 10, paddingVertical: 6 },
    sectionTitle: { color: '#0F172A', fontSize: 16, fontWeight: '900', marginBottom: 8, marginTop: 4 },
    description: { color: '#475569', fontSize: 14, lineHeight: 22, marginBottom: 18 },
    nativeBox: { borderRadius: 12, padding: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E2E8F0', marginBottom: 16 },
    nativeText: { color: '#475569', fontSize: 13, lineHeight: 22, fontWeight: '600' },
    actions: { flexDirection: 'row', gap: 10, marginBottom: 10 },
    primaryButton: { flex: 1, minHeight: 48, borderRadius: 24, backgroundColor: '#1E3A8A', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 14 },
    primaryButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
    secondaryButton: { flex: 1, minHeight: 48, borderRadius: 24, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#CBD5E1', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 14 },
    secondaryButtonText: { color: '#1E3A8A', fontSize: 13, fontWeight: '800' },
    dangerButton: { flex: 1, minHeight: 48, borderRadius: 24, backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FECACA', justifyContent: 'center', alignItems: 'center', paddingHorizontal: 14 },
    dangerButtonText: { color: '#B91C1C', fontSize: 13, fontWeight: '800' },
    emptyTitle: { color: '#0F172A', fontSize: 20, fontWeight: '900', marginBottom: 14 },
});
