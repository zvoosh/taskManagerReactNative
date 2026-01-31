import axios from "axios";

const API_URL = "http://localhost:8080/api/v1/tasks";

// Ako testiraš na telefonu preko Expo Go, koristi IP adresu računara umesto localhost-a
// npr. "http://192.168.1.10:8080/api/v1/tasks"

export type Task = {
    id: number;
    title: string;
    description: string;
    status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
    dueDate?: string;
};

export type TaskInput = {
    title: string;
    description: string;
    status?: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
    dueDate?: string;
};

// Dohvatanje svih zadataka
export const getTasks = async (): Promise<Task[]> => {
    const res = await axios.get(API_URL);
    return res.data;
};

// Dohvatanje jednog zadatka po ID-u
export const getTaskById = async (id: number): Promise<Task> => {
    const res = await axios.get(`${API_URL}/${id}`);
    return res.data;
};

// Kreiranje novog zadatka
export const createTask = async (task: TaskInput): Promise<Task> => {
    const res = await axios.post(API_URL, task);
    return res.data;
};

// Ažuriranje postojećeg zadatka
export const updateTask = async (id: number, task: TaskInput): Promise<Task> => {
    const res = await axios.put(`${API_URL}/${id}`, task);
    return res.data;
};

// Brisanje zadatka
export const deleteTask = async (id: number): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
};