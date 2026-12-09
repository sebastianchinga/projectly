import { Router } from "express";
import { body } from "express-validator";
import { validateInputHandle } from "../middlewares/validator";
import UserController from "../controllers/UserController";

const router = Router();

router.post('/create-account',
    body('name')
        .notEmpty().withMessage('El campo nombre no debe estar vacío'),
    body('email')
        .notEmpty().withMessage('El campo email no debe estar vacío')
        .isEmail().withMessage('El email es inválido'),
    body('password')
        .notEmpty().withMessage('El campo password no debe estar vacío')
        .isLength({min: 8}).withMessage('El password debe tener mínimo 8 caracteres'),
    body('confirm-password')
        .custom((value, {req}) => {
            if (value !== req.body.password) {
                throw new Error('Los passwords no coinciden')
            }
            return true
        }),
    validateInputHandle,
    UserController.createAccount
)

router.post('/confirm-account',
    body('token').notEmpty().withMessage('Agrega un token'),
    validateInputHandle,
    UserController.confirmAccount
)

router.post('/login',
    body('email')
        .notEmpty().withMessage('El campo email no debe ir vacío')
        .isEmail().withMessage('El email es inválido'),
    body('password')
        .notEmpty().withMessage('El campo password no debe ir vacío'),
    validateInputHandle,
    UserController.login
)

router.post('/send-code',
    body('email')
        .notEmpty().withMessage('Ingresa un e-mail')
        .isEmail().withMessage('Este e-mail es inválido'),
    validateInputHandle,
    UserController.sendToken
)

export default router;