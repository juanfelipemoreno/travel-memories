import { colors } from '@/src/theme/colors';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function MemoryDetailScreen() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.hero} />

            <View style={styles.content}>
                <Text style={styles.title}>Monserrate Adventure</Text>

                <Text style={styles.location}>📍 Bogotá, Colombia</Text>

                <Text style={styles.description}>
                    An unforgettable hike to Monserrate with amazing views.
                </Text>

                <View style={styles.map} />

                <View style={styles.gallery}>
                    <View style={styles.thumb} />

                    <View style={styles.thumb} />

                    <View style={styles.thumb} />
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    hero: {
        height: 250,
        backgroundColor: colors.primary,
    },
    content: {
        padding: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
    },
    location: {
        marginTop: 10,
        fontSize: 16,
        color: colors.gray,
    },
    description: {
        marginTop: 20,
        lineHeight: 24,
    },
    map: {
        height: 120,
        marginTop: 20,
        borderRadius: 20,
        backgroundColor: '#DBEAFE',
    },
    gallery: {
        flexDirection: 'row',
        marginTop: 20,
        gap: 10,
    },
    thumb: {
        width: 70,
        height: 70,
        borderRadius: 15,
        backgroundColor: colors.sky,
    },
});
