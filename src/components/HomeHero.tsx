import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground, Text, View } from 'react-native';

export default function HomeHero() {
    return (
        <View className="px-5 pt-4">
            <View
                style={{
                    shadowColor: '#1E3A8A',
                    shadowOpacity: 0.25,
                    shadowRadius: 30,
                    shadowOffset: {
                        width: 0,
                        height: 18,
                    },
                    elevation: 12,
                }}
                className="overflow-hidden rounded-[32px]"
            >
                <ImageBackground
                    source={{
                        uri: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200',
                    }}
                    resizeMode="cover"
                    className="h-[320px] w-full"
                >
                    <LinearGradient
                        colors={['rgba(30,58,138,.15)', 'rgba(0,0,0,.7)']}
                        className="flex-1 justify-end"
                    >
                        <View className="p-6">
                            <BlurView
                                intensity={30}
                                tint="light"
                                className="self-start overflow-hidden rounded-full mb-4"
                            >
                                <View className="flex-row items-center px-4 py-2">
                                    <Ionicons name="location" size={14} color="white" />

                                    <Text className="text-white text-xs ml-1 font-medium">
                                        Bogotá, Colombia
                                    </Text>
                                </View>
                            </BlurView>

                            <Text className="text-white text-[34px] font-bold leading-[36px] tracking-[-1.5px] max-w-[240px]">
                                Your next adventure awaits
                            </Text>

                            <Text className="text-white/75 text-sm leading-6 mt-3 max-w-[280px]">
                                Keep exploring the world and save every unforgettable moment.
                            </Text>

                            <View className="flex-row mt-6 gap-3">
                                <StatCard number="42" label="Memories" />

                                <StatCard number="8" label="Countries" />

                                <StatCard number="1.2k" label="Photos" />
                            </View>
                        </View>
                    </LinearGradient>
                </ImageBackground>
            </View>
        </View>
    );
}

function StatCard({ number, label }: { number: string; label: string }) {
    return (
        <BlurView intensity={25} tint="light" className="flex-1 overflow-hidden rounded-2xl">
            <View className="px-4 py-3">
                <Text className="text-white text-lg font-bold">{number}</Text>

                <Text className="text-white/70 text-[11px] mt-1">{label}</Text>
            </View>
        </BlurView>
    );
}
