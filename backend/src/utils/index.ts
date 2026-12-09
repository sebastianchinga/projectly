import bcrypt from "bcrypt"

export const generateToken = () => Math.floor(100000 + Math.random() * 900000).toString()
export const hashearPassword = async (password: string) => {
    const salt = await bcrypt.genSalt(10);
    return await bcrypt.hash(password, salt);
}