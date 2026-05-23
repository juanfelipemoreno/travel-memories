import { Tabs } from "expo-router";

export default function _layout() {
    return (
        <Tabs screenOptions={{
            headerShown: false
        }}>

            <Tabs.Screen name="home" />
            <Tabs.Screen name="camera" />
            <Tabs.Screen name="map" />
            <Tabs.Screen name="profile" />

        </Tabs>
    )
}