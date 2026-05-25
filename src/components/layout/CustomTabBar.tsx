import { usePathname, useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface CustomTabBarProps {
    children: React.ReactNode;
}

export const CustomTabBar: React.FC<CustomTabBarProps> = ({ children }) => {
    const router = useRouter();
    const pathname = usePathname();

    const isActive = (route: string) => pathname.includes(route);

    const handleNavigation = useCallback(
        (route: string) => {
            router.push(route as any);
        },
        [router],
    );

    return (
        <View className="flex-1">
            {children}

            {/* Bottom Navigation */}
            <View className="bg-white border-t border-tm-gray-2 flex-row items-center px-0 py-2">
                {/* Home */}\n{' '}
                <TouchableOpacity
                    onPress={() => handleNavigation('/(tabs)/home')}
                    className="flex-1 items-center py-3 gap-1"
                    activeOpacity={0.7}
                >
                    <Text
                        className={`text-xl ${isActive('home') ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                    >
                        🏠
                    </Text>
                    <Text
                        className={`text-xs ${isActive('home') ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                    >
                        Home
                    </Text>
                </TouchableOpacity>
                {/* Camera Center */}\n
                <View className="flex-1 items-center justify-center">
                    <TouchableOpacity
                        onPress={() => handleNavigation('/(tabs)/camera')}
                        className="w-11 h-11 rounded-full bg-tm-blue items-center justify-center -mt-6 border-4 border-white shadow-lg"
                        activeOpacity={0.8}
                        style={{
                            shadowColor: '#38BDF8',
                            shadowOffset: { width: 0, height: 2 },
                            shadowOpacity: 0.25,
                            shadowRadius: 3.84,
                            elevation: 5,
                        }}
                    >
                        <Text className="text-lg text-white">📷</Text>
                    </TouchableOpacity>
                </View>
                {/* Map */}\n
                <TouchableOpacity
                    onPress={() => handleNavigation('/(tabs)/map')}
                    className="flex-1 items-center py-3 gap-1"
                    activeOpacity={0.7}
                >
                    <Text
                        className={`text-xl ${isActive('map') ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                    >
                        🗺️
                    </Text>
                    <Text
                        className={`text-xs ${isActive('map') ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                    >
                        Map
                    </Text>
                </TouchableOpacity>
                {/* Profile */}\n
                <TouchableOpacity
                    onPress={() => handleNavigation('/(tabs)/profile')}
                    className="flex-1 items-center py-3 gap-1"
                    activeOpacity={0.7}
                >
                    <Text
                        className={`text-xl ${isActive('profile') ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                    >
                        👤
                    </Text>
                    <Text
                        className={`text-xs ${isActive('profile') ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                    >
                        Profile
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};
