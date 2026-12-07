import z from "zod";

const prioritySchema = z.enum(['low', 'medium', 'high'])
const statusSchema = z.enum(['pending', 'inReview', 'inDevelopment', 'completed'])

export type StatusType = z.infer<typeof statusSchema>
export type PriorityType = z.infer<typeof prioritySchema>

// Task
export const TaskSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    priority: prioritySchema,
    status: statusSchema,
    project: z.string(),
    createdAt: z.string(),
    updatedAt: z.string()
})
export const TasksSchema = z.array(TaskSchema);
export type TaskType = z.infer<typeof TaskSchema>;
export type TaskFormType = Omit<TaskType, '_id' | 'createdAt' | 'updatedAt'>

// Project
export const ProjectSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    client: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    date_end: z.string(),
    tasks: z.array(TaskSchema)
})
export const ProjectsSchema = z.array(ProjectSchema)
export type ProjectType = z.infer<typeof ProjectSchema>
export type ProjectFormType = Omit<ProjectType, '_id' | 'createdAt' | 'updatedAt'>