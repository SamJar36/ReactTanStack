import { apiClient } from "../api/client.ts";

export type Task = {
    id: number;
    title: string;
    body: string;
}

export type CreateTaskInput = {
    title: string;
    body: string;
}

export async function getTasks(): Promise<Task[]> {
    const response = await apiClient.get<Task[]>("/posts");
    return response.data;
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
    const response = await apiClient.post<Task>("/posts", input);
    return response.data;
}