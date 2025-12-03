import app from './server';
import colors from 'colors'
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(colors.cyan.bold(`Servidor escuchando en http://localhost:${PORT}`));
});
