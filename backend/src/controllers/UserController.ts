import { Request, Response } from "express"
import User from "../models/User.model"
import Token from "../models/Token.model";
import { generateToken } from "../utils";
import Email from "../emails/Email";

class UserController {
    static createAccount = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;
            const userExist = await User.findOne({email});
            if (userExist) {
                return res.status(401).json({msg: 'Este usuario ya se encuentra registrado'})
            }

            const user = new User(req.body);
            const token = new Token();
            token.token = generateToken();
            token.user = user._id;

            await Email.emailConfirmation({user, token: token.token})

            await Promise.allSettled([user.save(), token.save()])
            res.status(200).json({msg: 'Hemos enviado en email con tu codigo de confirmación'})
        } catch (error) {
            res.status(500).json({ msg: 'Hubo un error' })
        }
    }
    static confirmAccount = async (req: Request, res: Response) => {
        try {

        } catch (error) {
            res.status(500).json({ msg: 'Hubo un error' })
        }
    }
    static login = async (req: Request, res: Response) => {
        try {

        } catch (error) {
            res.status(500).json({ msg: 'Hubo un error' })
        }
    }
}

export default UserController