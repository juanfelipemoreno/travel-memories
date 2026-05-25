import { Text, TouchableOpacity, View } from 'react-native';

type Tab = 'home' | 'camera' | 'map' | 'profile';

interface BottomNavBarProps {
    activeTab: Tab;
    onNavigate: (tab: Tab) => void;
}

interface NavItemProps {
    label: string;
    icon: string;
    tab: Tab;
    isActive: boolean;
    onPress: () => void;
}

function NavItem({ label, icon, isActive, onPress }: NavItemProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="flex-1 items-center justify-center gap-0.5 py-1"
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
        >
            {/* Sustituye este Text por tu componente de ícono */}
            <Text className={`text-xl ${isActive ? 'text-tm-blue' : 'text-tm-gray3'}`}>{icon}</Text>
            <Text className={`text-[9px] ${isActive ? 'text-tm-blue' : 'text-tm-gray3'}`}>
                {label}
            </Text>
        </TouchableOpacity>
    );
}

// ─── Botón central de Cámara (FAB elevado) ────────────────────────────────────
function CameraFabButton({ onPress }: { onPress: () => void }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="flex-1 items-center justify-center"
            accessibilityRole="button"
            accessibilityLabel="Capturar memoria"
        >
            <View className="w-[42px] h-[42px] rounded-full bg-tm-blue items-center justify-center -mt-3.5 border-[3px] border-tm-gray">
                {/* Ícono cámara */}
                <Text className="text-white text-xl">📷</Text>
            </View>
        </TouchableOpacity>
    );
}

// ─── Barra principal ──────────────────────────────────────────────────────────
export function BottomNavBar({ activeTab, onNavigate }: BottomNavBarProps) {
    return (
        <View className="bg-white border-t border-tm-gray2 flex-row items-center pt-2 pb-1">
            <NavItem
                label="Home"
                icon="🏠"
                tab="home"
                isActive={activeTab === 'home'}
                onPress={() => onNavigate('home')}
            />

            <CameraFabButton onPress={() => onNavigate('camera')} />

            <NavItem
                label="Map"
                icon="🗺️"
                tab="map"
                isActive={activeTab === 'map'}
                onPress={() => onNavigate('map')}
            />

            <NavItem
                label="Profile"
                icon="👤"
                tab="profile"
                isActive={activeTab === 'profile'}
                onPress={() => onNavigate('profile')}
            />
        </View>
    );
}
