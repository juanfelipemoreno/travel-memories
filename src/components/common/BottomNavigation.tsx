import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

interface NavItem {
    id: string;
    label: string;
    icon: string;
    active?: boolean;
}

interface BottomNavigationProps {
    items: NavItem[];
    onPress: (itemId: string) => void;
    centerComponent?: React.ReactNode;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({
    items,
    onPress,
    centerComponent,
}) => {
    return (
        <View className="bg-white border-t border-tm-gray-2 flex-row items-center px-0 py-2">
            {items.map((item, index) => {
                const isCenter = centerComponent && Math.floor(items.length / 2) === index;

                if (isCenter) {
                    return (
                        <View
                            key={item.id}
                            style={{ flex: 1 }}
                            className="flex-1 items-center justify-center"
                        >
                            {centerComponent}
                        </View>
                    );
                }

                return (
                    <TouchableOpacity
                        key={item.id}
                        onPress={() => onPress(item.id)}
                        className="flex-1 items-center py-3 gap-1"
                        activeOpacity={0.7}
                    >
                        <Text
                            className={`text-xl ${item.active ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                        >
                            {item.icon}
                        </Text>
                        <Text
                            className={`text-xs ${item.active ? 'text-tm-blue' : 'text-tm-gray-3'}`}
                        >
                            {item.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};
