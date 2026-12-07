import { Request, Response } from "express"
import Project from "../models/Project.model"

class ProjectController {
    static createProject = async (req: Request, res: Response) => {
        try {
            const project = new Project(req.body);
            await project.save()
            res.status(200).json({ msg: 'Proyecto creado' })
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static getProjects = async (req: Request, res: Response) => {
        try {
            const projects = await Project.find().populate('tasks');
            res.status(200).json({ data: projects })
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static getProjectById = async (req: Request, res: Response) => {
        try {
            res.status(200).json({ data: req.project })
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static updateProject = async (req: Request, res: Response) => {
        try {
            req.project.name = req.body.name ?? req.project.name;
            req.project.description = req.body.description ?? req.project.description;
            req.project.client = req.body.client ?? req.project.client;
            req.project.date_end = req.body.date_end ?? req.project.date_end;

            await req.project.save();
            res.status(200).json({ msg: 'Proyecto actualizado' })
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
    static deleteProject = async (req: Request, res: Response) => {
        try {
            await req.project.deleteOne();
            res.status(200).json({msg: 'Proyecto eliminado'})
        } catch (error) {
            res.status(500).json({ msg: error })
        }
    }
}

export default ProjectController