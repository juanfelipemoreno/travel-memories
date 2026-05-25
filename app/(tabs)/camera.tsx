import { getCurrentMemoryLocation, MemoryLocation } from '@/src/services/location/locationService';
import { persistPhotoToInternalStorage } from '@/src/services/storage/fileService';
import { useMemoryStore } from '@/src/store/memoryStore';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import Animated, {
    Easing,
    FadeIn,
    interpolate,
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export default function CameraScreen() {
    const cameraRef = useRef<CameraView>(null);
    const addMemory = useMemoryStore((state) => state.addMemory);
    const [permission, requestPermission] = useCameraPermissions();
    const [facing, setFacing] = useState<CameraType>('back');
    const [flashEnabled, setFlashEnabled] = useState(false);
    const [photoUri, setPhotoUri] = useState<string | null>(null);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [saving, setSaving] = useState(false);
    const [location, setLocation] = useState<MemoryLocation>({
        latitude: null,
        longitude: null,
        locationName: 'Detectando ubicacion...',
    });

    const pulse = useSharedValue(0);
    const shutter = useSharedValue(1);

    useEffect(() => {
        resetForm();

        pulse.value = withRepeat(
            withTiming(1, { duration: 1500, easing: Easing.inOut(Easing.ease) }),
            -1,
            true,
        );

        getCurrentMemoryLocation()
            .then(setLocation)
            .catch(() => {
                setLocation({
                    latitude: null,
                    longitude: null,
                    locationName: 'Ubicacion no disponible',
                });
            });
    }, [pulse]);

    const focusStyle = useAnimatedStyle(() => ({
        opacity: interpolate(pulse.value, [0, 1], [0.35, 1]),
        transform: [{ scale: interpolate(pulse.value, [0, 1], [0.94, 1.04]) }],
    }));

    const shutterStyle = useAnimatedStyle(() => ({
        transform: [{ scale: shutter.value }],
    }));

    const takePhoto = async () => {
        if (!cameraRef.current || saving) {
            return;
        }

        shutter.value = withSequence(
            withTiming(0.82, { duration: 90 }),
            withTiming(1, { duration: 180 }),
        );
        const captured = await cameraRef.current.takePictureAsync({ quality: 0.85 });

        if (captured?.uri) {
            setPhotoUri(captured.uri);
            setTitle((value) => value || `Recuerdo ${new Date().toLocaleDateString('es-CO')}`);
        }
    };

    const saveMemory = async () => {
        if (!photoUri) {
            Alert.alert('Falta la foto', 'Toma una foto antes de guardar el recuerdo.');
            return;
        }

        if (!title.trim()) {
            Alert.alert('Falta el titulo', 'Escribe un titulo corto para identificar el recuerdo.');
            return;
        }

        setSaving(true);

        try {
            const internalUri = persistPhotoToInternalStorage(photoUri);

            addMemory({
                title: title.trim(),
                description: description.trim(),
                imageUri: internalUri,
                latitude: location.latitude,
                longitude: location.longitude,
                locationName: location.locationName,
                createdAt: new Date().toISOString(),
            });

            Alert.alert('Recuerdo guardado', 'La foto quedo almacenada dentro de la app.', [
                {
                    text: 'Ver inicio',
                    onPress: () => {
                        router.replace('/(tabs)/home');
                        resetForm();
                    },
                },
                { text: 'Crear otro', onPress: resetForm },
            ]);
        } catch (error) {
            Alert.alert('No se pudo guardar', 'Revisa permisos y vuelve a intentarlo.');
        } finally {
            setSaving(false);
        }
    };

    const exportToGallery = async () => {
        if (!photoUri) {
            Alert.alert('Sin foto', 'Primero toma una foto para exportarla.');
            return;
        }

        const { status } = await MediaLibrary.requestPermissionsAsync();

        if (status !== 'granted') {
            Alert.alert('Permiso requerido', 'Necesitamos permiso para guardar en la galeria.');
            return;
        }

        await MediaLibrary.saveToLibraryAsync(photoUri);
        Alert.alert('Exportada', 'La foto tambien se guardo en la galeria del dispositivo.');
    };

    const resetForm = () => {
        setPhotoUri(null);
        setTitle('');
        setDescription('');
    };

    if (!permission) {
        return <View style={styles.center} />;
    }

    if (!permission.granted) {
        return (
            <SafeAreaView style={styles.permission}>
                <Text style={styles.permissionTitle}>Travel Memories necesita la camara</Text>
                <Text style={styles.permissionText}>
                    La camara es obligatoria para capturar recuerdos durante la sustentacion.
                </Text>
                <Pressable style={styles.primaryButton} onPress={requestPermission}>
                    <Text style={styles.primaryButtonText}>Permitir camara</Text>
                </Pressable>
            </SafeAreaView>
        );
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <View style={styles.preview}>
                <CameraView
                    ref={cameraRef}
                    style={StyleSheet.absoluteFill}
                    facing={facing}
                    flash={flashEnabled ? 'on' : 'off'}
                    enableTorch={flashEnabled}
                    mode="picture"
                />

                <SafeAreaView style={styles.topBar}>
                    <Pressable
                        style={styles.circleButton}
                        onPress={() => {
                            router.replace('/(tabs)/home');
                            resetForm();
                        }}
                    >
                        <Text style={styles.iconText}>X</Text>
                    </Pressable>
                    <View style={styles.topActions}>
                        <Pressable
                            style={styles.circleButton}
                            onPress={() => setFlashEnabled((value) => !value)}
                        >
                            <Text style={styles.iconText}>
                                {flashEnabled ? 'Flash on' : 'Flash'}
                            </Text>
                        </Pressable>
                        <Pressable style={styles.circleButton} onPress={exportToGallery}>
                            <Text style={styles.iconText}>Exportar</Text>
                        </Pressable>
                    </View>
                </SafeAreaView>

                <Animated.View style={[styles.focusBox, focusStyle]} pointerEvents="none">
                    <View style={[styles.corner, styles.cornerTopLeft]} />
                    <View style={[styles.corner, styles.cornerTopRight]} />
                    <View style={[styles.corner, styles.cornerBottomLeft]} />
                    <View style={[styles.corner, styles.cornerBottomRight]} />
                </Animated.View>

                <Animated.View entering={FadeIn.duration(450)} style={styles.panel}>
                    <View style={styles.shutterRow}>
                        <View style={styles.thumbnail}>
                            {photoUri ? (
                                <Image source={{ uri: photoUri }} style={styles.thumbnailImage} />
                            ) : null}
                        </View>
                        <AnimatedPressable
                            style={[styles.shutterButton, shutterStyle]}
                            onPress={takePhoto}
                        >
                            <View style={styles.shutterInner} />
                        </AnimatedPressable>
                        <Pressable
                            style={styles.flipButton}
                            onPress={() =>
                                setFacing((value) => (value === 'back' ? 'front' : 'back'))
                            }
                        >
                            <Text style={styles.flipText}>Girar</Text>
                        </Pressable>
                    </View>

                    <TextInput
                        value={title}
                        onChangeText={setTitle}
                        placeholder="Titulo del recuerdo"
                        placeholderTextColor="#94A3B8"
                        style={styles.input}
                    />
                    <TextInput
                        value={description}
                        onChangeText={setDescription}
                        placeholder="Descripcion o detalle especial"
                        placeholderTextColor="#94A3B8"
                        multiline
                        style={[styles.input, styles.textArea]}
                    />
                    <Text style={styles.location}>Ubicacion: {location.locationName}</Text>

                    <Pressable
                        style={[styles.primaryButton, saving && styles.disabled]}
                        onPress={saveMemory}
                        disabled={saving}
                    >
                        <Text style={styles.primaryButtonText}>
                            {saving ? 'Guardando...' : 'Guardar en almacenamiento interno'}
                        </Text>
                    </Pressable>
                </Animated.View>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    center: { flex: 1, backgroundColor: '#020617' },
    permission: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#F8FAFC' },
    permissionTitle: { color: '#0F172A', fontSize: 24, fontWeight: '800', marginBottom: 12 },
    permissionText: { color: '#64748B', fontSize: 15, lineHeight: 22, marginBottom: 24 },
    preview: { flex: 1 },
    topBar: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 16,
        paddingTop: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    topActions: { flexDirection: 'row', gap: 8 },
    circleButton: {
        minWidth: 44,
        minHeight: 44,
        borderRadius: 22,
        paddingHorizontal: 12,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(15,23,42,0.72)',
    },
    iconText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
    focusBox: {
        position: 'absolute',
        top: '28%',
        alignSelf: 'center',
        width: 190,
        height: 190,
    },
    corner: { position: 'absolute', width: 34, height: 34, borderColor: '#FFFFFF' },
    cornerTopLeft: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3 },
    cornerTopRight: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3 },
    cornerBottomLeft: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3 },
    cornerBottomRight: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3 },
    panel: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        padding: 18,
        paddingBottom: 24,
        backgroundColor: 'rgba(2,6,23,0.92)',
        borderTopLeftRadius: 18,
        borderTopRightRadius: 18,
    },
    shutterRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 28,
        marginBottom: 14,
    },
    thumbnail: {
        width: 52,
        height: 52,
        borderRadius: 10,
        backgroundColor: '#1E3A8A',
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: '#FFFFFF55',
    },
    thumbnailImage: { width: '100%', height: '100%' },
    shutterButton: {
        width: 76,
        height: 76,
        borderRadius: 38,
        borderWidth: 5,
        borderColor: '#FFFFFF66',
        alignItems: 'center',
        justifyContent: 'center',
    },
    shutterInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#FFFFFF' },
    flipButton: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#FFFFFF22',
        alignItems: 'center',
        justifyContent: 'center',
    },
    flipText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
    input: {
        minHeight: 46,
        borderRadius: 12,
        backgroundColor: '#FFFFFF12',
        borderWidth: 1,
        borderColor: '#FFFFFF24',
        color: '#FFFFFF',
        paddingHorizontal: 14,
        marginBottom: 10,
    },
    textArea: { minHeight: 72, paddingTop: 12, textAlignVertical: 'top' },
    location: { color: '#7DD3FC', fontSize: 12, marginBottom: 12 },
    primaryButton: {
        minHeight: 50,
        borderRadius: 25,
        backgroundColor: '#1E3A8A',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 18,
    },
    primaryButtonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 14 },
    disabled: { opacity: 0.55 },
});
