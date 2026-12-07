import { NextFunction, Request, Response } from "express";
import Task, { ITask } from "../models/Task.model";

declare global {
    namespace Express {
        interface Request {
            task: ITask
        }
    }
}

export const taskExist = async (req: Request, res: Response, next: NextFunction) => {
    const { taskId } = req.params;
    try {
        const task = await Task.findById(taskId);

        if (!task) {
            return res.status(404).json({ msg: 'Esta tarea no existe' })
        }

        req.task = task;
        next()
    } catch (error) {
        res.status(500).json({ msg: error })
    }
}

export const belongToProject = (req: Request, res: Response, next: NextFunction) => {
    if (req.task.project.toString() !== req.project._id.toString()) {
        return res.status(403).json({ msg: 'No puedes acceder a esta tarea' })
    }
    next()
}