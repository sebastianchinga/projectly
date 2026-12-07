import type { StatusType, TaskType } from "../types"

export const transformDate = (dateStr: string) => {
    return new Intl.DateTimeFormat('es-PE', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }).format(new Date(dateStr))
}

export const countTasksByStatus = (state: StatusType, tasks: TaskType[]) => tasks.filter(task => task.status === state).length

export const calculatePorcent = (tasks: TaskType[]) => {
    if (tasks.length > 0) {
        return Math.round(100 * countTasksByStatus('completed', tasks) / tasks.length)
    }
    return 0
}

export const tasksByStatus = (task: TaskType, search: {[key: string]: string}) => {
    if (search.status) {
        return task.status === search.status
    }
    return task
}

export const tasksByPriority = (task: TaskType, search: {[key: string]: string}) => {
    if (search.priority) {
        return task.priority === search.priority
    }
    return task
}