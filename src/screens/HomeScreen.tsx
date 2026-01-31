import React, {useEffect, useState} from "react";
import {View, Text, FlatList, TouchableOpacity} from "react-native";
import {Ionicons} from "@expo/vector-icons";
import TaskCard from "../components/TaskCard";
import {getTasks, updateTask} from "../services/api"; // axios instance ka Spring Boot backendu

type Task = {
    id: number;
    title: string;
    description: string;
    status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
};

export const FilterStatus = {
    COMPLETED: "COMPLETED",
    ARCHIVED: "ARCHIVED",
    IN_PROGRESS: "IN_PROGRESS",
    PENDING: "PENDING",
    ALL: "ALL",
} as const;

export type FilterStatusKey = keyof typeof FilterStatus;
export type FilterStatusValue = typeof FilterStatus[FilterStatusKey];

// Mapa za prikaz na ekranu
export const FilterLabels: Record<FilterStatusValue, string> = {
    COMPLETED: "completed",
    ARCHIVED: "archived",
    IN_PROGRESS: "in progress",
    PENDING: "pending",
    ALL: "all",
};


export default function HomeScreen({navigation}: any) {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<FilterStatusValue>(FilterStatus.ALL);


    const fetchTasks = async () => {
        try {
            const res = await getTasks()
            setTasks(res);
        } catch (err) {
            console.error("Greška pri dohvatanju zadataka:", err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const filteredTasks =
        filter === FilterStatus.ALL
            ? tasks
            : tasks.filter((task) => task.status === filter);


    const toggleTaskStatus = async (task: Task) => {
        const newStatus = task.status === "COMPLETED" ? "PENDING" : "COMPLETED";
        try {
            await updateTask(task.id, {...task, status: newStatus});
            fetchTasks();
        } catch (err) {
            console.error("Greška pri ažuriranju zadatka:", err);
        }
    };

    return (
        <View className="flex-1 bg-gray-100 p-4">
            {/* Header */}
            <View className="flex-row justify-between items-center mb-4">
                <Text className="text-2xl font-bold text-gray-900">Task Manager</Text>
                <TouchableOpacity onPress={() => navigation.navigate("NewTask")}>
                    <Ionicons name="add-circle" size={32} color="#3b82f6"/>
                </TouchableOpacity>
            </View>

            {/* Filter buttons */}
            <View className="flex-row mb-4">
                {Object.values(FilterStatus).map((status) => (
                    <TouchableOpacity
                        key={status}
                        onPress={() => setFilter(status)}
                        className={`px-3 py-2 rounded-lg border mr-2 ${
                            filter === status ? "bg-blue-500" : "border-gray-300"
                        }`}
                    >
                        <Text
                            className={`${
                                filter === status ? "text-white font-bold" : "text-gray-700"
                            }`}
                        >
                            {FilterLabels[status]}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Task list */}
            <FlatList
                data={filteredTasks}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <TaskCard
                        title={item.title}
                        description={item.description}
                        status={item.status}
                        onToggle={() => toggleTaskStatus(item)}
                    />
                )}
            />
        </View>
    );
}