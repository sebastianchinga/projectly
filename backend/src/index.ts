import color from 'colors';
import app from './server';

const PORT = process.env.PORT || 4000

app.listen(PORT, () => {
    console.log(color.magenta.bold.bgWhite(`Servidor corriendo en el puerto ${PORT}`));
})
