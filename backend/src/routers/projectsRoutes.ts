import { Router } from "express";
import ProjectController from "../controllers/ProjectController";
import { body, param } from "express-validator";
import { validateInputHandle } from "../middlewares/validator";
import TaskController from "../controllers/TaskController";
import { projectExist } from "../middlewares/project";
import { belongToProject, taskExist } from "../middlewares/task";

const router = Router();

// Project route
router.post('/',
    body('name')
        .notEmpty().withMessage('El campo nombre es obligatorio'),
    body('description')
        .notEmpty().withMessage('El campo descripcion es obligatorio'),
    body('client')
        .notEmpty().withMessage('El nombre del cliente es obligatorio'),
    body('date_end')
        .notEmpty().withMessage('Agrega una fecha final al proyecto'),
    validateInputHandle,
    ProjectController.createProject
)
router.get('/',
    ProjectController.getProjects
)

router.get('/:projectId',
    param('projectId')
        .isMongoId().withMessage('El parámetro es inválido'),
    validateInputHandle,
    projectExist,
    ProjectController.getProjectById
)
router.put('/:projectId',
    param('projectId')
        .isMongoId().withMessage('El parámetro es inválido'),
    validateInputHandle,
    projectExist,
    ProjectController.updateProject
)
router.delete('/:projectId',
    param('projectId')
        .isMongoId().withMessage('El parámetro es inválido'),
    validateInputHandle,
    projectExist,
    ProjectController.deleteProject
)

// Task route
router.post('/:projectId/tasks',
    param('projectId')
        .isMongoId().withMessage('Parámetro inválido'),
    body('name')
        .notEmpty().withMessage('El campo nombre es obligatorio'),
    body('description')
        .notEmpty().withMessage('El campo descripcion es obligatorio'),
    body('priority')
        .notEmpty().withMessage('El campo prioridad es obligatorio'),
    validateInputHandle,
    projectExist,
    TaskController.createTask
)
router.get('/:projectId/tasks',
    param('projectId')
        .isMongoId().withMessage('Parámetro inválido'),
    validateInputHandle,
    projectExist,
    TaskController.getTasks
)

router.get('/:projectId/tasks/:taskId',
    param('projectId')
        .isMongoId().withMessage('Parámetro inválido'),
    param('taskId')
        .isMongoId().withMessage('Parámetro inválido'),
    validateInputHandle,
    projectExist,
    taskExist,
    belongToProject,
    TaskController.getTaskById
)
router.put('/:projectId/tasks/:taskId',
    param('projectId')
        .isMongoId().withMessage('Parámetro inválido'),
    param('taskId')
        .isMongoId().withMessage('Parámetro inválido'),
    body('name')
        .optional()
        .notEmpty().withMessage('El campo nombre es obligatorio'),
    body('description')
        .optional()
        .notEmpty().withMessage('El campo descripcion es obligatorio'),
    body('priority')
        .optional()
        .notEmpty().withMessage('El campo prioridad es obligatorio'),
    body('status')
        .optional()
        .notEmpty().withMessage('El campo estado es obligatorio'),
    validateInputHandle,
    projectExist,
    taskExist,
    belongToProject,
    TaskController.updateTask
)
router.delete('/:projectId/tasks/:taskId',
    param('projectId')
        .isMongoId().withMessage('Parámetro inválido'),
    param('taskId')
        .isMongoId().withMessage('Parámetro inválido'),
    validateInputHandle,
    projectExist,
    taskExist,
    belongToProject,
    TaskController.deleteTask
)

router.patch('/:projectId/tasks/:taskId/status',
    param('projectId')
        .isMongoId().withMessage('Parámetro inválido'),
    param('taskId')
        .isMongoId().withMessage('Parámetro inválido'),
    validateInputHandle,
    projectExist,
    taskExist,
    belongToProject,
    TaskController.updateStatus
)
router.patch('/:projectId/tasks/:taskId/priority',
    param('projectId')
        .isMongoId().withMessage('Parámetro inválido'),
    param('taskId')
        .isMongoId().withMessage('Parámetro inválido'),
    validateInputHandle,
    projectExist,
    taskExist,
    belongToProject,
    TaskController.updatePriority
)

export default router