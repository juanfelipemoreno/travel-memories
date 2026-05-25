import React from 'react';
import { Text, View } from 'react-native';

interface ToastProps {
    type?: 'success' | 'error' | 'info';
    message: string;
    icon?: string;
}

export const Toast: React.FC<ToastProps> = ({ type = 'success', message, icon = '✓' }) => {
    const bgColor = {
        success: 'bg-tm-blue',
        error: 'bg-red-600',
        info: 'bg-tm-sky',
    };

    return (
        <View className={`${bgColor[type]} rounded-full px-4 py-2.5 flex-row items-center gap-2`}>
            <View className="w-5 h-5 rounded-full bg-white items-center justify-center">
                <Text className="text-xs font-bold">{icon}</Text>
            </View>
            <Text className="text-white text-xs font-semibold">{message}</Text>
        </View>
    );
};
