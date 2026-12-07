import api from "@/config/api";
import { isAxiosError } from "axios";
import { TaskSchema, TasksSchema, type ProjectType, type TaskFormType, type TaskType } from "../types";

type TaskAPI = {
    formData: TaskFormType,
    projectId: ProjectType['_id'],
    taskId: TaskType['_id'],
    status: TaskType['status']
}

export const getTasks = async (projectId: ProjectType['_id']) => {
    try {
        const { data } = await api(`/projects/${projectId}/tasks`)
        const result = TasksSchema.safeParse(data.data);
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const createTask = async ({ projectId, formData }: Pick<TaskAPI, 'projectId' | 'formData'>) => {
    try {
        const { data } = await api.post(`/projects/${projectId}/tasks`, formData)
        return data.msg
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const getTaskById = async ({ projectId, taskId }: Pick<TaskAPI, 'projectId' | 'taskId'>) => {
    try {
        const { data } = await api(`/projects/${projectId}/tasks/${taskId}`)
        const result = TaskSchema.safeParse(data.data)
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const updateStatus = async ({ projectId, taskId, status }: Pick<TaskAPI, 'projectId' | 'taskId' | 'status'>) => {
    try {
        const {data} = await api.patch(`/projects/${projectId}/tasks/${taskId}/status`, {status});
        return data.msg
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const updateTask = async ({ projectId, taskId, formData }: Pick<TaskAPI, 'projectId' | 'taskId' | 'formData'>) => {
    try {
        const {data} = await api.put(`/projects/${projectId}/tasks/${taskId}`, formData);
        return data.msg
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const deleteTask = async ({ projectId, taskId }: Pick<TaskAPI, 'projectId' | 'taskId'>) => {
    try {
        const { data } = await api.delete(`/projects/${projectId}/tasks/${taskId}`)
        return data.msg
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}