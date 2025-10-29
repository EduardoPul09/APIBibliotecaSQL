import express from 'express';
import cors from 'cors';
import {router as usuariosRouter} from './routes/usuarios.routes.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/usuarios', usuariosRouter);
app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
});
