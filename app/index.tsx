import { router } from 'expo-router';
import { useEffect } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
    FadeInDown,
    FadeInUp,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SplashScreen() {
    const drift = useSharedValue(0);

    useEffect(() => {
        drift.value = withRepeat(withTiming(1, { duration: 1800 }), -1, true);
    }, [drift]);

    const driftStyle = useAnimatedStyle(() => ({
        transform: [{ translateY: drift.value * -10 }],
    }));

    return (
        <SafeAreaView style={styles.screen}>
            <View style={styles.hero}>
                <Animated.View style={[styles.logo, driftStyle]}>
                    <Text style={styles.logoText}>TM</Text>
                </Animated.View>
                <Animated.Text entering={FadeInDown.duration(500)} style={styles.title}>
                    Travel Memories
                </Animated.Text>
                <Animated.Text entering={FadeInUp.delay(120).duration(500)} style={styles.subtitle}>
                    Captura viajes con camara, GPS, almacenamiento interno y galeria.
                </Animated.Text>
            </View>

            <Animated.View entering={FadeInUp.delay(240).duration(500)} style={styles.footer}>
                <Pressable style={styles.button} onPress={() => router.replace('/(tabs)/home')}>
                    <Text style={styles.buttonText}>Entrar a la app</Text>
                </Pressable>
            </Animated.View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: '#F8FAFC' },
    hero: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        backgroundColor: '#1E3A8A',
    },
    logo: {
        width: 92,
        height: 92,
        borderRadius: 46,
        backgroundColor: '#38BDF8',
        borderWidth: 5,
        borderColor: '#FFFFFF44',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    logoText: { color: '#FFFFFF', fontSize: 28, fontWeight: '900' },
    title: { color: '#FFFFFF', fontSize: 34, fontWeight: '900', textAlign: 'center' },
    subtitle: {
        color: '#DBEAFE',
        fontSize: 15,
        lineHeight: 22,
        textAlign: 'center',
        marginTop: 10,
        maxWidth: 320,
    },
    footer: { padding: 20, backgroundColor: '#FFFFFF' },
    requirements: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 18 },
    requirement: {
        overflow: 'hidden',
        borderRadius: 999,
        backgroundColor: '#F1F5F9',
        color: '#475569',
        fontSize: 12,
        fontWeight: '700',
        paddingHorizontal: 10,
        paddingVertical: 7,
    },
    button: {
        minHeight: 52,
        borderRadius: 26,
        backgroundColor: '#1E3A8A',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900' },
});
