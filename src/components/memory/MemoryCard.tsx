import { colors } from '@/src/theme/colors';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export function MemoryCard() {
    return (
        <TouchableOpacity
            onPress={() => {
                router.push('/memory/1');
            }}
        >
            <View style={styles.card}>
                <View style={styles.image} />
                <Text style={styles.title}>Monserrate Adventure</Text>
                <Text>📍 Bogotá</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 20,
        marginBottom: 15,
    },
    image: {
        height: 150,
        borderRadius: 15,
        backgroundColor: colors.primary,
        marginBottom: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
    },
});
