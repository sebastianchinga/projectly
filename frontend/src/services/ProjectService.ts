import api from "@/config/api"
import { ProjectSchema, ProjectsSchema, type ProjectFormType, type ProjectType } from "../types";
import { isAxiosError } from "axios";

type ProjectAPI = {
    formData: ProjectFormType,
    projectId: ProjectType['_id']
}

export const getProjects = async () => {
    try {
        const { data } = await api('/projects');
        const result = ProjectsSchema.safeParse(data.data);
        if (result.data) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const getProjectById = async (id: ProjectType['_id']) => {
    try {
        const { data } = await api(`/projects/${id}`);
        const result = ProjectSchema.safeParse(data.data);
        if (result.data) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const createProject = async (formData: ProjectFormType) => {
    try {
        const {data} = await api.post(`/projects/`, formData);
        return data.msg
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const deleteProject = async (id: ProjectType['_id']) => {
    try {
        const { data } = await api.delete(`/projects/${id}`);
        return data.msg
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}

export const updateProject = async ({projectId, formData}: ProjectAPI) => {
    try {
        const { data } = await api.put(`/projects/${projectId}`, formData);
        return data.msg
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.msg)
        }
    }
}