import { transporter } from "../config/nodemailer"
import { IUser } from "../models/User.model"

type EmailType = {
    user: IUser,
    token: string
}

class Email {
    static emailConfirmation = async ({user, token}: EmailType) => {
        const info = await transporter.sendMail({
            from: 'Projectly <projectly@confirm-account.com>',
            to: user.email,
            subject: 'Proyectly - Confirmar cuenta',
            text: 'Confirma tu cuenta',
            html: `<p>Hola ${user.name}, te has registrado a nuestra plataforma Projectly.</p>
            <p>Para empezar a administrar tus proyectos, confirma tu cuenta con el siguiente código: ${token} a traves del siguiente enlace:</p>
            <a href="">Confirmar cuenta</a>
            `
        })
    }
}
export default Email