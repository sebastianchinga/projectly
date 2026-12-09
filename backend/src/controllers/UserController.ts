import { Request, Response } from "express"
import bcrypt from 'bcrypt'
import User from "../models/User.model"
import Token from "../models/Token.model";
import { generateToken, hashearPassword, verifyPassword } from "../utils";
import Email from "../emails/Email";

class UserController {
    static createAccount = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;
            const userExist = await User.findOne({ email });
            if (userExist) {
                return res.status(401).json({ msg: 'Este usuario ya se encuentra registrado' })
            }

            const user = new User(req.body);
            const token = new Token();
            // Generar token
            token.token = generateToken();
            token.user = user._id;

            // Hashear password
            user.password = await hashearPassword(password)

            // Enviar e-mail
            await Email.emailConfirmation({ user, token: token.token })

            await Promise.allSettled([user.save(), token.save()])
            res.status(200).json({ msg: 'Hemos enviado en email con tu codigo de confirmación' })
        } catch (error) {
            res.status(500).json({ msg: 'Hubo un error' })
        }
    }
    static confirmAccount = async (req: Request, res: Response) => {
        try {
            const { token } = req.body;
            const tokenExist = await Token.findOne({ token });

            if (!tokenExist) {
                return res.status(401).json({ msg: 'Este token es inválido, solicita otro código de confirmación' })
            }

            const user = await User.findById(tokenExist.user)
            user.confirmed = true
            await Promise.allSettled([user.save(), tokenExist.deleteOne()]);
            res.status(200).json({ msg: 'Cuenta confirmada' })
        } catch (error) {
            res.status(500).json({ msg: 'Hubo un error' })
        }
    }
    static login = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });

            if (!user) {
                return res.status(404).json({ msg: 'Este usuario no se encuentra registrado' })
            }

            if (!user.confirmed) {
                return res.status(404).json({ msg: 'Confirma tu cuenta' })
            }

            const isPasswordCorrect = await verifyPassword(password, user.password)
            if (!isPasswordCorrect) {
                return res.status(404).json({ msg: 'Password incorrecto' })
            }
            res.status(200).json({ msg: 'Logueado' })
        } catch (error) {
            res.status(500).json({ msg: 'Hubo un error' })
        }
    }
    static sendToken = async (req: Request, res: Response) => {
        try {

            // Buscar usuario por email
            const {email} = req.body;
            const user = await User.findOne({email});

            // Si no se encuentra el usuario
            if (!user) {
                return res.status(404).json({msg: 'Este usuario no está registrado'})
            }

            // Si el usuario ya está confirmado
            if (user.confirmed) {
                return res.status(404).json({msg: 'Este usuario ya se encuentra confirmado'})
            }

            // Creamos el token
            const token = new Token();
            token.token = generateToken();
            token.user = user._id;
            // Enviamos el email
            await Email.emailConfirmation({user, token: token.token});
            // Guardamos el token
            await token.save();
            res.status(200).json({msg: 'Código enviado, revisa tu e-mail'})
        } catch (error) {
            res.status(500).json({ msg: 'Hubo un error' })
        }
    }
}

export default UserController