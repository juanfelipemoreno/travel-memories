import { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

interface CameraTopBarProps {
    onClose: () => void;
    onFlash: () => void;
    onGallery: () => void;
    flashEnabled: boolean;
}

function CameraTopBar({ onClose, onFlash, onGallery, flashEnabled }: CameraTopBarProps) {
    return (
        <View className="absolute top-2.5 left-0 right-0 flex-row items-center justify-between px-4 z-10">
            <TouchableOpacity
                onPress={onClose}
                className="w-9 h-9 rounded-full bg-black/40 items-center justify-center"
                accessibilityRole="button"
                accessibilityLabel="Cerrar cámara"
            >
                <Text className="text-white text-lg">✕</Text>
            </TouchableOpacity>

            <View className="flex-row gap-2">
                <TouchableOpacity
                    onPress={onFlash}
                    className="w-9 h-9 rounded-full bg-black/40 items-center justify-center"
                    accessibilityRole="button"
                    accessibilityLabel="Flash"
                >
                    <Text className="text-white text-lg">{flashEnabled ? '⚡' : '⚡'}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={onGallery}
                    className="w-9 h-9 rounded-full bg-black/40 items-center justify-center"
                    accessibilityRole="button"
                    accessibilityLabel="Galería"
                >
                    <Text className="text-white text-lg">🖼️</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

function FocusCorners() {
    const cornerStyle = 'absolute w-5 h-5 border-white/60';
    return (
        <View
            className="absolute z-10"
            style={{
                top: '50%',
                left: '50%',
                width: 180,
                height: 180,
                marginTop: -90,
                marginLeft: -90,
            }}
        >
            <View className={`${cornerStyle} top-0 left-0 border-t-2 border-l-2`} />
            <View className={`${cornerStyle} top-0 right-0 border-t-2 border-r-2`} />
            <View className={`${cornerStyle} bottom-0 left-0 border-b-2 border-l-2`} />
            <View className={`${cornerStyle} bottom-0 right-0 border-b-2 border-r-2`} />
        </View>
    );
}

interface ShutterRowProps {
    onShutter: () => void;
    onFlip: () => void;
    lastPhotoColor?: string;
}

function ShutterRow({ onShutter, onFlip, lastPhotoColor = '#1E3A8A' }: ShutterRowProps) {
    return (
        <View className="flex-row items-center justify-center gap-7 mb-4">
            {/* Miniatura última foto */}
            <View
                className="w-11 h-11 rounded-[10px] border-2 border-white/30"
                style={{ backgroundColor: lastPhotoColor }}
            />

            {/* Botón disparador */}
            <TouchableOpacity
                onPress={onShutter}
                className="w-[68px] h-[68px] rounded-full bg-white border-4 border-white/35 items-center justify-center"
                accessibilityRole="button"
                accessibilityLabel="Tomar foto"
            >
                <View className="w-[54px] h-[54px] rounded-full bg-white" />
            </TouchableOpacity>

            {/* Flip cámara */}
            <TouchableOpacity
                onPress={onFlip}
                className="w-11 h-11 rounded-full bg-white/15 border border-white/20 items-center justify-center"
                accessibilityRole="button"
                accessibilityLabel="Girar cámara"
            >
                <Text className="text-white text-xl">🔄</Text>
            </TouchableOpacity>
        </View>
    );
}

interface MemoryDetailsPanelProps {
    title: string;
    description: string;
    location: string;
    onTitleChange: (t: string) => void;
    onDescriptionChange: (d: string) => void;
    onSave: () => void;
}

function MemoryDetailsPanel({
    title,
    description,
    location,
    onTitleChange,
    onDescriptionChange,
    onSave,
}: MemoryDetailsPanelProps) {
    return (
        <View className="bg-tm-text/95 rounded-t-[14px] px-4 pt-3.5 pb-3">
            {/* Handle decorativo */}
            <View className="w-9 h-1 rounded-full bg-white/25 self-center mb-3" />

            {/* Campo título */}
            <View className="bg-white/8 border border-white/15 rounded-[10px] px-3 py-2 mb-2">
                <Text className="text-[9px] text-white/40 mb-0.5">Memory title</Text>
                <TextInput
                    value={title}
                    onChangeText={onTitleChange}
                    placeholder="Give this memory a name..."
                    placeholderTextColor="rgba(255,255,255,0.35)"
                    className="text-[13px] text-white/85 p-0"
                />
            </View>

            {/* Campo descripción */}
            <View className="bg-white/8 border border-white/15 rounded-[10px] px-3 py-2 mb-2">
                <Text className="text-[9px] text-white/40 mb-0.5">Description</Text>
                <TextInput
                    value={description}
                    onChangeText={onDescriptionChange}
                    placeholder="Add a note about this moment..."
                    placeholderTextColor="rgba(255,255,255,0.35)"
                    multiline
                    numberOfLines={2}
                    className="text-[12px] text-white/85 p-0"
                />
            </View>

            {/* Ubicación detectada */}
            <View className="flex-row items-center gap-1.5 mb-2.5">
                <Text className="text-[13px] text-tm-sky">📍</Text>
                <Text className="text-[11px] text-tm-sky">{location} · detected</Text>
            </View>

            {/* Botón guardar */}
            <TouchableOpacity
                onPress={onSave}
                className="bg-tm-blue rounded-full py-3 items-center"
                accessibilityRole="button"
            >
                <Text className="text-white text-[13px] font-medium">Save memory</Text>
            </TouchableOpacity>
        </View>
    );
}

interface CameraScreenProps {
    onClose: () => void;
    onSave: (data: { title: string; description: string }) => void;
    detectedLocation?: string;
}

export function CameraScreen({
    onClose,
    onSave,
    detectedLocation = 'Bogotá, Colombia',
}: CameraScreenProps) {
    const [flashEnabled, setFlashEnabled] = useState(false);
    const [title, setTitle] = useState('Trip to Monserrate');
    const [description, setDescription] = useState('');

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
        >
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Vista de cámara (fondo oscuro simulado; reemplazar con <Camera>) */}
            <View className="flex-1 bg-[#0a0a12] relative">
                {/* Grid de cámara */}
                <View
                    className="absolute inset-0 opacity-15"
                    style={{
                        backgroundColor:
                            'repeating-linear-gradient(0deg,transparent,transparent 64px,rgba(255,255,255,.3) 64px,rgba(255,255,255,.3) 65px)',
                    }}
                />

                {/* Escena nocturna decorativa */}
                <View className="absolute inset-0 bg-gradient-to-b from-[#0a1628] via-[#0f2a4a] to-[#0d1b2a]" />

                {/* Top controls */}
                <CameraTopBar
                    onClose={onClose}
                    onFlash={() => setFlashEnabled((v) => !v)}
                    onGallery={() => {}}
                    flashEnabled={flashEnabled}
                />

                {/* Esquinas de enfoque */}
                <FocusCorners />

                {/* Controles inferiores */}
                <View className="absolute bottom-0 left-0 right-0 bg-black/70 px-5 pt-4 pb-3">
                    <ShutterRow onShutter={() => {}} onFlip={() => {}} />
                    <MemoryDetailsPanel
                        title={title}
                        description={description}
                        location={detectedLocation}
                        onTitleChange={setTitle}
                        onDescriptionChange={setDescription}
                        onSave={() => onSave({ title, description })}
                    />
                </View>
            </View>
        </KeyboardAvoidingView>
    );
}
