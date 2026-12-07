import color from 'colors'
import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        const {connection} = await mongoose.connect(process.env.URL_DATABASE);
        const url = `${connection.host}: ${connection.port}`;
        console.log(color.white.bold.bgGreen(`Mongo conectado ${url}`))
    } catch (error) {
        console.log(color.red.bold.bgWhite(error))
    }
}

export default connectDB