const express = require('express');
const Livro = require('../models/Livro');
const { validarCriacao, validarAtualizacao } = require('../validators/LivroValidator');
const validarID = require('../validators/IDValidator');

const router = express.Router();

router.post('/livros', validarCriacao, async (req, res) => {
  try {
    const novoLivro = await Livro.create(req.body);
    res.status(201).json(novoLivro);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao criar livro' });
  }
});

router.get('/livros', async (req, res) => {
  const livros = await Livro.find();
  res.json(livros);
});

router.get('/livros/:id', validarID, async (req, res) => {
  const livro = await Livro.findById(req.params.id);
  if (!livro) return res.status(404).json({ erro: 'Livro não encontrado' });
  res.json(livro);
});

router.put('/livros/:id', validarID, validarAtualizacao, async (req, res) => {
  const livroAtualizado = await Livro.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!livroAtualizado) return res.status(404).json({ erro: 'Livro não encontrado' });
  res.json(livroAtualizado);
});

router.delete('/livros/:id', validarID, async (req, res) => {
  const livroRemovido = await Livro.findByIdAndDelete(req.params.id);
  if (!livroRemovido) return res.status(404).json({ erro: 'Livro não encontrado' });
  res.json({ mensagem: 'Livro removido com sucesso' });
});

module.exports = router;
