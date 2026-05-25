import { colors } from '@/src/theme/colors';
import React from 'react';
import { ActivityIndicator, Text, TouchableOpacity, ViewStyle } from 'react-native';

type Variant = 'primary' | 'outline' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface TMButtonProps {
    onPress: () => void;
    title: string;
    variant?: Variant;
    size?: Size;
    loading?: boolean;
    disabled?: boolean;
    style?: ViewStyle;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const TMButton: React.FC<TMButtonProps> = ({
    onPress,
    title,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    style,
    leftIcon,
    rightIcon,
}) => {
    const isDisabled = disabled || loading;

    const baseClasses = 'rounded-full flex-row items-center justify-center';

    const variantClasses = {
        primary: 'bg-tm-blue',
        outline: 'border-2 border-tm-blue',
        ghost: 'bg-transparent',
    };

    const sizeClasses = {
        sm: 'px-4 py-2',
        md: 'px-6 py-3',
        lg: 'px-8 py-4 w-full',
    };

    const textVariant = {
        primary: 'text-white',
        outline: 'text-tm-blue',
        ghost: 'text-tm-blue',
    };

    const textSize = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-base',
    };

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isDisabled}
            className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${isDisabled ? 'opacity-50' : 'opacity-100'}`}
            style={style}
            activeOpacity={0.7}
        >
            {leftIcon}
            {loading ? (
                <ActivityIndicator
                    color={variant === 'primary' ? colors.white : colors.blue}
                    size="small"
                />
            ) : (
                <Text className={`${textVariant[variant]} ${textSize[size]} font-semibold`}>
                    {title}
                </Text>
            )}
            {rightIcon}
        </TouchableOpacity>
    );
};
