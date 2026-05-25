import { colors } from '@/src/theme/colors';
import React from 'react';
import { Text, TextInput, View, ViewStyle } from 'react-native';

interface TMInputProps {
    placeholder: string;
    value: string;
    onChangeText: (text: string) => void;
    multiline?: boolean;
    numberOfLines?: number;
    editable?: boolean;
    style?: ViewStyle;
    label?: string;
    error?: string;
}

export const TMInput: React.FC<TMInputProps> = ({
    placeholder,
    value,
    onChangeText,
    multiline = false,
    numberOfLines = 1,
    editable = true,
    label,
    error,
    style,
}) => {
    return (
        <View style={style}>
            {label && <Text className="text-sm font-semibold text-tm-text mb-2">{label}</Text>}
            <TextInput
                placeholder={placeholder}
                value={value}
                onChangeText={onChangeText}
                multiline={multiline}
                numberOfLines={numberOfLines}
                editable={editable}
                placeholderTextColor={colors.gray3}
                className={`px-4 py-3 rounded-lg border border-tm-gray-2 ${multiline ? 'text-top' : 'text-center'}`}
                style={{
                    color: colors.text,
                    backgroundColor: colors.gray,
                    borderColor: error ? '#EF4444' : colors.gray2,
                }}
            />
            {error && <Text className="text-xs text-red-500 mt-1">{error}</Text>}
        </View>
    );
};
