import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface CustomBottomNavProps {
    children: React.ReactNode;
}

export const CustomBottomNav: React.FC<CustomBottomNavProps> = ({ children }) => {
    const router = useRouter();
    const pathname = usePathname();

    const isActive = (route: string) => pathname.includes(route);

    const navItems = [
        { route: 'home', icon: '🏠', label: 'Home' },
        { route: 'camera', icon: '📷', label: 'Camera', isCenterButton: true },
        { route: 'map', icon: '🗺️', label: 'Map' },
        { route: 'profile', icon: '👤', label: 'Profile' },
    ];

    return (
        <View className="flex-1">
            {children}

            {/* Bottom Navigation */}
            <View className="bg-white border-t border-tm-gray-2 flex-row items-center px-0 py-2">
                {navItems.map((item) =>
                    item.isCenterButton ? (
                        <View key={item.route} className="flex-1 items-center justify-center">
                            <TouchableOpacity
                                onPress={() => router.push(`/(tabs)/${item.route}`)}
                                className="w-11 h-11 rounded-full bg-tm-blue items-center justify-center -mt-6 border-4 border-white"
                                activeOpacity={0.8}
                                style={{
                                    shadowColor: '#38BDF8',
                                    shadowOffset: { width: 0, height: 2 },
                                    shadowOpacity: 0.25,
                                    shadowRadius: 3.84,
                                    elevation: 5,
                                }}
                            >
                                <Text className="text-lg text-white">{item.icon}</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity
                            key={item.route}
                            onPress={() => router.push(`/(tabs)/${item.route}`)}
                            className="flex-1 items-center py-3 gap-1"
                            activeOpacity={0.7}
                        >
                            <Text
                                className={`text-xl ${isActive(item.route) ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                            >
                                {item.icon}
                            </Text>
                            <Text
                                className={`text-xs ${isActive(item.route) ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                            >
                                {item.label}
                            </Text>
                        </TouchableOpacity>
                    ),
                )}
            </View>
        </View>
    );
};
