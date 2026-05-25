import React from 'react';
import { Text, View } from 'react-native';

interface EmptyStateProps {
    icon: string;
    title: string;
    subtitle: string;
    action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, subtitle, action }) => {
    return (
        <View className="bg-white rounded-2xl border border-tm-gray-2 p-8 items-center">
            <View className="w-14 h-14 rounded-full bg-tm-blue-light items-center justify-center mb-3">
                <Text className="text-2xl">{icon}</Text>
            </View>
            <Text className="text-base font-semibold text-tm-text mb-1">{title}</Text>
            <Text className="text-xs text-tm-gray-3 text-center leading-relaxed mb-4">
                {subtitle}
            </Text>
            {action}
        </View>
    );
};
