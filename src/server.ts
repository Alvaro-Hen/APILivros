import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import livroRoutes from './routes/LivroRoutes';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use(livroRoutes);

const PORT = process.env.PORT || 9999;
const MONGO_URI = process.env.MONGO_URI || '';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('Conectado ao MongoDB Atlas!');
    app.listen(PORT, () => {
      console.log(`Servidor rodando em http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.error('Erro ao conectar no MongoDB:', err));