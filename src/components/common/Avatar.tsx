import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Text } from 'react-native';

interface AvatarProps {
    initials: string;
    size?: 'sm' | 'md' | 'lg';
}

export const Avatar: React.FC<AvatarProps> = ({ initials, size = 'md' }) => {
    const sizeMap = {
        sm: { width: 32, height: 32, textSize: 'text-xs' },
        md: { width: 38, height: 38, textSize: 'text-sm' },
        lg: { width: 68, height: 68, textSize: 'text-2xl' },
    };

    const sizeClass = sizeMap[size];

    return (
        <LinearGradient
            colors={['#38BDF8', '#1E3A8A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className={`flex items-center justify-center rounded-full`}
            style={{ width: sizeClass.width, height: sizeClass.height }}
        >
            <Text className={`${sizeClass.textSize} font-bold text-white`}>{initials}</Text>
        </LinearGradient>
    );
};
