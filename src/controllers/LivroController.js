const express = require('express');
const router = express.Router();

router.get('/livros', (req, res) => {
  res.json({ mensagem: 'Rota funcionando!' });
});

module.exports = router;
