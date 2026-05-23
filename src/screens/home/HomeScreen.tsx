import { MemoryCard } from '@/src/components/memory/MemoryCard';
import { memoryRepository } from '@/src/database/repositories/memoryRepository';
import { colors } from '@/src/theme/colors';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
    useEffect(() => {
        memoryRepository.save({
            title: 'Monserrate',
            description: 'Amazing',
            imageUri: '',
            latitude: 4.605,
            longitude: -74.067,
            createdAt: new Date(),
        });
    }, []);

    const data = memoryRepository.findAll();
    console.log(data);

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Bienvenido a tu viaje </Text>
            <Text style={styles.subtitle}>Recuerdos recientes</Text>
            <ScrollView>
                <MemoryCard />

                <MemoryCard />

                <MemoryCard />
            </ScrollView>
            <TouchableOpacity style={styles.fab}>
                <Text>📷</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: colors.text,
    },
    subtitle: {
        marginTop: 10,
        fontSize: 18,
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 20,
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
});
