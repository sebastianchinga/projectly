import nodemailer from "nodemailer";

const config = {
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    auth: {
        user: "c54f8002fe694d",
        pass: "4c4e7b38e8f3ff"
    }
}

export const transporter = nodemailer.createTransport(config);