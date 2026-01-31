import React from "react";
import {View, Text} from "react-native";
import {Ionicons} from "@expo/vector-icons";

const Footer = () => {
    return (
        <View className="flex-row items-center justify-around bg-white border-t border-gray-200 p-3">
            <View className="items-center">
                <Ionicons name="home" size={24} color="#3b82f6"/>
                <Text className="text-xs text-gray-700">Home</Text>
            </View>
            <View className="items-center">
                <Ionicons name="add-circle" size={24} color="#10b981"/>
                <Text className="text-xs text-gray-700">New</Text>
            </View>
            <View className="items-center">
                <Ionicons name="settings" size={24} color="#6b7280"/>
                <Text className="text-xs text-gray-700">Settings</Text>
            </View>
        </View>
    );
};

export default Footer;