import mongoose, { Schema, Document } from 'mongoose';

export interface ILivro extends Document {
  nome: { type: String, unique: true }; // Sei que nao pode conteudo que nao vimos, mas isso ajuda mto no postman
  autor: string;
  paginas: number;
  editora: string;
  dataPublicacao: string;
  sinopse: string;
  imagem: string;
  genero: string;
  status: 'Lido' | 'Lendo' | 'Quero Ler';
}

const LivroSchema: Schema = new Schema({
  nome: String,
  autor: String,
  paginas: Number,
  editora: String,
  dataPublicacao: String,
  sinopse: String,
  imagem: String,
  genero: String,
  status: String
});

export const Livro = mongoose.model<ILivro>('Livro', LivroSchema);