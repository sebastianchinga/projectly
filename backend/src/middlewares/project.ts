import { NextFunction, Request, Response } from "express";
import Project, { IProject } from "../models/Project.model";

declare global {
    namespace Express {
        interface Request {
            project: IProject
        }
    }
}

export const projectExist = async (req: Request, res: Response, next: NextFunction) => {
    const { projectId } = req.params;
    try {
        const project = await Project.findById(projectId).populate('tasks');

        if (!project) {
            return res.status(404).json({ msg: 'Proyecto no Encontrado' })
        }
        req.project = project;
        next()
    } catch (error) {
        res.status(500).json({ msg: error })
    }
}