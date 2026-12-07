import { NextFunction, Request, Response } from "express"
import Task from "../models/Task.model"

class TaskController {
    static createTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const task = new Task(req.body);
            task.project = req.project._id;
            req.project.tasks.push(task._id)
            await Promise.allSettled([await task.save(), await req.project.save()])
            res.status(200).json({ msg: 'Tarea creada' })
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static getTasks = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const tasks = await Task.find({ project: req.project._id });
            res.status(200).json({ data: tasks })
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static getTaskById = async (req: Request, res: Response, next: NextFunction) => {
        try {
            res.status(200).json({ data: req.task })
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static updateTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            req.task.name = req.body.name ?? req.task.name;
            req.task.description = req.body.description ?? req.task.description;
            req.task.priority = req.body.priority ?? req.task.priority;
            req.task.status = req.body.status ?? req.task.status;

            await req.task.save();
            res.status(200).json({msg: 'Tarea actualizada'})
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static deleteTask = async (req: Request, res: Response, next: NextFunction) => {
        try {
            req.project.tasks = req.project.tasks.filter(t => t._id.toString() !== req.task._id.toString());
            await Promise.allSettled([await req.project.save(), await req.task.deleteOne()]);
            res.status(200).json({msg: 'Tarea eliminada'})
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static updateStatus = async (req: Request, res: Response, next: NextFunction) => {
        try {
            req.task.status = req.body.status ?? req.task.status,
            await req.task.save();
            res.status(200).json({msg: 'Estado actualizado'})
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static updatePriority = async (req: Request, res: Response, next: NextFunction) => {
        try {
            req.task.priority = req.body.priority ?? req.task.priority;
            await req.task.save();
            res.status(200).json({msg: 'Prioridad actualizada'})
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
}

export default TaskController