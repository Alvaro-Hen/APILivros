import { Router, Request, Response } from 'express';
import { Livro } from '../models/Livro';

const router = Router();

router.get('/livros', async (req: Request, res: Response) => {
  try {
    const { genero } = req.query;
    const filtro = genero ? { genero: new RegExp(String(genero), 'i') } : {};
    
    const livros = await Livro.find(filtro);
    return res.status(200).json(livros);
  } catch (error) {
    return res.status(500).json({ erro: 'Erro ao buscar livros' });
  }
});

router.get('/livros/:id', async (req: Request, res: Response) => {
  try {
    const livro = await Livro.findById(req.params.id);
    if (!livro) {
      return res.status(404).json({ erro: 'Livro não encontrado' });
    }
    return res.status(200).json(livro);
  } catch (error) {
    return res.status(400).json({ erro: 'ID inválido' });
  }
});

router.post('/livros', async (req: Request, res: Response) => {
  try {
    const novoLivro = await Livro.create(req.body);
    return res.status(201).json(novoLivro);
  } catch (error) {
    return res.status(400).json({ erro: 'Erro ao cadastrar livro', detalhes: error });
  }
});

router.put('/livros/:id', async (req: Request, res: Response) => {
  try {
    const livroAtualizado = await Livro.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!livroAtualizado) {
      return res.status(404).json({ erro: 'Livro não encontrado' });
    }
    return res.status(200).json(livroAtualizado);
  } catch (error) {
    return res.status(400).json({ erro: 'Erro ao atualizar livro' });
  }
});

router.delete('/livros/:id', async (req: Request, res: Response) => {
  try {
    const livroRemovido = await Livro.findByIdAndDelete(req.params.id);
    if (!livroRemovido) {
      return res.status(404).json({ erro: 'Livro não encontrado' });
    }
    return res.status(200).json({ mensagem: 'Livro removido com sucesso' });
  } catch (error) {
    return res.status(400).json({ erro: 'Erro ao remover livro' });
  }
});

export default router;