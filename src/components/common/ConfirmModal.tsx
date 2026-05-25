import React from 'react';
import { Modal as RNModal, Text, View } from 'react-native';
import { TMButton } from './TMButton';

interface ConfirmModalProps {
    visible: boolean;
    icon: string;
    title: string;
    subtitle: string;
    confirmText?: string;
    cancelText?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

export const ConfirmModal: React.FC<ConfirmModalProps> = ({
    visible,
    icon,
    title,
    subtitle,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    onConfirm,
    onCancel,
}) => {
    return (
        <RNModal visible={visible} transparent animationType="fade">
            <View className="flex-1 bg-black/45 items-center justify-center px-4">
                <View className="bg-white rounded-3xl p-5 w-64 items-center border border-tm-gray-2">
                    <View className="w-12 h-12 rounded-full bg-tm-blue-light items-center justify-center mb-3">
                        <Text className="text-2xl">{icon}</Text>
                    </View>
                    <Text className="text-base font-semibold text-tm-text text-center mb-1">
                        {title}
                    </Text>
                    <Text className="text-xs text-tm-gray-3 text-center mb-4 leading-relaxed">
                        {subtitle}
                    </Text>

                    <View className="flex-row gap-2 w-full">
                        <TMButton
                            title={cancelText}
                            onPress={onCancel}
                            variant="ghost"
                            style={{ flex: 1 }}
                        />
                        <TMButton
                            title={confirmText}
                            onPress={onConfirm}
                            variant="primary"
                            style={{ flex: 1 }}
                        />
                    </View>
                </View>
            </View>
        </RNModal>
    );
};
