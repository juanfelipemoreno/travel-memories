import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

interface LoaderProps {
    message?: string;
}

export const Loader: React.FC<LoaderProps> = ({ message = 'Loading your memories...' }) => {
    return (
        <View className="bg-white rounded-2xl border border-tm-gray-2 p-6 items-center justify-center">
            <ActivityIndicator size="large" color="#1E3A8A" style={{ marginBottom: 16 }} />
            <Text className="text-xs text-tm-gray-3">{message}</Text>
        </View>
    );
};
