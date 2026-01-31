import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {FilterStatusValue} from "../screens/HomeScreen";

type TaskCardProps = {
    title: string;
    description: string;
    status: FilterStatusValue;
    onToggle: () => void;
};

const TaskCard: React.FC<TaskCardProps> = ({ title, description, status, onToggle }) => {
    return (
        <View className="flex-row items-center bg-white rounded-xl shadow p-4 mb-3">
            <View
                className={`w-3 h-3 rounded-full ${
                    status === "PENDING" ? "bg-blue-500" : status === "IN_PROGRESS" ? "bg-orange-500" : "bg-green-500"
                } mr-3`}
            />
            <View className="flex-1">
                <Text className="text-lg font-bold text-gray-900">{title}</Text>
                <Text className="text-sm text-gray-500">{description}</Text>
            </View>
            <TouchableOpacity onPress={onToggle}>
                {status === "COMPLETED" ? (
                    <Ionicons name="checkbox" size={24} color="#22c55e" />
                ) : (
                    <Ionicons name="square-outline" size={24} color="#6b7280" />
                )}
            </TouchableOpacity>
        </View>
    );
};

export default TaskCard;